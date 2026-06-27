(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var navToggle = document.querySelector(".nav-toggle");
  var navMenu = document.querySelector(".nav-menu");
  var navLinks = document.querySelectorAll(".nav-menu a");
  var yearEl = document.getElementById("year");
  var revealEls = document.querySelectorAll(".reveal");
  var marqueeViewport = document.querySelector(".marquee-viewport");
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ── Header scroll state ─────────────────────────────────── */
  function onScroll() {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 24);
    }
    updateMarquee();
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ── Mobile navigation ───────────────────────────────────── */
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  /* ── Scroll-linked brand marquee ─────────────────────────── */
  var marqueeTrackWidth = 0;

  function measureMarquee() {
    if (!marqueeViewport) return;
    var track = marqueeViewport.querySelector(".marquee-track");
    if (track) {
      marqueeTrackWidth = track.offsetWidth;
    }
  }

  function updateMarquee() {
    if (!marqueeViewport || prefersReducedMotion) return;

    var scrollY = window.scrollY;
    var speed = 0.35;
    var offset = -((scrollY * speed) % marqueeTrackWidth);

    if (marqueeTrackWidth > 0) {
      marqueeViewport.style.transform = "translate3d(" + offset + "px, 0, 0)";
    }
  }

  if (marqueeViewport && !prefersReducedMotion) {
    measureMarquee();
    window.addEventListener("resize", measureMarquee, { passive: true });
    window.addEventListener("load", measureMarquee);
  }

  /* ── Scroll reveal ───────────────────────────────────────── */
  if (!prefersReducedMotion && revealEls.length) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ── Active nav link ─────────────────────────────────────── */
  var sections = document.querySelectorAll("section[id]");
  if (sections.length && navLinks.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            navLinks.forEach(function (link) {
              link.removeAttribute("aria-current");
              if (link.getAttribute("href") === "#" + entry.target.id) {
                link.setAttribute("aria-current", "page");
              }
            });
          }
        });
      },
      { rootMargin: "-42% 0px -48% 0px" }
    );

    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  /* ── Subtle magnetic hover on primary buttons ────────────── */
  if (!prefersReducedMotion) {
    document.querySelectorAll(".btn-primary").forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var rect = btn.getBoundingClientRect();
        var x = e.clientX - rect.left - rect.width / 2;
        var y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = "translate(" + x * 0.08 + "px, " + (y * 0.08 - 1) + "px)";
      });

      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "";
      });
    });
  }
})();
