"use strict";

// Mountain tabs
const indicators = document.querySelectorAll(".car-indicator");

indicators.forEach((indicator) => {
  indicator.addEventListener("click", () => {
    indicators.forEach((item) => {
      item.classList.remove("active");
    });

    indicator.classList.add("active");
  });
});

// Smooth navigation
let scrollAnimation;

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const hash = link.getAttribute("href");

    const target =
      hash === "#" ? null : document.getElementById(hash.slice(1));

    if (hash !== "#" && !target) return;

    event.preventDefault();

    cancelAnimationFrame(scrollAnimation);

    const start = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    const end = target
      ? Math.min(target.getBoundingClientRect().top + start, maxScroll)
      : 0;

    const distance = end - start;
    const duration = 1200;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo({ top: end, behavior: "instant" });
      return;
    }

    let startTime = null;

    function animate(currentTime) {
      if (startTime === null) startTime = currentTime;

      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      const easing = progress < 0.5
        ? 2 * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;

      window.scrollTo({
        top: start + distance * easing,
        behavior: "instant"
      });

      if (progress < 1) {
        scrollAnimation = requestAnimationFrame(animate);
      }
    }

    scrollAnimation = requestAnimationFrame(animate);
  });
});

// Mobile accordion
document.querySelectorAll(".js-accordion").forEach((question) => {
  const button = question.querySelector("button");
  const answer = question.nextElementSibling;

  if (!button || !answer) return;

  button.setAttribute("aria-expanded", "false");

  button.addEventListener("click", () => {
    const isOpen =
      button.getAttribute("aria-expanded") === "true";

    button.setAttribute("aria-expanded", String(!isOpen));

    answer.style.height = isOpen
      ? "0px"
      : `${answer.scrollHeight}px`;
  });

  window.addEventListener("resize", () => {
    if (button.getAttribute("aria-expanded") === "true") {
      answer.style.height = `${answer.scrollHeight}px`;
    }
  });
});