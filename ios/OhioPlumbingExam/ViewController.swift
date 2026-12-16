import UIKit
import UniformTypeIdentifiers
import WebKit

private final class WeakScriptMessageHandler: NSObject, WKScriptMessageHandler {
    weak var delegate: WKScriptMessageHandler?

    init(delegate: WKScriptMessageHandler) {
        self.delegate = delegate
        super.init()
    }

    func userContentController(
        _ userContentController: WKUserContentController,
        didReceive message: WKScriptMessage
    ) {
        delegate?.userContentController(userContentController, didReceive: message)
    }
}

final class ViewController: UIViewController {

    static let darkBackgroundColor = UIColor(
        red: 15.0 / 255.0,
        green: 17.0 / 255.0,
        blue: 23.0 / 255.0,
        alpha: 1.0
    ) // #0F1117

    static let lightBackgroundColor = UIColor(
        red: 240.0 / 255.0,
        green: 242.0 / 255.0,
        blue: 245.0 / 255.0,
        alpha: 1.0
    ) // #F0F2F5

    private static let bridgeHandlerName = "iosBridge"
    private static let storageDirectoryName = "OhioPlumbingExam"
    private static let progressFileName = "progress.json"
    private static let progressBackupFileName = "progress.backup.json"
    private static let progressTmpFileName = "progress.json.tmp"
    private static let maxImportBytes = 16 * 1024 * 1024

    private enum PickerMode {
        case export(tempURL: URL)
        case importBackup
    }

    private let ioQueue = DispatchQueue(
        label: "com.ohio.plumbing.examsimulator.storage",
        qos: .utility
    )

    private var webView: WKWebView!
    private var userContentController: WKUserContentController!
    private var currentTheme: String = "dark"
    private var activePickerMode: PickerMode?

    deinit {
        if let ucc = userContentController {
            ucc.removeScriptMessageHandler(forName: Self.bridgeHandlerName)
        }
        DispatchQueue.main.async {
            UIApplication.shared.isIdleTimerDisabled = false
        }
    }

    override var preferredStatusBarStyle: UIStatusBarStyle {
        return currentTheme == "light" ? .darkContent : .lightContent
    }

    override func viewDidLoad() {
        super.viewDidLoad()

        let initialProgress = readProgressFromDisk()
        currentTheme = Self.extractTheme(from: initialProgress) ?? "dark"

        let configuration = WKWebViewConfiguration()
        configuration.setURLSchemeHandler(
            WebAssetSchemeHandler(),
            forURLScheme: WebAssetSchemeHandler.scheme
        )
        configuration.websiteDataStore = .default()
        configuration.allowsInlineMediaPlayback = true
        configuration.preferences.javaScriptCanOpenWindowsAutomatically = false

        let ucc = WKUserContentController()
        ucc.add(WeakScriptMessageHandler(delegate: self), name: Self.bridgeHandlerName)
        configuration.userContentController = ucc
        self.userContentController = ucc

        installBridgeUserScript(initialProgress: initialProgress)

        let webView = WKWebView(frame: .zero, configuration: configuration)
        webView.translatesAutoresizingMaskIntoConstraints = false
        webView.navigationDelegate = self
        webView.uiDelegate = self
        webView.isOpaque = false
        webView.allowsBackForwardNavigationGestures = false
        #if DEBUG && compiler(>=5.8)
        if #available(iOS 16.4, *) {
            webView.isInspectable = true
        }
        #endif

        view.addSubview(webView)
        NSLayoutConstraint.activate([
            webView.topAnchor.constraint(equalTo: view.topAnchor),
            webView.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            webView.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            webView.trailingAnchor.constraint(equalTo: view.trailingAnchor)
        ])
        self.webView = webView

        applyTheme(currentTheme)

