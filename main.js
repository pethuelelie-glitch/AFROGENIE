document.addEventListener("DOMContentLoaded", () => {
  /* ===== CARROUSEL ===== */
  const slides = Array.from(document.querySelectorAll(".slide"));
  const prev = document.getElementById("prev");
  const next = document.getElementById("next");
  const carousel = document.getElementById("carousel");
  const mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false, addEventListener: () => {} };
  let current = 0;
  let autoplayId = null;

  const showSlide = (index) => {
    if (!slides.length) return;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === index));
  };

  const nextSlide = () => {
    current = (current + 1) % slides.length;
    showSlide(current);
  };

  const prevSlide = () => {
    current = (current - 1 + slides.length) % slides.length;
    showSlide(current);
  };

  const startAutoplay = () => {
    if (mq.matches || autoplayId || !slides.length) return;
    autoplayId = setInterval(nextSlide, 5000);
  };

  const stopAutoplay = () => {
    if (!autoplayId) return;
    clearInterval(autoplayId);
    autoplayId = null;
  };

  const pauseWhenHidden = () => {
    if (document.hidden) {
      stopAutoplay();
    } else {
      startAutoplay();
    }
  };

  if (next) next.addEventListener("click", nextSlide);
  if (prev) prev.addEventListener("click", prevSlide);

  if (carousel) {
    carousel.addEventListener("mouseenter", stopAutoplay);
    carousel.addEventListener("mouseleave", startAutoplay);
  }

  mq.addEventListener("change", () => {
    stopAutoplay();
    startAutoplay();
  });

  document.addEventListener("visibilitychange", pauseWhenHidden);
  startAutoplay();

  /* ===== CHIFFRES ANIMÉS ===== */
  const chiffres = document.querySelectorAll(".chiffre span");
  let started = false;

  function startCounting() {
    chiffres.forEach(el => {
      const target = parseFloat(el.getAttribute("data-number"));
      const isDecimal = el.getAttribute("data-decimal") === "true";
      const duration = 2000;
      const frameRate = 16;
      const totalFrames = duration / frameRate;
      let frame = 0;

      const count = () => {
        frame++;
        const progress = Math.min(frame / totalFrames, 1);
        const currentValue = target * progress;

        if (isDecimal) {
          el.textContent = currentValue.toFixed(2);
        } else {
          el.textContent = Math.floor(currentValue).toLocaleString();
        }

        if (progress < 1) {
          requestAnimationFrame(count);
        } else {
          el.textContent = isDecimal ? target.toFixed(2) : target.toLocaleString();
          el.classList.add("animate");
          setTimeout(() => el.classList.remove("animate"), 500);
        }
      };
      count();
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !started) {
          startCounting();
          started = true;
        }
      });
    }, { threshold: 0.5 });

    const section = document.querySelector(".chiffres");
    if (section) observer.observe(section);
  } else {
    startCounting();
  }

  /* ===== NAV BURGER ===== */
  const burger = document.getElementById("nav-burger");
  const navMenu = document.getElementById("nav-menu");
  const navBar = document.querySelector(".navbar");

  const closeMenu = () => {
    if (!burger || !navMenu) return;
    burger.setAttribute("aria-expanded", "false");
    burger.classList.remove("active");
    navMenu.classList.remove("active");
    document.body.classList.remove("menu-open");
  };

  if (burger && navMenu) {
    burger.addEventListener("click", () => {
      const expanded = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!expanded));
      burger.classList.toggle("active");
      navMenu.classList.toggle("active");
      document.body.classList.toggle("menu-open");
    });

    navMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
      if (!navMenu.classList.contains("active")) return;
      const target = event.target;
      if (navBar && !navBar.contains(target)) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("active")) {
        closeMenu();
      }
    });
  }

  /* ===== SCROLL REVEAL ===== */
  const revealElements = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ===== NAVBAR SCROLL EFFECT ===== */
  window.addEventListener("scroll", () => {
    if (navBar) {
      if (window.scrollY > 50) {
        navBar.classList.add("scrolled");
      } else {
        navBar.classList.remove("scrolled");
      }
    }
  });
});