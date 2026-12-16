[![Ohio Plumbing Exam Simulator](docs/cover.svg)](https://toadfuzz.github.io/ohio-plumbing-exam-simulator/)

<p align="center">
  <a href="https://toadfuzz.github.io/ohio-plumbing-exam-simulator/"><strong>Open the simulator</strong></a> &nbsp; · &nbsp;
  <a href="https://toadfuzz.github.io/ohio-plumbing-exam-simulator/downloads/">Android &amp; Windows downloads</a> &nbsp; · &nbsp;
  <a href="docs/print-card.png">Print a 5 × 7 card</a>
</p>

## Study for the Ohio plumbing contractor exam

<a href="https://toadfuzz.github.io/ohio-plumbing-exam-simulator/"><img align="right" width="152" alt="Scan to open the simulator" src="docs/install.png"></a>

Practice a few questions between jobs or sit down for a timed exam. Review missed answers and work through the piping diagrams with solution overlays.

**380 practice questions** cover the plumbing trade (280) and Ohio Business & Law (100). The app includes 75 interactive isometrics, 7 calculators and 9 reference tables.

Scan the code or [open the app](https://toadfuzz.github.io/ohio-plumbing-exam-simulator/). No account required.

<br clear="right">

## Install once and study offline

| Device | How to install |
| --- | --- |
| iPhone or iPad | Open in **Safari**. Choose **Share → Add to Home Screen**, enable **Open as Web App** if offered and tap **Add**. |
| Android | Choose **Install app** in Chrome or download the [signed APK](https://toadfuzz.github.io/ohio-plumbing-exam-simulator/downloads/). |
| Windows | Install from Edge or Chrome, or download the [Windows x64 MSI](https://toadfuzz.github.io/ohio-plumbing-exam-simulator/downloads/). |
| Other devices | Open the simulator in your browser. Choose **Install app** for available options. |

Launch the installed app online and wait for **Ready offline** before disconnecting. Progress stays on the device. Use the backup option in Settings before changing browsers, switching installations or clearing site data. Import your backup in the new installation.

**Version 2.0.1** includes the December question corrections. The Windows MSI is unsigned and installs separately from the older EXE. The files in `dist/` are archived 2.0.0 builds.

## Found a questionable answer?

[Report a correction](https://github.com/toadfuzz/ohio-plumbing-exam-simulator/issues/new?template=question-correction.yml) with the topic, proposed answer and code edition or section. Please leave actual exam content out of reports.

This independent study aid has no affiliation with OCILB or PSI. Check the current candidate bulletin and applicable Ohio amendments when choosing references.

<details>
<summary><strong>Build and test the web app</strong></summary>

Use Node.js 22 in a clean checkout. Python is only needed for the example local server.

```sh
node scripts/check-bank.cjs
node scripts/build-pwa.cjs
python -m http.server 8080 --directory pwa
```

Open http://localhost:8080/. Edit `src/` and build into a fresh `pwa/` directory. The checks validate question structure, selected answer keys, asset references and icons. They cannot certify every answer.

**Publish web app** validates and deploys the web build to GitHub Pages on changes to the app, build scripts or deployment workflow on main. The QR code points directly to GitHub Pages. Regenerate both images in `docs/` if the repository name changes. **Simulator builds** produces test artifacts, including a debug APK. Use the downloads above for distribution.

</details>
