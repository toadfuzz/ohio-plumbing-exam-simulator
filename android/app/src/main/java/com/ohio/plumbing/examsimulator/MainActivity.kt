package com.ohio.plumbing.examsimulator

import android.annotation.SuppressLint
import android.content.ActivityNotFoundException
import android.content.Intent
import android.content.pm.ApplicationInfo
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.util.Log
import android.view.ViewGroup
import android.view.WindowManager
import android.webkit.ConsoleMessage
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.Toast
import androidx.activity.OnBackPressedCallback
import androidx.activity.SystemBarStyle
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.annotation.Keep
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.webkit.WebViewAssetLoader
import org.json.JSONException
import org.json.JSONObject
import java.io.ByteArrayInputStream
import java.io.File
import java.nio.charset.StandardCharsets
import java.nio.file.Files
import java.nio.file.StandardCopyOption
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import java.util.concurrent.Executors

class MainActivity : AppCompatActivity() {

    companion object {
        private const val TAG = "OhioPlumbingApp"
        private const val APP_ASSETS_HOST = "appassets.androidplatform.net"
        private const val ENTRY_URL = "https://appassets.androidplatform.net/assets/www/index.html"
        private const val PROGRESS_FILE = "progress.json"
        private const val PROGRESS_BACKUP_FILE = "progress.backup.json"
        private const val PROGRESS_TMP_FILE = "progress.json.tmp"
        private const val PENDING_EXPORT_CACHE_FILE = "pending_export.json"
        private const val PREFS_NAME = "ohio_plumbing_prefs"
        private const val PREF_THEME = "theme"
        private const val MAX_IMPORT_BYTES = 16 * 1024 * 1024
        private val COLOR_DARK_BG = Color.parseColor("#0F1117")
        private val COLOR_LIGHT_BG = Color.parseColor("#F0F2F5")
    }

    private lateinit var rootContainer: FrameLayout
    private lateinit var webView: WebView
    private lateinit var assetLoader: WebViewAssetLoader

    private val fileLock = Any()
    private val ioExecutor = Executors.newSingleThreadExecutor()

    @Volatile
    private var pendingExportJson: String? = null

    @Volatile
    private var currentTheme: String = "dark"

    private val createDocumentLauncher = registerForActivityResult(
        ActivityResultContracts.CreateDocument("application/json")
    ) { uri: Uri? ->
        val cacheFile = File(cacheDir, PENDING_EXPORT_CACHE_FILE)
        val payload = pendingExportJson ?: if (cacheFile.exists()) {
            runCatching { cacheFile.readText(StandardCharsets.UTF_8) }.getOrNull()
        } else {
            null
        }
        pendingExportJson = null
        runCatching { if (cacheFile.exists()) cacheFile.delete() }
        if (uri == null) {
            notifyExportResult(ok = false, message = "", canceled = true)
            return@registerForActivityResult
        }
        if (payload.isNullOrBlank()) {
            notifyExportResult(ok = false, message = "No progress data to export.", canceled = false)
            return@registerForActivityResult
        }
        ioExecutor.execute {
            try {
                contentResolver.openOutputStream(uri, "wt")?.use { out ->
                    out.write(payload.toByteArray(StandardCharsets.UTF_8))
                    out.flush()
                } ?: throw IllegalStateException("Unable to open destination file.")
                notifyExportResult(ok = true, message = "Progress backup exported cleanly.", canceled = false)
            } catch (e: Exception) {
                Log.e(TAG, "Failed to export backup", e)
                notifyExportResult(
                    ok = false,
                    message = "Failed to export backup: ${e.message ?: "Write error"}",
                    canceled = false
                )
            }
        }
    }

    private val openDocumentLauncher = registerForActivityResult(
        ActivityResultContracts.OpenDocument()
    ) { uri: Uri? ->
        if (uri == null) return@registerForActivityResult
        ioExecutor.execute {
            try {
                val bytes = contentResolver.openInputStream(uri)?.use { input ->
                    val buffer = ByteArray(8192)
                    val out = java.io.ByteArrayOutputStream()
                    var total = 0
                    while (true) {
                        val read = input.read(buffer)
                        if (read == -1) break
                        total += read
                        if (total > MAX_IMPORT_BYTES) {
                            throw IllegalArgumentException("Backup file exceeds maximum supported size.")
                        }
                        out.write(buffer, 0, read)
                    }
                    out.toByteArray()
                } ?: throw IllegalStateException("Unable to open selected backup file.")

                val content = String(bytes, StandardCharsets.UTF_8)
                if (content.isBlank()) {
                    throw IllegalArgumentException("Selected backup file is empty.")
                }
                val quoted = JSONObject.quote(content)
                runOnUiThread {
                    if (::webView.isInitialized) {
                        webView.evaluateJavascript(
                            "if (typeof window.__onAndroidImportProgress === 'function') { window.__onAndroidImportProgress($quoted); }",
                            null
                        )
                    }
                }
            } catch (e: Exception) {
                Log.e(TAG, "Failed to import backup", e)
                val msg = e.message ?: "Failed to read backup file."
                val quotedMsg = JSONObject.quote(msg)
                runOnUiThread {
                    if (::webView.isInitialized) {
                        webView.evaluateJavascript(
                            "if (typeof window.__onAndroidImportError === 'function') { window.__onAndroidImportError($quotedMsg); }",
                            null
                        )
                    }
                    Toast.makeText(this@MainActivity, msg, Toast.LENGTH_SHORT).show()
                }
            }
        }
    }

