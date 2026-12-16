# Ohio Contractor Plumbing Exam Simulator (v2.0.0)

Offline-first exam simulator and field reference for the **Ohio Construction Industry Licensing Board (OCILB) Plumbing Contractor** and **Ohio Contractor's Business & Law** exams.

- **380 Verified Questions:** 265 OCILB Trade questions (2024 Ohio Plumbing Code `OAC 4101:3` / 2021 IPC, 2021 IFGC Fuel Gas, Plumbing Math, OSHA 29 CFR 1926) + 100 Ohio Business & Law questions (`NASCLA Ohio 4th Ed.`, `ORC 4740`, `ORC 1311`) + 15 extra high-yield OCILB items.
- **75 Interactive Isometric SVG Diagrams:** Real-time vector schematics with solution overlays hidden during timed exams and revealed in study/review.
- **7 Calculators & 9 Code Tables:** DFU & Pipe Sizer, Slope/Fall, Wet & Stack Vent (`§906.2 >40 ft` upsize), 45°/Rolling Offsets & Storm GPM, Trap Arm (`Table 909.1`), IFGC Gas Pipe (`Table 402.4(2)`), OSHA Trenching & OPC `Table 403.1`, plus an OCILB Exam-Day Playbook & Glossary.
- **100% Offline:** Works without internet on Windows, Android, and iPhone/iPad.

---

## Install on Your Device (One Repo for All Platforms)

You do **not** need separate repositories for Windows, Android, and iPhone. Everything lives in this single repository:

### Windows (PC / Laptop)
Download either file from the `dist/` folder:
- **Installer (recommended):** `dist/Ohio Contractor Plumbing Exam Simulator Setup 2.0.0.exe`
- **Portable (no install needed):** `dist/Ohio Contractor Plumbing Exam Simulator 2.0.0.exe`

### Android (Phone / Tablet)
1. Download `dist/OhioPlumbingExamSim-2.0.0.apk` onto your Android device.
2. Tap the `.apk` in your **Files** app.
3. If prompted:
   - Enable **Allow from this source** for your browser or Files app.
   - On Google Play Protect's scan prompt, tap **More details → Install anyway**.
   - On Samsung Galaxy phones, if **Auto Blocker** is on (*Settings → Security and privacy → Auto Blocker*), turn it off temporarily to sideload.

### iPhone / iPad
**Option A — Instant Offline Web App (No Mac Needed):**
1. Enable **GitHub Pages** in this repository's **Settings → Pages** (serving the `/src` folder or root).
2. Open the GitHub Pages URL in **Safari** on your iPhone/iPad.
3. Tap **Share → Add to Home Screen**. Once opened once, the app caches all 380 questions, diagrams, and calculators for full-screen offline use.

**Option B — Native Xcode Project (`ios/`):**
- Open `ios/OhioPlumbingExam.xcodeproj` on a Mac with Xcode 15+ to build and install a native iOS app (see `ios/README.md`).

---

## Repository Structure

```text
dist/        Ready-to-install Windows (.exe) and Android (.apk) builds
src/         Shared offline web app (380 questions, SVGs, calculators, PWA)
android/     Native Kotlin Android WebView project (Gradle)
ios/         Native Swift WKWebView Xcode project
main.js      Electron desktop entry point
package.json Electron build configuration
```
