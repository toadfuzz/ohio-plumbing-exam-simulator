# Ohio Contractor Plumbing Exam Simulator — iOS App

Standalone, 100% offline iOS & iPadOS wrapper built with native **UIKit + `WKWebView`** and zero third-party dependencies.

## Project Configuration

- **Xcode Project:** `ios/OhioPlumbingExam.xcodeproj`
- **Target:** `OhioPlumbingExam`
- **Bundle Identifier:** `com.ohio.plumbing.examsimulator`
- **Display Name:** `Ohio Plumbing`
- **Version:** `2.0.0` (Build `2`)
- **Minimum iOS:** `15.0` (iPhone & iPad — `TARGETED_DEVICE_FAMILY = "1,2"`)
- **Swift Language Version:** `5.0`
- **External Dependencies:** None (System `UIKit`, `WebKit`, `UniformTypeIdentifiers` only)

---

## 1. Sync Web Assets (`../src` -> `OhioPlumbingExam/www`)

`OhioPlumbingExam/www` is referenced by Xcode as a **Folder Reference** (`lastKnownFileType = folder`), so every synced file and subdirectory under `www/` is copied verbatim into the `.app` bundle.

**On macOS / Linux:**
```bash
cd ios
chmod +x sync-web-assets.sh
./sync-web-assets.sh
```

**On Windows (PowerShell):**
```powershell
cd ios
.\sync-web-assets.ps1
```

---

## 2. Build & Run in Xcode on macOS

1. Open `ios/OhioPlumbingExam.xcodeproj` in Xcode 15 or newer.
2. Select the **OhioPlumbingExam** target -> **Signing & Capabilities**.
3. Choose your **Team** (an Apple ID / Personal Team works for local device testing).
   - If you use a free Personal Team and `com.ohio.plumbing.examsimulator` is already claimed on Apple's portal, change **Bundle Identifier** temporarily to a unique reverse-DNS ID (for example `com.yourname.ohio.plumbing.examsimulator`).
4. Select an iOS Simulator (e.g., *iPhone 15* or *iPad Air*) or a USB-connected iPhone/iPad, then press **Run** (`Cmd+R`).

---

## 3. Build & Export an `.ipa` (macOS CLI or CI)

### A. Signed `.ipa` (Apple Developer / Ad-Hoc / App Store)

1. Archive the Release build:
   ```bash
   cd ios
   ./sync-web-assets.sh
   xcodebuild archive \
     -project OhioPlumbingExam.xcodeproj \
     -scheme OhioPlumbingExam \
     -configuration Release \
     -destination 'generic/platform=iOS' \
     -archivePath build/OhioPlumbingExam.xcarchive
   ```

2. Create an `ExportOptions.plist` (example for `development` or `ad-hoc` distribution; set `teamID` to your 10-character Apple Team ID):
   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
   <plist version="1.0">
   <dict>
     <key>method</key>
     <string>development</string>
     <key>teamID</key>
     <string>YOURTEAMID</string>
     <key>signingStyle</key>
     <string>automatic</string>
   </dict>
   </plist>
   ```

3. Export the `.ipa`:
   ```bash
   xcodebuild -exportArchive \
     -archivePath build/OhioPlumbingExam.xcarchive \
     -exportOptionsPlist build/ExportOptions.plist \
     -exportPath build/ipa
   ```
   The exported file will be at `ios/build/ipa/OhioPlumbingExam.ipa`.

### B. Unsigned `.ipa` for Personal Sideloading (AltStore / SideStore / Sideloadly)

If you do not have a paid Apple Developer account and want to generate an unsigned `.ipa` on `macos-latest` (including GitHub Actions) for sideloading with **AltStore**, **SideStore**, or **Sideloadly**:

```bash
cd ios
./sync-web-assets.sh
xcodebuild build \
  -project OhioPlumbingExam.xcodeproj \
  -scheme OhioPlumbingExam \
  -configuration Release \
  -sdk iphoneos \
  -derivedDataPath build/DerivedData \
  CODE_SIGNING_ALLOWED=NO \
  CODE_SIGNING_REQUIRED=NO \
  CODE_SIGN_IDENTITY=""

