
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#primary-nav");

function closeMenu() {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
}

function openMenu() {
  nav.classList.add("open");
  menuButton.setAttribute("aria-expanded", "true");
  menuButton.setAttribute("aria-label", "Close navigation");
}

menuButton.addEventListener("click", (event) => {
  event.stopPropagation();

  if (nav.classList.contains("open")) {
    closeMenu();
  } else {
    openMenu();
  }
});

// Close when a link is selected
nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", closeMenu);
});

// Close when tapping outside
document.addEventListener("click", (event) => {
  if (
    nav.classList.contains("open") &&
    !nav.contains(event.target) &&
    !menuButton.contains(event.target)
  ) {
    closeMenu();
  }
});

// Close when touching outside
document.addEventListener("touchstart", (event) => {
  if (
    nav.classList.contains("open") &&
    !nav.contains(event.target) &&
    !menuButton.contains(event.target)
  ) {
    closeMenu();
  }
}, { passive: true });

// Close when scrolling
window.addEventListener("scroll", () => {
  if (nav.classList.contains("open")) {
    closeMenu();
  }
}, { passive: true });

// Close with Escape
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
