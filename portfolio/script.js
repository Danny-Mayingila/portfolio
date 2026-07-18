document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  // 1. Menu Mobile Toggle
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");

      const icon = menuToggle.querySelector("i");
      if (navLinks.classList.contains("active")) {
        icon.className = "fa-solid fa-xmark";
      } else {
        icon.className = "fa-solid fa-bars";
      }
    });
  }

  // 2. Fermeture du menu mobile après clic et gestion du scroll
  const links = document.querySelectorAll(".nav-links a");
  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      // Si le lien commence par #, c'est une ancre interne
      if (link.getAttribute("href").startsWith("#")) {
        if (navLinks && navLinks.classList.contains("active")) {
          navLinks.classList.remove("active");
          menuToggle.querySelector("i").className = "fa-solid fa-bars";
        }
      }
    });
  });
});
