// hopOS — carrousel des captures + révélations à l'arrivée dans le viewport.
// Vanilla, sans injection HTML (uniquement textContent/attributs) : conforme CSP.
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  // 1) Révélations douces
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // 2) Carrousel
  document.querySelectorAll("[data-carousel]").forEach(function (car) {
    var track = car.querySelector(".carousel__track");
    var slides = Array.prototype.slice.call(car.querySelectorAll(".carousel__slide"));
    var prev = car.querySelector(".carousel__nav--prev");
    var next = car.querySelector(".carousel__nav--next");
    var dotsBox = car.querySelector(".carousel__dots");
    if (!track || slides.length < 2) return;

    var dots = slides.map(function (slide, i) {
      var d = document.createElement("button");
      d.type = "button";
      d.className = "carousel__dot";
      d.setAttribute("role", "tab");
      d.setAttribute("aria-label", "Aller à la capture " + (i + 1));
      d.addEventListener("click", function () { go(i); });
      if (dotsBox) { dotsBox.appendChild(d); }
      return d;
    });

    function activeIndex() {
      for (var i = 0; i < slides.length; i++) {
        if (slides[i].dataset.active === "true") { return i; }
      }
      return 0;
    }
    function go(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: "smooth" });
    }
    function update() {
      var center = track.scrollLeft + track.clientWidth / 2;
      var active = 0, best = Infinity;
      slides.forEach(function (s, i) {
        var mid = s.offsetLeft - track.offsetLeft + s.clientWidth / 2;
        var dist = Math.abs(mid - center);
        if (dist < best) { best = dist; active = i; }
        s.dataset.active = "false";
      });
      slides[active].dataset.active = "true";
      dots.forEach(function (d, i) { d.setAttribute("aria-selected", i === active ? "true" : "false"); });
      if (prev) { prev.disabled = active === 0; }
      if (next) { next.disabled = active === slides.length - 1; }
    }

    if (prev) { prev.addEventListener("click", function () { go(activeIndex() - 1); }); }
    if (next) { next.addEventListener("click", function () { go(activeIndex() + 1); }); }

    var raf;
    track.addEventListener("scroll", function () {
      if (raf) { cancelAnimationFrame(raf); }
      raf = requestAnimationFrame(update);
    }, { passive: true });
    window.addEventListener("resize", function () {
      if (raf) { cancelAnimationFrame(raf); }
      raf = requestAnimationFrame(update);
    }, { passive: true });

    update();
  });
})();