        if let entryURL = URL(string: WebAssetSchemeHandler.entryURLString) {
            webView.load(URLRequest(url: entryURL))
        }
    }

    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        applyTheme(currentTheme)
    }

    func flushPendingProgress() {
        guard isViewLoaded, let webView = webView else { return }
        webView.evaluateJavaScript(
            "if (typeof window.__appFlushBeforeBackground === 'function') { window.__appFlushBeforeBackground(); } else if (window.AppStorage && typeof window.AppStorage.flushSave === 'function') { window.AppStorage.flushSave(); }",
            completionHandler: nil
        )
    }

    // MARK: - WKUserScript Injection

    private func installBridgeUserScript(initialProgress: String) {
        guard let ucc = userContentController else { return }
        ucc.removeAllUserScripts()

        let appVersion = Self.bundleAppVersion()
        let scriptSource = """
        (function () {
          window.__IOS_INITIAL_PROGRESS__ = \(Self.jsStringLiteral(initialProgress));
          window.__IOS_APP_VERSION__ = \(Self.jsStringLiteral(appVersion));

          function postToNative(action, payload) {
            try {
              if (
                window.webkit &&
                window.webkit.messageHandlers &&
                window.webkit.messageHandlers.iosBridge
              ) {
                window.webkit.messageHandlers.iosBridge.postMessage({
                  action: action,
                  payload: payload === undefined ? null : payload
                });
              }
            } catch (err) {
              // Non-fatal if native message handler is unavailable
            }
          }

          window.iosBridge = {
            loadProgress: function () {
              postToNative("loadProgress", null);
              return typeof window.__IOS_INITIAL_PROGRESS__ === "string"
                ? window.__IOS_INITIAL_PROGRESS__
                : "";
            },
            saveProgress: function (jsonStr) {
              var serialized =
                typeof jsonStr === "string"
                  ? jsonStr
                  : (jsonStr !== null && jsonStr !== undefined ? JSON.stringify(jsonStr) : "");
              window.__IOS_INITIAL_PROGRESS__ = serialized;
              postToNative("saveProgress", serialized);
              return true;
            },
            exportProgress: function (jsonStr) {
              var serialized =
                typeof jsonStr === "string"
                  ? jsonStr
                  : (jsonStr !== null && jsonStr !== undefined ? JSON.stringify(jsonStr) : "");
              postToNative("exportProgress", serialized);
            },
            requestImportProgress: function () {
              postToNative("requestImportProgress", null);
            },
            setThemePreference: function (theme) {
              postToNative("setThemePreference", theme === "light" ? "light" : "dark");
            },
            setActiveSession: function (active) {
              postToNative("setActiveSession", Boolean(active));
            },
            getAppVersion: function () {
              postToNative("getAppVersion", null);
              return typeof window.__IOS_APP_VERSION__ === "string"
                ? window.__IOS_APP_VERSION__
                : "2.0.0";
            }
          };
        })();
        """

        let userScript = WKUserScript(
            source: scriptSource,
            injectionTime: .atDocumentStart,
            forMainFrameOnly: true
        )
        ucc.addUserScript(userScript)
    }

    // MARK: - Theme & Idle Timer

    private func applyTheme(_ theme: String) {
        let validTheme = (theme == "light") ? "light" : "dark"
        let isLight = (validTheme == "light")
        currentTheme = validTheme

        let uiStyle: UIUserInterfaceStyle = isLight ? .light : .dark
        overrideUserInterfaceStyle = uiStyle
        view.window?.overrideUserInterfaceStyle = uiStyle

        let bgColor = isLight ? Self.lightBackgroundColor : Self.darkBackgroundColor
        view.backgroundColor = bgColor
        view.window?.backgroundColor = bgColor

        if let webView = webView {
            webView.backgroundColor = bgColor
            webView.scrollView.backgroundColor = bgColor
            webView.scrollView.indicatorStyle = isLight ? .black : .white
        }

        setNeedsStatusBarAppearanceUpdate()
    }

    // MARK: - Atomic Disk Storage

    private func storageDirectoryURL() throws -> URL {
        let baseURL = try FileManager.default.url(
            for: .applicationSupportDirectory,
            in: .userDomainMask,
            appropriateFor: nil,
            create: true
        )
        let dirURL = baseURL.appendingPathComponent(Self.storageDirectoryName, isDirectory: true)
        if !FileManager.default.fileExists(atPath: dirURL.path) {
            try FileManager.default.createDirectory(
                at: dirURL,
                withIntermediateDirectories: true,
                attributes: nil
            )
        }
        return dirURL
    }

    private func readProgressFromDisk() -> String {
        guard let dirURL = try? storageDirectoryURL() else { return "" }
        let primaryURL = dirURL.appendingPathComponent(Self.progressFileName, isDirectory: false)
        let backupURL = dirURL.appendingPathComponent(Self.progressBackupFileName, isDirectory: false)

        for candidate in [primaryURL, backupURL] {
            if let content = readValidJSONObjectString(at: candidate) {
                return content
            }
        }
        return ""
    }

    private func readValidJSONObjectString(at url: URL) -> String? {
        guard FileManager.default.fileExists(atPath: url.path),
              let data = try? Data(contentsOf: url),
              !data.isEmpty,
              let jsonObject = try? JSONSerialization.jsonObject(with: data, options: []),
              jsonObject is [String: Any],
              let text = String(data: data, encoding: .utf8),
              !text.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty else {
            return nil
        }
        return text
    }

    private func persistProgressAtomically(_ jsonString: String) {
        let trimmed = jsonString.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty,
              let data = jsonString.data(using: .utf8),
              let parsed = try? JSONSerialization.jsonObject(with: data, options: []),
              parsed is [String: Any] else {
            return
        }

        ioQueue.async { [weak self] in
            guard let self = self else { return }
            do {
                let fm = FileManager.default
                let dirURL = try self.storageDirectoryURL()
                let primaryURL = dirURL.appendingPathComponent(Self.progressFileName, isDirectory: false)
                let backupURL = dirURL.appendingPathComponent(Self.progressBackupFileName, isDirectory: false)
                let tmpURL = dirURL.appendingPathComponent(Self.progressTmpFileName, isDirectory: false)

                try data.write(to: tmpURL, options: [.atomic])

                if fm.fileExists(atPath: primaryURL.path) {
                    if fm.fileExists(atPath: backupURL.path) {
                        try? fm.removeItem(at: backupURL)
                    }
                    try? fm.copyItem(at: primaryURL, to: backupURL)
                    _ = try fm.replaceItemAt(
                        primaryURL,
                        withItemAt: tmpURL,
                        backupItemName: nil,
                        options: .usingNewMetadataOnly
                    )
                } else {
                    try fm.moveItem(at: tmpURL, to: primaryURL)
                }

                DispatchQueue.main.async { [weak self] in
                    self?.installBridgeUserScript(initialProgress: jsonString)
                }
            } catch {
                NSLog("%@", "[OhioPlumbingExam] Failed to persist progress.json: \(error.localizedDescription)")
            }
        }
    }

    // MARK: - Export / Import Document Pickers

    private func beginExport(jsonString: String) {
        let trimmed = jsonString.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else {
            notifyExportProgress(ok: false, message: "Nothing to export.", canceled: false)
            return
        }

        cleanupActiveExportTempFile()

        let formatter = DateFormatter()
        formatter.locale = Locale(identifier: "en_US_POSIX")
        formatter.dateFormat = "yyyy-MM-dd"
        let fileName = "ohio-plumbing-prep-backup-\(formatter.string(from: Date())).json"
        let tempURL = FileManager.default.temporaryDirectory.appendingPathComponent(fileName)

        do {
            guard let data = jsonString.data(using: .utf8) else {
                notifyExportProgress(ok: false, message: "Invalid backup encoding.", canceled: false)
                return
            }
            try data.write(to: tempURL, options: [.atomic])
        } catch {
            notifyExportProgress(
                ok: false,
                message: "Unable to prepare backup file: \(error.localizedDescription)",
                canceled: false
            )
            return
        }

        activePickerMode = .export(tempURL: tempURL)
        let picker = UIDocumentPickerViewController(forExporting: [tempURL], asCopy: true)
        picker.delegate = self
        picker.presentationController?.delegate = self
        present(picker, animated: true)
    }

    private func beginImport() {
        cleanupActiveExportTempFile()
        activePickerMode = .importBackup

        let picker = UIDocumentPickerViewController(forOpeningContentTypes: [.json], asCopy: true)
        picker.delegate = self
        picker.allowsMultipleSelection = false
        picker.presentationController?.delegate = self
        present(picker, animated: true)
    }

    private func cleanupActiveExportTempFile() {
        if case let .export(tempURL) = activePickerMode {
            try? FileManager.default.removeItem(at: tempURL)
        }
    }

    private func notifyExportProgress(ok: Bool, message: String, canceled: Bool) {
        let js = "if (typeof window.__onIOSExportProgress === 'function') { window.__onIOSExportProgress(\(ok ? "true" : "false"), \(Self.jsStringLiteral(message)), \(canceled ? "true" : "false")); }"
        DispatchQueue.main.async { [weak self] in
            self?.webView?.evaluateJavaScript(js, completionHandler: nil)
        }
    }

    private func notifyImportProgress(jsonString: String) {
        let js = "if (typeof window.__onIOSImportProgress === 'function') { window.__onIOSImportProgress(\(Self.jsStringLiteral(jsonString))); }"
        DispatchQueue.main.async { [weak self] in
            self?.webView?.evaluateJavaScript(js, completionHandler: nil)
        }
    }

    private func notifyImportError(message: String) {
        let js = "if (typeof window.__onIOSImportError === 'function') { window.__onIOSImportError(\(Self.jsStringLiteral(message))); }"
        DispatchQueue.main.async { [weak self] in
            self?.webView?.evaluateJavaScript(js, completionHandler: nil)
        }
    }

    // MARK: - Helpers

    private static func bundleAppVersion() -> String {
        if let short = Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String,
           !short.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
            return short
        }
        return "2.0.0"
    }

    private static func extractTheme(from jsonString: String) -> String? {
        guard let data = jsonString.data(using: .utf8),
              let root = try? JSONSerialization.jsonObject(with: data, options: []) as? [String: Any],
              let settings = root["settings"] as? [String: Any],
              let theme = settings["theme"] as? String else {
            return nil
        }
        return theme == "light" ? "light" : "dark"
    }

    private static func jsStringLiteral(_ value: String) -> String {
        if let data = try? JSONSerialization.data(withJSONObject: [value], options: []),
           let encodedArray = String(data: data, encoding: .utf8),
           encodedArray.count >= 2 {
            let inner = String(encodedArray.dropFirst().dropLast())
            return inner
                .replacingOccurrences(of: "\u{2028}", with: "\\u2028")
                .replacingOccurrences(of: "\u{2029}", with: "\\u2029")
        }
        let escaped = value
            .replacingOccurrences(of: "\\", with: "\\\\")
            .replacingOccurrences(of: "\"", with: "\\\"")
            .replacingOccurrences(of: "\n", with: "\\n")
            .replacingOccurrences(of: "\r", with: "\\r")
            .replacingOccurrences(of: "\t", with: "\\t")
            .replacingOccurrences(of: "\u{2028}", with: "\\u2028")
            .replacingOccurrences(of: "\u{2029}", with: "\\u2029")
        return "\"\(escaped)\""
    }
}

