(() => {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const root = document.documentElement;
  const video = document.querySelector(".page-background video");
  let queued = false;
  function update() {
    queued = false;
    const y = Math.max(0, window.scrollY);
    const h = window.innerHeight;
    const distance = Math.max(
      1,
      document.querySelector("main").offsetHeight - h,
    );
    root.style.setProperty(
      "--night-progress",
      motion.matches ? "0" : String(Math.min(1, y / distance)),
    );
    root.style.setProperty(
      "--background-offset",
      motion.matches ? "0px" : `${-Math.min(y * 0.045, h * 0.045)}px`,
    );
    root.style.setProperty(
      "--intro-offset",
      motion.matches ? "0px" : `${Math.min(y, h) * 0.18}px`,
    );
  }
  function schedule() {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  }
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule);
  function syncMotion() {
    if (motion.matches) video?.pause();
    else video?.play().catch(() => {});
    schedule();
  }
  motion.addEventListener("change", syncMotion);
  syncMotion();
  if ("IntersectionObserver" in window && !motion.matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
      },
      { threshold: 0.08 },
    );
    document
      .querySelectorAll(
        "main .content h2, .copy, .work, #contact p, #contact > a",
      )
      .forEach((el) => {
        el.classList.add("reveal-ready");
        observer.observe(el);
      });
  }
})();
// Кнопка повернення нагору
const backToTop = document.getElementById("backToTop");

function toggleBackToTop() {
  const scrollPosition = window.scrollY + window.innerHeight;
  const pageHeight = document.documentElement.scrollHeight;

  backToTop.classList.toggle(
    "visible",
    scrollPosition >= pageHeight - 20 && window.scrollY > 0,
  );
}

window.addEventListener("scroll", toggleBackToTop);
window.addEventListener("resize", toggleBackToTop);

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

toggleBackToTop();
