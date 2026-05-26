const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-toggle]");
const mobilePanel = document.querySelector("[data-mobile-panel]");

if (menuButton && mobilePanel) {
  const setMenuState = (open) => {
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.classList.toggle("is-open", open);
    mobilePanel.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  };

  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    setMenuState(!expanded);
  });

  mobilePanel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      setMenuState(false);
    });
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuState(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 960) {
      setMenuState(false);
    }
  });
}

if (header) {
  const onScroll = () => {
    header.style.boxShadow = window.scrollY > 14 ? "0 12px 28px rgba(20, 73, 114, 0.08)" : "none";
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}