// MARK: - WKScriptMessageHandler

extension ViewController: WKScriptMessageHandler {

    func userContentController(
        _ userContentController: WKUserContentController,
        didReceive message: WKScriptMessage
    ) {
        guard message.name == Self.bridgeHandlerName,
              let body = message.body as? [String: Any],
              let action = body["action"] as? String else {
            return
        }

        let payload = body["payload"]

        switch action {
        case "loadProgress", "getAppVersion":
            break

        case "saveProgress":
            if let jsonString = payload as? String {
                persistProgressAtomically(jsonString)
            } else if let obj = payload,
                      JSONSerialization.isValidJSONObject(obj),
                      let data = try? JSONSerialization.data(withJSONObject: obj, options: []),
                      let jsonString = String(data: data, encoding: .utf8) {
                persistProgressAtomically(jsonString)
            }

        case "exportProgress":
            if let jsonString = payload as? String {
                beginExport(jsonString: jsonString)
            } else if let obj = payload,
                      JSONSerialization.isValidJSONObject(obj),
                      let data = try? JSONSerialization.data(withJSONObject: obj, options: [.prettyPrinted]),
                      let jsonString = String(data: data, encoding: .utf8) {
                beginExport(jsonString: jsonString)
            } else {
                notifyExportProgress(ok: false, message: "Nothing to export.", canceled: false)
            }

        case "requestImportProgress":
            beginImport()

        case "setThemePreference":
            let theme = (payload as? String) ?? "dark"
            applyTheme(theme)

        case "setActiveSession":
            let active = (payload as? Bool) ?? ((payload as? NSNumber)?.boolValue ?? false)
            UIApplication.shared.isIdleTimerDisabled = active

        default:
            break
        }
    }
}

