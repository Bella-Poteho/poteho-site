/* Poteho live chat — Tawk.to widget (added 2026-11-30; deferred 2026-12-25)
 * Kept as a standalone file so all pages share one snippet.
 * Deferred until the visitor interacts or 3s after page load, so the widget
 * never competes with first-screen content on mobile networks.
 * To change the widget/property, only edit s1.src below. */
(function () {
  var started = false;
  function load() {
    if (started) return;
    started = true;
    var Tawk_API = window.Tawk_API = window.Tawk_API || {};
    var Tawk_LoadStart = new Date();
    var s1 = document.createElement("script");
    var s0 = document.getElementsByTagName("script")[0];
    s1.async = true;
    s1.src = "https://embed.tawk.to/6b0ba4946cfd093cb6786ac4/1k8inlpp0";
    s1.charset = "UTF-8";
    s1.setAttribute("crossorigin", "*");
    s0.parentNode.insertBefore(s1, s0);
  }
  function schedule() {
    if (document.readyState === "complete") {
      setTimeout(load, 3000);
    } else {
      window.addEventListener("load", function () { setTimeout(load, 3000); }, { once: true });
    }
  }
  ["click", "touchstart", "keydown", "scroll"].forEach(function (evt) {
    window.addEventListener(evt, load, { once: true, passive: true });
  });
  schedule();
})();
