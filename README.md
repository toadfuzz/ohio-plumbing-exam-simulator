# Ohio Contractor Plumbing Exam Simulator (v2.0.0)

Offline-first exam simulator and field reference for the **Ohio Construction Industry Licensing Board (OCILB) Plumbing Contractor** and **Ohio Contractor's Business & Law** exams.

- **380 Practice Questions:** 265 OCILB Trade questions (2024 Ohio Plumbing Code `OAC 4101:3` / 2021 IPC, 2021 IFGC Fuel Gas, Plumbing Math, OSHA 29 CFR 1926) + 100 Ohio Business & Law questions (`NASCLA Ohio 4th Ed.`, `ORC 4740`, `ORC 1311`) + 15 extra high-yield OCILB items.
- **75 Interactive Isometric SVG Diagrams:** Real-time vector schematics with solution overlays hidden during timed exams and revealed in study/review.
- **7 Calculators & 9 Code Tables:** DFU & Pipe Sizer, Slope/Fall, Wet & Stack Vent (`§906.2 >40 ft` upsize), 45°/Rolling Offsets & Storm GPM, Trap Arm (`Table 909.1`), IFGC Gas Pipe (`Table 402.4(2)`), OSHA Trenching & OPC `Table 403.1`, plus an OCILB Exam-Day Playbook & Glossary.
- **100% Offline:** Works without internet on Windows, Android, and iPhone/iPad.

---

[Open the web app](https://ohio-plumbing-exam.huedalto4096.chatgpt.site/) · [Download Android or Windows](https://ohio-plumbing-exam.huedalto4096.chatgpt.site/downloads/)

For the latest question corrections use the web app. The downloadable 2.0.0 installers predate the December review. This independent practice bank is not an official exam. Check current code editions and exam references. Run `node scripts/check-bank.cjs` from the repository root to check bank structure and selected answer keys.

## Install on Your Device (One Repo for All Platforms)

You do **not** need separate repositories for Windows, Android, and iPhone. Everything lives in this single repository:

### Windows (PC / Laptop)
Use the Windows installer on the downloads page above. Windows may warn because the file is unsigned.

### Android (Phone / Tablet)
1. Download the APK from the downloads page above.
2. Tap the `.apk` in your **Files** app.
3. If prompted:
   - Enable **Allow from this source** for your browser or Files app.
   - On Google Play Protect's scan prompt, tap **More details → Install anyway**.
   - On Samsung Galaxy phones, if **Auto Blocker** is on (*Settings → Security and privacy → Auto Blocker*), turn it off temporarily to sideload.

### iPhone and iPad

Open the hosted simulator in Safari. Tap Share → Add to Home Screen, enable Open as Web App if offered and tap Add. Launch the new icon while connected. Wait for **Ready offline** on the hub before testing in airplane mode. Use the Home Screen app consistently since Safari may keep separate progress. Export progress before removing the app or clearing site data.

### Build from source

Edit `src/`. The Apple web app needs no Xcode or Apple account. Run `node scripts/build-pwa.cjs` with Node 22 in a clean checkout. Publish the contents of the new `pwa/` folder together at one HTTPS path. The build verifies asset references and icon sizes and fingerprints the offline cache. Keep the same origin and path for updates. The native `ios/` wrapper is optional and separate.

**Actions → Simulator builds** packages the PWA, unsigned Windows EXEs and a debug APK on pushes to main or manual runs. Download each successful job's artifact from its run. The web artifact needs a hosting deployment after a change. The Android test signing key can change between runners, so back up progress before switching builds. Existing `dist/` downloads are separate from these builds.

### Optional public GitHub Pages deployment

If your plan supports Pages for this repository, select Settings → Pages → Source → GitHub Actions. Under Actions, run **Publish Apple web app** on main. The job publishes only the staged app and shows the install URL. All questions will be publicly readable. Repeat after web changes. Keep the repository private.