// MARK: - WKNavigationDelegate & WKUIDelegate

extension ViewController: WKNavigationDelegate, WKUIDelegate {

    func webView(
        _ webView: WKWebView,
        decidePolicyFor navigationAction: WKNavigationAction,
        decisionHandler: @escaping (WKNavigationActionPolicy) -> Void
    ) {
        guard let url = navigationAction.request.url else {
            decisionHandler(.cancel)
            return
        }

        let scheme = url.scheme?.lowercased() ?? ""
        let host = url.host?.lowercased() ?? ""

        if scheme == WebAssetSchemeHandler.scheme && host == WebAssetSchemeHandler.host {
            if navigationAction.targetFrame == nil {
                webView.load(navigationAction.request)
                decisionHandler(.cancel)
                return
            }
            decisionHandler(.allow)
            return
        }

        if scheme == "about" {
            decisionHandler(.allow)
            return
        }

        if scheme == "http" || scheme == "https" || scheme == "mailto" || scheme == "tel" {
            UIApplication.shared.open(url, options: [:], completionHandler: nil)
            decisionHandler(.cancel)
            return
        }

        decisionHandler(.cancel)
    }

    func webView(
        _ webView: WKWebView,
        createWebViewWith configuration: WKWebViewConfiguration,
        for navigationAction: WKNavigationAction,
        windowFeatures: WKWindowFeatures
    ) -> WKWebView? {
        guard let url = navigationAction.request.url else { return nil }
        let scheme = url.scheme?.lowercased() ?? ""
        let host = url.host?.lowercased() ?? ""

        if scheme == WebAssetSchemeHandler.scheme && host == WebAssetSchemeHandler.host {
            webView.load(navigationAction.request)
        } else if scheme == "http" || scheme == "https" || scheme == "mailto" || scheme == "tel" {
            UIApplication.shared.open(url, options: [:], completionHandler: nil)
        }
        return nil
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        installBridgeUserScript(initialProgress: readProgressFromDisk())
        if webView.url != nil {
            webView.reload()
        } else if let entryURL = URL(string: WebAssetSchemeHandler.entryURLString) {
            webView.load(URLRequest(url: entryURL))
        }
    }

