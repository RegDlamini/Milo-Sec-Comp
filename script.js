
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(
    ".menu-toggle, #menu-toggle, [aria-controls='primary-navigation']"
  );

  const navigation = document.querySelector(
    ".nav-links, #primary-navigation, .navigation"
  );

  if (!menuToggle || !navigation) {
    console.error("Menu button or navigation element not found.");
    return;
  }

  function openMenu() {
    navigation.classList.add("open");
    menuToggle.classList.add("active");
    menuToggle.setAttribute("aria-expanded", "true");
  }

  function closeMenu() {
    navigation.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  function toggleMenu() {
    if (navigation.classList.contains("open")) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  menuToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleMenu();
  });

  // Close when a navigation link is selected
  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Close when clicking or tapping outside the menu
  document.addEventListener("pointerdown", (event) => {
    if (
      navigation.classList.contains("open") &&
      !navigation.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });

  // Close when scrolling
  window.addEventListener(
    "scroll",
    () => {
      if (navigation.classList.contains("open")) {
        closeMenu();
      }
    },
    { passive: true }
  );

  // Close when pressing Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // Reset menu when switching to desktop layout
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      closeMenu();
    }
  });
});
