/**
 * ZADA GLOBAL ASIA — Site configuration
 * Edit the URLs below to point service cards / footer links to the
 * correct division websites. Nothing else in the codebase needs to change.
 */
window.ZADA_CONFIG = {
  services: {
    studio: "https://studio.zada.id",
    photobooth: "https://photobooth.zada.id",
    yearbook: "https://yearbook.zada.id",
  },
  contact: {
    email: "hello@zada.id",
    whatsapp: "https://wa.me/6281234567890",
  },
};

// Apply config to any element carrying data-service-link="<key>"
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-service-link]").forEach((el) => {
    const key = el.getAttribute("data-service-link");
    const url = window.ZADA_CONFIG.services[key];
    if (url) el.setAttribute("href", url);
  });
});
