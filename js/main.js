/* MTLPortraits — shared behavior. No dependencies, no network calls. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- year stamp ---- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---- mobile nav ---- */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.querySelector(".mobile-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  /* ---- hero "developing" reveal ---- */
  var heroFrame = document.querySelector(".hero-frame");
  var heroContent = document.querySelector(".hero-content");
  if (heroFrame) {
    if (reduceMotion) {
      heroFrame.classList.add("developed");
      if (heroContent) heroContent.classList.add("is-visible");
    } else {
      heroFrame.classList.add("developing");
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          heroFrame.classList.remove("developing");
          heroFrame.classList.add("developed");
        });
      });
      window.setTimeout(function () {
        if (heroContent) heroContent.classList.add("is-visible");
      }, 260);
    }
  }

  /* ---- scroll reveal ---- */
  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    } else {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
      );
      revealEls.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---- plate image fade-in once loaded ---- */
  document.querySelectorAll(".plate img").forEach(function (img) {
    if (img.complete && img.naturalWidth) {
      img.classList.add("is-loaded");
      return;
    }
    img.addEventListener("load", function () { img.classList.add("is-loaded"); });
    img.addEventListener("error", function () { img.closest(".plate").classList.add("is-empty"); });
  });

  /* ---- hero photo fade-in once loaded (falls back to the gradient behind it) ---- */
  document.querySelectorAll(".hero-photo").forEach(function (img) {
    if (img.complete && img.naturalWidth) {
      img.classList.add("is-loaded");
      return;
    }
    img.addEventListener("load", function () { img.classList.add("is-loaded"); });
  });

  /* ---- hero parallax: photo lags behind the scroll (classic parallax
     depth cue) as the hero scrolls out of view. Vanilla port of a
     GSAP ScrollTrigger + Lenis layered-parallax effect — just the
     photo layer here, since the headline already has its own
     carefully-timed "developing" entrance and shouldn't fight it. */
  var heroForParallax = document.querySelector(".hero");
  var heroPhotoEl = document.querySelector(".hero-photo");
  if (heroForParallax && heroPhotoEl && !reduceMotion) {
    var heroParallaxTicking = false;
    var updateHeroParallax = function () {
      var heroHeight = heroForParallax.offsetHeight || 1;
      var progress = Math.max(0, Math.min(1, window.scrollY / heroHeight));
      heroPhotoEl.style.transform = "translateY(" + (progress * 15) + "%)";
      heroParallaxTicking = false;
    };
    var onHeroParallaxScroll = function () {
      if (heroParallaxTicking) return;
      heroParallaxTicking = true;
      requestAnimationFrame(updateHeroParallax);
    };
    window.addEventListener("scroll", onHeroParallaxScroll, { passive: true });
    window.addEventListener("resize", onHeroParallaxScroll, { passive: true });
  }

  /* ---- portfolio filter ---- */
  var filterRow = document.querySelector(".filter-row");
  if (filterRow) {
    var buttons = filterRow.querySelectorAll("button");
    var figures = document.querySelectorAll(".contact-sheet figure");
    filterRow.addEventListener("click", function (e) {
      var btn = e.target.closest("button");
      if (!btn) return;
      buttons.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      var cat = btn.dataset.filter;
      figures.forEach(function (fig) {
        var match = cat === "all" || fig.dataset.category === cat;
        fig.style.display = match ? "" : "none";
      });
    });
  }

  /* ---- subtle parallax on plates within hero-adjacent sections ---- */
  if (!reduceMotion) {
    var parallaxEls = document.querySelectorAll("[data-parallax]");
    if (parallaxEls.length) {
      var ticking = false;
      var onScroll = function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
          var vh = window.innerHeight;
          parallaxEls.forEach(function (el) {
            var rect = el.getBoundingClientRect();
            var progress = (rect.top - vh) / (vh + rect.height);
            var shift = Math.max(-1, Math.min(1, progress)) * 18;
            el.style.transform = "translateY(" + shift + "px)";
          });
          ticking = false;
        });
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  }

  /* ---- scroll hero: clip-path reveal + background zoom-out ----
     Vanilla port of a scroll-linked hero effect (originally a React/
     framer-motion component). Reads --scroll-height and data-clip
     off each [data-scroll-hero] section; skipped entirely when the
     visitor prefers reduced motion (CSS falls back to a static,
     full-bleed image). */
  var scrollHeroes = document.querySelectorAll("[data-scroll-hero]");
  if (scrollHeroes.length && !reduceMotion) {
    var lerp = function (a, b, t) { return a + (b - a) * t; };
    var clamp01 = function (v) { return Math.max(0, Math.min(1, v)); };

    var heroInstances = Array.prototype.map.call(scrollHeroes, function (section) {
      var clip = section.querySelector(".scroll-hero-clip");
      var bgs = section.querySelectorAll(".scroll-hero-bg");
      var clipAttr = (clip.dataset.clip || "25,75").split(",").map(Number);
      var scrollHeight = parseFloat(getComputedStyle(section).getPropertyValue("--scroll-height")) || 1500;
      return { section: section, clip: clip, bgs: bgs, initialClip: clipAttr[0], finalClip: clipAttr[1], scrollHeight: scrollHeight };
    });

    var heroTicking = false;
    var updateHeroes = function () {
      heroInstances.forEach(function (h) {
        var docTop = h.section.getBoundingClientRect().top + window.scrollY;
        var progress = clamp01((window.scrollY - docTop) / h.scrollHeight);
        var progressWide = clamp01((window.scrollY - docTop) / (h.scrollHeight + 500));

        var clipStart = lerp(h.initialClip, 0, progress);
        var clipEnd = lerp(h.finalClip, 100, progress);
        h.clip.style.clipPath =
          "polygon(" + clipStart + "% " + clipStart + "%, " +
          clipEnd + "% " + clipStart + "%, " +
          clipEnd + "% " + clipEnd + "%, " +
          clipStart + "% " + clipEnd + "%)";

        var size = lerp(170, 100, progressWide) + "%";
        h.bgs.forEach(function (bg) { bg.style.backgroundSize = size; });
      });
      heroTicking = false;
    };
    var onHeroScroll = function () {
      if (heroTicking) return;
      heroTicking = true;
      requestAnimationFrame(updateHeroes);
    };
    window.addEventListener("scroll", onHeroScroll, { passive: true });
    window.addEventListener("resize", onHeroScroll, { passive: true });
    updateHeroes();
  }

  /* ---- private gallery access: no delivery platform wired yet ---- */
  var galleryForm = document.querySelector("[data-gallery-form]");
  if (galleryForm) {
    galleryForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = galleryForm.querySelector("[data-form-status]");
      if (status) {
        status.textContent = "Gallery lookup isn't wired up yet — connect this form to your delivery platform (Pixieset, Pic-Time, etc.) before launch. In the meantime, clients can be sent their gallery link directly by email.";
      }
    });
  }

  /* ---- contact / inquiry form: delivered by Netlify Forms ---- */
  var inquiryForm = document.querySelector("[data-inquiry-form]");
  if (inquiryForm) {
    inquiryForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = inquiryForm.querySelector("[data-form-status]");
      var button = inquiryForm.querySelector('[type="submit"]');
      button.disabled = true;
      status.textContent = "Sending…";
      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(inquiryForm)).toString()
      }).then(function (res) {
        if (!res.ok) throw new Error(res.status);
        inquiryForm.reset();
        status.textContent = "Thank you — your inquiry has been sent.";
      }).catch(function () {
        status.textContent = "Sorry, that didn't send. Please email manueltheshutterbug@gmail.com or call 912.644.0914.";
      }).then(function () {
        button.disabled = false;
      });
    });
  }
})();