    private fun readInitialTheme(): String {
        val prefs = getSharedPreferences(PREFS_NAME, MODE_PRIVATE)
        val cached = prefs.getString(PREF_THEME, null)
        if (cached == "light" || cached == "dark") return cached

        val raw = runCatching {
            val primary = File(filesDir, PROGRESS_FILE)
            if (primary.exists()) primary.readText(StandardCharsets.UTF_8) else ""
        }.getOrDefault("")
        if (raw.isNotBlank()) {
            val parsedTheme = runCatching {
                JSONObject(raw).optJSONObject("settings")?.optString("theme", "dark")
            }.getOrNull()
            if (parsedTheme == "light" || parsedTheme == "dark") {
                prefs.edit().putString(PREF_THEME, parsedTheme).apply()
                return parsedTheme
            }
        }
        return "dark"
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        val initialTheme = readInitialTheme()
        currentTheme = initialTheme
        val initialIsLight = initialTheme == "light"
        val initialBgColor = if (initialIsLight) COLOR_LIGHT_BG else COLOR_DARK_BG

        enableEdgeToEdge(
            statusBarStyle = if (initialIsLight) {
                SystemBarStyle.light(initialBgColor, initialBgColor)
            } else {
                SystemBarStyle.dark(initialBgColor)
            },
            navigationBarStyle = if (initialIsLight) {
                SystemBarStyle.light(initialBgColor, initialBgColor)
            } else {
                SystemBarStyle.dark(initialBgColor)
            }
        )
        super.onCreate(savedInstanceState)
        window.decorView.setBackgroundColor(initialBgColor)

        rootContainer = FrameLayout(this).apply {
            layoutParams = ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
            setBackgroundColor(initialBgColor)
        }

        ViewCompat.setOnApplyWindowInsetsListener(rootContainer) { view, windowInsets ->
            val insets = windowInsets.getInsets(
                WindowInsetsCompat.Type.systemBars() or
                    WindowInsetsCompat.Type.displayCutout() or
                    WindowInsetsCompat.Type.ime()
            )
            view.setPadding(insets.left, insets.top, insets.right, insets.bottom)
            WindowInsetsCompat.CONSUMED
        }

        assetLoader = WebViewAssetLoader.Builder()
            .setDomain(APP_ASSETS_HOST)
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        val isDebuggable = (applicationInfo.flags and ApplicationInfo.FLAG_DEBUGGABLE) != 0
        WebView.setWebContentsDebuggingEnabled(isDebuggable)

        webView = WebView(this).apply {
            layoutParams = FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.MATCH_PARENT
            )
            setBackgroundColor(initialBgColor)
            overScrollMode = WebView.OVER_SCROLL_IF_CONTENT_SCROLLS

            settings.apply {
                javaScriptEnabled = true
                domStorageEnabled = true
                allowFileAccess = false
                allowContentAccess = false
                builtInZoomControls = true
                displayZoomControls = false
                useWideViewPort = true
                loadWithOverviewMode = true
                setSupportMultipleWindows(false)
                cacheMode = WebSettings.LOAD_DEFAULT
            }

            addJavascriptInterface(AndroidBridge(), "androidBridge")

            webChromeClient = object : WebChromeClient() {
                override fun onConsoleMessage(consoleMessage: ConsoleMessage): Boolean {
                    if (isDebuggable || consoleMessage.messageLevel() == ConsoleMessage.MessageLevel.ERROR) {
                        Log.d(
                            TAG,
                            "[JS:${consoleMessage.messageLevel()}] ${consoleMessage.message()} (${consoleMessage.sourceId()}:${consoleMessage.lineNumber()})"
                        )
                    }
                    return super.onConsoleMessage(consoleMessage)
                }
            }

            webViewClient = object : WebViewClient() {
                override fun shouldInterceptRequest(
                    view: WebView,
                    request: WebResourceRequest
                ): WebResourceResponse? {
                    val url = request.url
                    if (url.scheme == "data" || url.scheme == "blob") {
                        return null
                    }
                    if (url.scheme == "https" && url.host == APP_ASSETS_HOST) {
                        return assetLoader.shouldInterceptRequest(url)
                    }
                    // Strictly block external network requests since app is 100% offline
                    return WebResourceResponse(
                        "text/plain",
                        "utf-8",
                        ByteArrayInputStream(ByteArray(0))
                    )
                }

                override fun shouldOverrideUrlLoading(
                    view: WebView,
                    request: WebResourceRequest
                ): Boolean {
                    val url = request.url
                    if (url.scheme == "https" && url.host == APP_ASSETS_HOST) {
                        return false
                    }
                    if (url.scheme == "http" || url.scheme == "https" || url.scheme == "mailto") {
                        try {
                            startActivity(Intent(Intent.ACTION_VIEW, url))
                        } catch (_: ActivityNotFoundException) {
                            Toast.makeText(
                                this@MainActivity,
                                "No app available to open link.",
                                Toast.LENGTH_SHORT
                            ).show()
                        }
                    }
                    return true
                }
            }
        }

