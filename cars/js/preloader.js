const startTime = performance.now();

window.addEventListener("load", function () {
  const elapsed = performance.now() - startTime;
  const delay = Math.max(0, 1500 - elapsed);

  setTimeout(function () {
    const preloader = document.getElementById("preloader");

    if (preloader) {
      preloader.remove();
    }
  }, delay);
});
