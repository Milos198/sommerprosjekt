(() => {
  const menu = document.querySelector(".main-nav");
  let lastScrollY = window.scrollY;
  let threshold = 200;
  let ticking = false;

  const handleScroll = () => {
    const currentScrollY = window.scrollY;

    // Vis meny alltid hvis nær toppen
    if (currentScrollY < threshold) {
      menu.classList.remove("hide");
      lastScrollY = currentScrollY;
      ticking = false;
      return;
    }

    if (currentScrollY > lastScrollY) {
      // Nedover → skjul meny
      menu.classList.add("hide");
    } else if (currentScrollY < lastScrollY) {
      // Oppover → vis meny
      menu.classList.remove("hide");
    }

    lastScrollY = currentScrollY;
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(handleScroll);
      ticking = true;
    }
  });
})();