        rootContainer.addView(webView)
        setContentView(rootContainer)
        applySystemTheme(initialTheme)

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                webView.evaluateJavascript(
                    "(function(){ return (typeof window.__appHandleBack === 'function') ? window.__appHandleBack() : 'exit'; })()"
                ) { rawResult ->
                    val cleaned = rawResult?.trim()?.removeSurrounding("\"")
                    if (cleaned == "exit" || cleaned.isNullOrEmpty() || cleaned == "null") {
                        finish()
                    }
                }
            }
        })

        webView.loadUrl(ENTRY_URL)
    }

    override fun onResume() {
        super.onResume()
        if (::webView.isInitialized) {
            webView.onResume()
        }
    }

    override fun onPause() {
        if (::webView.isInitialized) {
            webView.evaluateJavascript(
                "if (typeof window.__appFlushBeforeBackground === 'function') { window.__appFlushBeforeBackground(); } else if (window.AppStorage && typeof window.AppStorage.flushSave === 'function') { window.AppStorage.flushSave(); }",
                null
            )
            webView.onPause()
        }
        super.onPause()
    }

    override fun onDestroy() {
        ioExecutor.shutdownNow()
        if (::webView.isInitialized) {
            rootContainer.removeView(webView)
            webView.removeJavascriptInterface("androidBridge")
            webView.destroy()
        }
        super.onDestroy()
    }

    private fun applySystemTheme(theme: String) {
        val isLight = theme == "light"
        currentTheme = if (isLight) "light" else "dark"
        val bgColor = if (isLight) COLOR_LIGHT_BG else COLOR_DARK_BG

        enableEdgeToEdge(
            statusBarStyle = if (isLight) {
                SystemBarStyle.light(bgColor, bgColor)
            } else {
                SystemBarStyle.dark(bgColor)
            },
            navigationBarStyle = if (isLight) {
                SystemBarStyle.light(bgColor, bgColor)
            } else {
                SystemBarStyle.dark(bgColor)
            }
        )

        window.decorView.setBackgroundColor(bgColor)
        if (::rootContainer.isInitialized) {
            rootContainer.setBackgroundColor(bgColor)
        }
        if (::webView.isInitialized) {
            webView.setBackgroundColor(bgColor)
        }

        WindowInsetsControllerCompat(window, window.decorView).apply {
            isAppearanceLightStatusBars = isLight
            isAppearanceLightNavigationBars = isLight
        }
    }

    private fun notifyExportResult(ok: Boolean, message: String, canceled: Boolean) {
        val quotedMsg = JSONObject.quote(message)
        runOnUiThread {
            if (::webView.isInitialized) {
                webView.evaluateJavascript(
                    "(function(){ if (typeof window.__onAndroidExportProgress === 'function') { window.__onAndroidExportProgress($ok, $quotedMsg, $canceled); return true; } return false; })()"
                ) { handled ->
                    if (handled != "true" && message.isNotBlank()) {
                        Toast.makeText(this@MainActivity, message, Toast.LENGTH_SHORT).show()
                    }
                }
            } else if (message.isNotBlank()) {
                Toast.makeText(this@MainActivity, message, Toast.LENGTH_SHORT).show()
            }
        }
    }

    private fun isValidJsonObject(raw: String): Boolean {
        return try {
            JSONObject(raw)
            true
        } catch (_: JSONException) {
            false
        }
    }

    private fun atomicMove(source: File, target: File) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            try {
                Files.move(
                    source.toPath(),
                    target.toPath(),
                    StandardCopyOption.REPLACE_EXISTING,
                    StandardCopyOption.ATOMIC_MOVE
                )
                return
            } catch (_: Exception) {
                Files.move(
                    source.toPath(),
                    target.toPath(),
                    StandardCopyOption.REPLACE_EXISTING
                )
                return
            }
        }
        if (target.exists()) {
            target.delete()
        }
        if (!source.renameTo(target)) {
            source.copyTo(target, overwrite = true)
            source.delete()
        }
    }

    @Keep
    inner class AndroidBridge {

        @JavascriptInterface
        fun loadProgress(): String {
            synchronized(fileLock) {
                val primary = File(filesDir, PROGRESS_FILE)
                val backup = File(filesDir, PROGRESS_BACKUP_FILE)

                if (primary.exists()) {
                    try {
                        val raw = primary.readText(StandardCharsets.UTF_8)
                        if (raw.isNotBlank() && isValidJsonObject(raw)) {
                            return raw
                        }
                    } catch (e: Exception) {
                        Log.w(TAG, "Primary progress read failed; falling back to backup", e)
                    }
                }

                if (backup.exists()) {
                    try {
                        val raw = backup.readText(StandardCharsets.UTF_8)
                        if (raw.isNotBlank() && isValidJsonObject(raw)) {
                            return raw
                        }
                    } catch (e: Exception) {
                        Log.w(TAG, "Backup progress read failed", e)
                    }
                }
                return ""
            }
        }

        @JavascriptInterface
        fun saveProgress(json: String?): Boolean {
            if (json.isNullOrBlank() || !isValidJsonObject(json)) {
                return false
            }
            synchronized(fileLock) {
                return try {
                    val primary = File(filesDir, PROGRESS_FILE)
                    val backup = File(filesDir, PROGRESS_BACKUP_FILE)
                    val tmp = File(filesDir, PROGRESS_TMP_FILE)

                    tmp.writeText(json, StandardCharsets.UTF_8)
                    if (primary.exists() && primary.length() > 0L) {
                        try {
                            primary.copyTo(backup, overwrite = true)
                        } catch (e: Exception) {
                            Log.w(TAG, "Non-fatal backup copy failure", e)
                        }
                    }
                    atomicMove(tmp, primary)
                    true
                } catch (e: Exception) {
                    Log.e(TAG, "Failed to save progress.json", e)
                    false
                }
            }
        }

        @JavascriptInterface
        fun exportProgress(json: String?) {
            if (json.isNullOrBlank()) {
                notifyExportResult(ok = false, message = "Nothing to export.", canceled = false)
                return
            }
            pendingExportJson = json
            runCatching {
                File(cacheDir, PENDING_EXPORT_CACHE_FILE).writeText(json, StandardCharsets.UTF_8)
            }
            runOnUiThread {
                try {
                    val stamp = SimpleDateFormat("yyyy-MM-dd", Locale.US).format(Date())
                    createDocumentLauncher.launch("ohio-plumbing-prep-backup-$stamp.json")
                } catch (e: Exception) {
                    pendingExportJson = null
                    runCatching { File(cacheDir, PENDING_EXPORT_CACHE_FILE).delete() }
                    notifyExportResult(
                        ok = false,
                        message = "Unable to open file saver: ${e.message ?: "Unavailable"}",
                        canceled = false
                    )
                }
            }
        }

        @JavascriptInterface
        fun requestImportProgress() {
            runOnUiThread {
                try {
                    openDocumentLauncher.launch(arrayOf("*/*"))
                } catch (e: Exception) {
                    val msg = "Unable to open file picker: ${e.message ?: "Unavailable"}"
                    val quotedMsg = JSONObject.quote(msg)
                    if (::webView.isInitialized) {
                        webView.evaluateJavascript(
                            "if (typeof window.__onAndroidImportError === 'function') { window.__onAndroidImportError($quotedMsg); }",
                            null
                        )
                    }
                    Toast.makeText(this@MainActivity, msg, Toast.LENGTH_SHORT).show()
                }
            }
        }

        @JavascriptInterface
        fun setThemePreference(theme: String?) {
            val valid = if (theme == "light") "light" else "dark"
            getSharedPreferences(PREFS_NAME, MODE_PRIVATE).edit().putString(PREF_THEME, valid).apply()
            runOnUiThread {
                applySystemTheme(valid)
            }
        }

        @JavascriptInterface
        fun setActiveSession(active: Boolean) {
            runOnUiThread {
                if (active) {
                    window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
                } else {
                    window.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
                }
            }
        }

        @JavascriptInterface
        fun getAppVersion(): String {
            return try {
                val pInfo = packageManager.getPackageInfo(packageName, 0)
                pInfo.versionName ?: "2.0.0"
            } catch (_: Exception) {
                "2.0.0"
            }
        }
    }
}
