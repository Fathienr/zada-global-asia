/**
 * Footer component
 * Fills in the current year and wires contact links to the shared config
 * so they only need to be edited in one place (assets/js/config.js).
 */
(function () {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const cfg = window.ZADA_CONFIG;
  if (!cfg) return;

  const mailLink = document.querySelector('a[href^="mailto:"]');
  if (mailLink && cfg.contact?.email) {
    mailLink.setAttribute("href", `mailto:${cfg.contact.email}`);
    mailLink.textContent = cfg.contact.email;
  }

  const waLink = document.querySelector('a[href*="wa.me"]');
  if (waLink && cfg.contact?.whatsapp) {
    waLink.setAttribute("href", cfg.contact.whatsapp);
  }
})();
