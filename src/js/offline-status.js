(() => {
  if (!/^https?:$/.test(location.protocol) || location.hostname === "appassets.androidplatform.net") return;
  const hub = document.querySelector(".hub-container");
  const message = document.createElement("p");
  message.setAttribute("role", "status");
  message.style.cssText = "font-size:.85rem;text-align:center;margin:.5rem auto;line-height:1.5";
  hub.prepend(message);
  if (!navigator.serviceWorker) {
    message.textContent = "Offline access unavailable. Open the secure link in Safari.";
    return;
  }
  message.textContent = "Preparing offline access… Keep this app open.";
  const timer = setTimeout(() => {
    message.textContent = "Offline access unconfirmed. Check your connection and reopen the app.";
  }, 25000);
  navigator.serviceWorker.ready.then(async registration => {
    if (registration.scope !== new URL("./", location.href).href) return;
    clearTimeout(timer);
    message.textContent = "Ready offline · Progress stays on this device";
  });
})();