mkdir -p build/Payload
cp -R build/DerivedData/Build/Products/Release-iphoneos/OhioPlumbingExam.app build/Payload/
(cd build && zip -qr OhioPlumbingExam-unsigned.ipa Payload)
```

To install on your iPhone/iPad:
- **AltStore / SideStore / Sideloadly:** Select `OhioPlumbingExam-unsigned.ipa`, sign with your Apple ID, and trust your developer profile under **Settings -> General -> VPN & Device Management** on the device.
- **Simulator Verification Build:**
  ```bash
  xcodebuild build \
    -project OhioPlumbingExam.xcodeproj \
    -scheme OhioPlumbingExam \
    -configuration Debug \
    -sdk iphonesimulator \
    -destination 'generic/platform=iOS Simulator' \
    CODE_SIGNING_ALLOWED=NO
  ```

### C. Example GitHub Actions Workflow (`macos-latest`)

```yaml
name: Build iOS Unsigned IPA
on: [workflow_dispatch]
jobs:
  build-ios:
    runs-on: macos-latest
    steps:
      - uses: actions/checkout@v4
      - name: Sync Web Assets & Build Unsigned IPA
        working-directory: ios
        run: |
          chmod +x sync-web-assets.sh
          ./sync-web-assets.sh
          xcodebuild build \
            -project OhioPlumbingExam.xcodeproj \
            -scheme OhioPlumbingExam \
            -configuration Release \
            -sdk iphoneos \
            -derivedDataPath build/DerivedData \
            CODE_SIGNING_ALLOWED=NO \
            CODE_SIGNING_REQUIRED=NO \
            CODE_SIGN_IDENTITY=""
          mkdir -p build/Payload
          cp -R build/DerivedData/Build/Products/Release-iphoneos/OhioPlumbingExam.app build/Payload/
          cd build && zip -qr OhioPlumbingExam-unsigned.ipa Payload
      - uses: actions/upload-artifact@v4
        with:
          name: OhioPlumbingExam-unsigned-ipa
          path: ios/build/OhioPlumbingExam-unsigned.ipa
```

---

## 4. Native Architecture & `window.iosBridge` Contract

- **`WebAssetSchemeHandler.swift` (`ohio-app://app/index.html`):** Serves bundled files from `Bundle.main/www` over a custom `WKURLSchemeHandler` with strict path-traversal rejection and explicit MIME types (HTML, CSS, JS, JSON, WebManifest, SVG, PNG, fonts). External `http`/`https`/`mailto`/`tel` links open externally via `UIApplication.shared.open`.
- **`ViewController.swift` (`WKScriptMessageHandler` + `WKUserScript`):**
  - Injects at `.atDocumentStart`:
    - `window.__IOS_INITIAL_PROGRESS__` (loaded from `Application Support/OhioPlumbingExam/progress.json` or backup, `""` if none)
    - `window.__IOS_APP_VERSION__` (`"2.0.0"`)
    - `window.iosBridge`: `loadProgress()`, `saveProgress(jsonStr)`, `exportProgress(jsonStr)`, `requestImportProgress()`, `setThemePreference(theme)`, `setActiveSession(active)`, `getAppVersion()` forwarding to `window.webkit.messageHandlers.iosBridge.postMessage({ action, payload })`.
  - **Atomic Disk Storage:** Writes JSON progress atomically to `Application Support/OhioPlumbingExam/progress.json` with a `.backup.json` fallback copy, and refreshes the `.atDocumentStart` script so WebContent restarts preserve latest state.
  - **Files Export / Import:** Uses native `UIDocumentPickerViewController` for `.json` backup export and import, reporting back via `__onIOSExportProgress(ok, message, canceled)`, `__onIOSImportProgress(jsonStr)`, and `__onIOSImportError(message)`.
  - **Theme & Screen Awake:** Dynamically updates `overrideUserInterfaceStyle`, status bar appearance, and window/WebView background colors (`#0F1117` dark / `#F0F2F5` light), and sets `UIApplication.shared.isIdleTimerDisabled` during active exam/study sessions.

---

## 5. Alternative: Offline Safari PWA Install (No Xcode Required)

If you host `src/` over HTTPS (for example GitHub Pages, Cloudflare Pages, or Netlify), iOS/iPadOS users can also open the URL in **Safari**, tap **Share -> Add to Home Screen**, and run the app full-screen offline via `manifest.webmanifest` and `sw.js`.
