/**
 * Loader component
 * Shows the aperture loading screen until the page has fully loaded,
 * with a small minimum-display time so it never just flashes on fast
 * connections.
 */
(function () {
  const MIN_DISPLAY_MS = 700;
  const startedAt = Date.now();

  function hideLoader() {
    const loader = document.getElementById("loader");
    if (!loader) return;
    const elapsed = Date.now() - startedAt;
    const wait = Math.max(0, MIN_DISPLAY_MS - elapsed);
    setTimeout(() => {
      loader.classList.add("is-hidden");
      document.body.style.overflow = "";
      // Allow the hero's aperture / reveal animations to begin
      document.dispatchEvent(new CustomEvent("zada:loaded"));
    }, wait);
  }

  document.body.style.overflow = "hidden";

  if (document.readyState === "complete") {
    hideLoader();
  } else {
    window.addEventListener("load", hideLoader);
    // Safety net in case 'load' is delayed by a slow third-party resource
    setTimeout(hideLoader, 4000);
  }
})();
