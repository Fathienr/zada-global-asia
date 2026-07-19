/**
 * Main application script
 * Handles: custom cursor, scroll progress bar, scroll-reveal animations,
 * animated statistic counters, back-to-top button, and a light parallax
 * on the hero aperture graphic.
 */
(function () {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  /* ==================================================================
     1. Custom cursor (desktop only)
     ================================================================== */
  if (!isTouch) {
    const dot = document.getElementById("cursorDot");
    const ring = document.getElementById("cursorRing");
    let ringX = 0, ringY = 0, mouseX = 0, mouseY = 0;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      requestAnimationFrame(animateRing);
    }
    animateRing();

    document.querySelectorAll("a, button, [data-cursor-hover]").forEach((el) => {
      el.addEventListener("mouseenter", () => ring.classList.add("is-active"));
      el.addEventListener("mouseleave", () => ring.classList.remove("is-active"));
    });
  }

  /* ==================================================================
     2. Scroll progress bar
     ================================================================== */
  const progressBar = document.getElementById("scrollProgress");
  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${pct}%`;
  }
  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });

  /* ==================================================================
     3. Scroll reveal (fade up / left / right / zoom)
     ================================================================== */
  const revealEls = document.querySelectorAll("[data-reveal]");
  revealEls.forEach((el) => {
    const delay = el.getAttribute("data-reveal-delay");
    if (delay) el.style.setProperty("--reveal-delay", `${delay}s`);
  });

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ==================================================================
     4. Animated counters — run once per element when it enters view
     ================================================================== */
  const counters = document.querySelectorAll("[data-counter]");

  function animateCounter(el) {
    const target = parseInt(el.getAttribute("data-counter"), 10) || 0;
    const suffix = el.getAttribute("data-suffix") || "";
    const duration = 1600;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const value = Math.round(target * eased);
      el.textContent = suffix ? `${value}` : `${value}`;
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = `${target}`;
        const card = el.closest(".stat-card__value");
        if (card) {
          card.classList.add("is-counting");
          setTimeout(() => card.classList.remove("is-counting"), 1500);
        }
      }
    }

    if (prefersReducedMotion) {
      el.textContent = `${target}`;
    } else {
      requestAnimationFrame(tick);
    }
  }

  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((el) => counterObserver.observe(el));
  } else {
    counters.forEach(animateCounter);
  }

  /* ==================================================================
     5. Back to top button
     ================================================================== */
  const backToTop = document.getElementById("backToTop");
  function toggleBackToTop() {
    backToTop.classList.toggle("is-visible", window.scrollY > 480);
  }
  toggleBackToTop();
  window.addEventListener("scroll", toggleBackToTop, { passive: true });
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });

  /* ==================================================================
     6. Hero aperture — subtle parallax tilt on mouse move (desktop only)
     ================================================================== */
  const heroVisual = document.querySelector(".hero__visual");
  if (heroVisual && !isTouch && !prefersReducedMotion) {
    heroVisual.addEventListener("mousemove", (e) => {
      const rect = heroVisual.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      heroVisual.style.transform = `rotate3d(${-relY}, ${relX}, 0, 6deg)`;
    });
    heroVisual.addEventListener("mouseleave", () => {
      heroVisual.style.transform = "rotate3d(0,0,0,0deg)";
    });
    heroVisual.style.transition = "transform 0.4s ease-out";
    heroVisual.style.transformStyle = "preserve-3d";
  }

  /* ==================================================================
     7. Smooth anchor navigation (fallback for browsers ignoring
        scroll-behavior, and to close in-page focus correctly)
     ================================================================== */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (targetId.length < 2) return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
      history.pushState(null, "", targetId);
    });
  });
})();
