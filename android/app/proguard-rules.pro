# Keep @JavascriptInterface methods and WebView bridge classes intact under R8
-keepattributes JavascriptInterface
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
-keep class com.ohio.plumbing.examsimulator.MainActivity$AndroidBridge {
    *;
}
