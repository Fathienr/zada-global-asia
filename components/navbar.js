/**
 * Navbar component
 * - Adds a solid/blur background once the page is scrolled
 * - Opens / closes the mobile menu
 * - Highlights the nav link matching the section in view
 */
(function () {
  const navbar = document.getElementById("navbar");
  const toggle = document.getElementById("navToggle");
  const mobile = document.getElementById("navMobile");
  const mobileClose = document.getElementById("navMobileClose");
  const navLinks = document.querySelectorAll("[data-nav]");

  if (!navbar) return;

  /* ---- Scrolled state ---------------------------------------------- */
  function updateScrolledState() {
    navbar.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  updateScrolledState();
  window.addEventListener("scroll", updateScrolledState, { passive: true });

  /* ---- Mobile menu ---------------------------------------------------- */
  function openMobile() {
    mobile.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }
  function closeMobile() {
    mobile.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (toggle && mobile) {
    toggle.addEventListener("click", openMobile);
    mobileClose?.addEventListener("click", closeMobile);
    mobile.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMobile));
  }

  /* ---- Active link highlighting via IntersectionObserver -------------- */
  const sections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
  }
})();
