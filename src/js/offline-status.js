(() => {
  if (!/^https?:$/.test(location.protocol) || location.hostname === "appassets.androidplatform.net") return;
  const hub = document.querySelector(".hub-container");
  if (!hub) return;
  const panel = document.createElement("div");
  panel.className = "install-panel";
  panel.innerHTML = `
    <div class="install-row">
      <span role="status">Preparing offline study…</span>
      <button type="button" aria-expanded="false" aria-controls="install-guide">Install app</button>
      <a href="https://ohio-plumbing-exam.huedalto4096.chatgpt.site/downloads/" target="_blank" rel="noopener">APK &amp; MSI ↗</a>
    </div>
    <div id="install-guide" hidden>
      <p><strong>iPhone or iPad</strong> · Open this page in Safari. Tap Share → Add to Home Screen → Add. Enable Open as Web App if offered.</p>
      <p><strong>Android or desktop</strong> · Choose Install app or Add to Home Screen in your browser menu if available.</p>
      <p>Open the new icon online once and wait for “Ready offline”. Progress is local. Use Settings and Backup before switching browsers or devices.</p>
    </div>`;
  hub.prepend(panel);
  const status = panel.querySelector('[role=status]');
  const button = panel.querySelector("button");
  const guide = panel.querySelector("#install-guide");
  const installed = matchMedia("(display-mode: standalone)");
  let offer;
  function syncMode() {
    button.hidden = installed.matches || navigator.standalone === true;
    guide.hidden = true;
    button.setAttribute("aria-expanded", "false");
  }
  syncMode();
  installed.addEventListener?.("change", syncMode);
  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    offer = event;
  });
  window.addEventListener("appinstalled", () => {
    offer = null;
    button.hidden = guide.hidden = true;
  });
  button.addEventListener("click", async () => {
    if (offer) {
      const prompt = offer;
      offer = null;
      try {
        await prompt.prompt();
        if ((await prompt.userChoice).outcome === "accepted") {
          button.hidden = guide.hidden = true;
        }
        return;
      } catch { /* Fall through to manual installation instructions. */ }
    }
    guide.hidden = !guide.hidden;
    button.setAttribute("aria-expanded", String(!guide.hidden));
  });
  if (!navigator.serviceWorker) {
    status.textContent = "Online only · Offline storage unavailable";
    return;
  }
  const timer = setTimeout(() => {
    status.textContent = "Offline access unconfirmed · Reopen online";
  }, 25000);
  navigator.serviceWorker.ready.then(registration => {
    if (registration.scope !== new URL("./", location.href).href) return;
    clearTimeout(timer);
    status.textContent = "Ready offline";
    status.classList.add("offline-ready");
  });
})();
