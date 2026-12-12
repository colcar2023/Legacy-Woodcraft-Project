(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#primary-navigation");
  const navigationLinks = navigation?.querySelector(".site-nav__links");

  if (!menuButton || !navigationLinks) {
    return;
  }

  document.documentElement.classList.remove("no-js");
  document.documentElement.classList.add("js");
  menuButton.hidden = false;

  const closeMenu = (returnFocus = false) => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open site navigation");
    navigationLinks.removeAttribute("data-open");

    if (returnFocus) {
      menuButton.focus();
    }
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open site navigation" : "Close site navigation");

    if (isOpen) {
      navigationLinks.removeAttribute("data-open");
    } else {
      navigationLinks.setAttribute("data-open", "true");
    }
  });

  navigationLinks.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      closeMenu(true);
    }
  });

  window.matchMedia("(min-width: 1001px)").addEventListener("change", (event) => {
    if (event.matches) {
      closeMenu();
    }
  });
})();
