/* Gallery scroll — 3D tilt-into-view column gallery. Vanilla port of
   a Framer Motion (motion/react) ContainerScroll effect: as the
   visitor scrolls through a tall wrapper, a sticky 3-column grid
   rotates from a steep tilt down to flat and scales down to size,
   then the columns drift apart at slightly different rates. No
   framer-motion/GSAP dependency — same rAF scroll-progress pattern
   used for the homepage's scroll-hero and parallax effects. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var wrap = document.querySelector("[data-gallery-scroll]");
  if (!wrap || reduceMotion) return;

  var grid = wrap.querySelector(".gallery-scroll-grid");
  var cols = wrap.querySelectorAll(".gallery-scroll-col");
  if (!grid || !cols.length) return;

  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var clamp01 = function (v) { return Math.max(0, Math.min(1, v)); };

  var ticking = false;
  function update() {
    var rect = wrap.getBoundingClientRect();
    var scrollDistance = wrap.offsetHeight - window.innerHeight;
    var progress = clamp01(scrollDistance > 0 ? -rect.top / scrollDistance : 0);

    // First half of the scroll: tilt from 75deg down to flat.
    var rotateX = lerp(75, 0, clamp01(progress / 0.5));
    // Second half: scale down from 1.2x to 1x.
    var scale = progress <= 0.5 ? 1.2 : lerp(1.2, 1, clamp01((progress - 0.5) / 0.4));
    grid.style.transform = "rotateX(" + rotateX.toFixed(2) + "deg) scale(" + scale.toFixed(3) + ")";

    // Once mostly flat, let the columns drift apart — middle column
    // goes the opposite direction from the outer two.
    var colProgress = clamp01((progress - 0.5) / 0.5);
    cols.forEach(function (col, i) {
      var dir = i === 1 ? 1 : -1;
      var y = lerp(0, dir * 10, colProgress);
      col.style.transform = "translateY(" + y.toFixed(2) + "%)";
    });

    ticking = false;
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
})();
