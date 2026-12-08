(function () {
  const cfg = window.APP_CONFIG;
  const $ = (id) => document.getElementById(id);
  const frame = $("frame");

  function show(id) {
    ["loading", "offline", "blocked", "home"].forEach((s) => $(s).classList.toggle("show", s === id));
    frame.hidden = id !== "frame";
  }

  $("open-direct").href = cfg.appUrl;

  $("home-open").href = cfg.appUrl;
  const standalone =
    window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

  // --- Load the Apps Script web app ---
  function load() {
    if (!navigator.onLine) return show("offline");
    if (cfg.mode !== "embed") {
      // Installed app: go straight to the schedule. In a browser: show the
      // install/open page so people can install it first.
      if (standalone) { show("loading"); location.replace(cfg.appUrl); }
      else show("home");
      return;
    }
    show("loading");
    let loaded = false;
    frame.addEventListener("load", () => { loaded = true; show("frame"); }, { once: true });
    frame.src = cfg.appUrl;
    // If Google refuses to be framed (or it's very slow), offer a direct link.
    setTimeout(() => { if (!loaded) show("blocked"); }, 15000);
    // A refused frame still fires "load" (blank page), so also wait for the
    // script's "ready" message; without it, show an "Open schedule" bar.
    setTimeout(() => { if (!ready) $("fallback-bar").classList.add("show"); }, 8000);
  }

  let ready = false;
  window.addEventListener("message", (e) => {
    if (e.data && e.data.type === "schedule-robot-ready") {
      ready = true;
      $("fallback-bar").classList.remove("show");
    }
  });
  $("fallback-open").href = cfg.appUrl;
  window.addEventListener("online", () => { if ($("offline").classList.contains("show")) load(); });
  load();

  // --- Service worker (makes it installable + offline shell) ---
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }));
  }

  // --- Install prompt ---
  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const dismissed = localStorage.getItem("installDismissed") === "1";
  const bar = $("install-bar");
  $("install-close").onclick = () => { bar.classList.remove("show"); localStorage.setItem("installDismissed", "1"); };

  let deferred = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferred = e;
    $("home-install").hidden = false;
    if (!isStandalone && !dismissed && cfg.mode === "embed") bar.classList.add("show");
  });
  $("home-install").onclick = () => $("install-btn").onclick();
  $("install-btn").onclick = async () => {
    if (deferred) {
      deferred.prompt();
      await deferred.userChoice;
      deferred = null;
      bar.classList.remove("show");
      $("home-install").hidden = true;
    }
  };
  window.addEventListener("appinstalled", () => bar.classList.remove("show"));

  // iPhone/iPad: no install prompt exists, so show a hint instead.
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (isIOS && !isStandalone && !dismissed) {
    $("install-text").innerHTML = "To install: tap <b>Share</b> &#x2191; then <b>Add to Home Screen</b>";
    $("install-btn").style.display = "none";
    if (cfg.mode === "embed") bar.classList.add("show");
    $("home-text").innerHTML = "To install: tap <b>Share</b> &#x2191; then <b>Add to Home Screen</b>. Or open the schedule now.";
  }
})();