    func webView(
        _ webView: WKWebView,
        runJavaScriptAlertPanelWithMessage message: String,
        initiatedByFrame frame: WKFrameInfo,
        completionHandler: @escaping () -> Void
    ) {
        let alert = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler() })
        present(alert, animated: true)
    }

    func webView(
        _ webView: WKWebView,
        runJavaScriptConfirmPanelWithMessage message: String,
        initiatedByFrame frame: WKFrameInfo,
        completionHandler: @escaping (Bool) -> Void
    ) {
        let alert = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: "Cancel", style: .cancel) { _ in completionHandler(false) })
        alert.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler(true) })
        present(alert, animated: true)
    }
}

// MARK: - UIDocumentPickerDelegate & UIAdaptivePresentationControllerDelegate

extension ViewController: UIDocumentPickerDelegate, UIAdaptivePresentationControllerDelegate {

    func documentPicker(
        _ controller: UIDocumentPickerViewController,
        didPickDocumentsAt urls: [URL]
    ) {
        guard let mode = activePickerMode else { return }
        activePickerMode = nil

        switch mode {
        case .export(let tempURL):
            try? FileManager.default.removeItem(at: tempURL)
            notifyExportProgress(
                ok: true,
                message: "Progress backup exported cleanly.",
                canceled: false
            )

        case .importBackup:
            guard let selectedURL = urls.first else { return }
            ioQueue.async { [weak self] in
                guard let self = self else { return }
                let didAccess = selectedURL.startAccessingSecurityScopedResource()
                defer {
                    if didAccess {
                        selectedURL.stopAccessingSecurityScopedResource()
                    }
                }

                do {
                    if let attrs = try? FileManager.default.attributesOfItem(atPath: selectedURL.path),
                       let fileSize = attrs[.size] as? NSNumber,
                       fileSize.intValue > Self.maxImportBytes {
                        self.notifyImportError(message: "Backup file exceeds maximum supported size.")
                        return
                    }

                    let data = try Data(contentsOf: selectedURL)
                    if data.count > Self.maxImportBytes {
                        self.notifyImportError(message: "Backup file exceeds maximum supported size.")
                        return
                    }

                    guard let text = String(data: data, encoding: .utf8),
                          !text.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty else {
                        self.notifyImportError(message: "Selected backup file is empty.")
                        return
                    }

                    let parsed = try JSONSerialization.jsonObject(with: data, options: [])
                    guard parsed is [String: Any] else {
                        self.notifyImportError(message: "Backup file must contain a JSON object.")
                        return
                    }

                    self.notifyImportProgress(jsonString: text)
                } catch {
                    self.notifyImportError(message: "Invalid JSON backup file.")
                }
            }
        }
    }

    func documentPickerWasCancelled(_ controller: UIDocumentPickerViewController) {
        handlePickerCancellation()
    }

    func presentationControllerDidDismiss(_ presentationController: UIPresentationController) {
        handlePickerCancellation()
    }

    private func handlePickerCancellation() {
        guard let mode = activePickerMode else { return }
        activePickerMode = nil

        if case let .export(tempURL) = mode {
            try? FileManager.default.removeItem(at: tempURL)
            notifyExportProgress(ok: false, message: "", canceled: true)
        }
    }
}
