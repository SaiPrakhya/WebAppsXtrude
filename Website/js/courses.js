(function initCoursesStage() {
  const stage = document.querySelector(".courses-stage");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!stage) {
    return;
  }

  function reveal() {
    if (reduceMotion.matches) {
      stage.classList.add("is-title-in");
      stage.classList.add("is-typed");
      return;
    }

    window.requestAnimationFrame(function () {
      stage.classList.add("is-title-in");
    });
    window.setTimeout(function () {
      stage.classList.add("is-typed");
    }, 620);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", reveal);
  } else {
    reveal();
  }
})();

(function initCoursesFind() {
  const section = document.querySelector(".courses-details");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!section) {
    return;
  }

  function show() {
    section.classList.add("is-in");
  }

  function inView() {
    return section.getBoundingClientRect().top < window.innerHeight - 24;
  }

  if (reduceMotion.matches || inView() || !("IntersectionObserver" in window)) {
    show();
    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          show();
          observer.disconnect();
        }
      });
    },
    { threshold: 0, rootMargin: "80px 0px 80px 0px" }
  );
  observer.observe(section);

  function onScrollPast() {
    if (!inView()) {
      return;
    }
    show();
    window.removeEventListener("scroll", onScrollPast);
    document.removeEventListener("scroll", onScrollPast);
  }

  window.addEventListener("scroll", onScrollPast, { passive: true });
  document.addEventListener("scroll", onScrollPast, { passive: true });
})();
