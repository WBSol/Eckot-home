document.addEventListener("DOMContentLoaded", () => {
  // Mobile Menu Toggle
  const menuBtn = document.createElement("div");
  menuBtn.className = "menu-btn";
  menuBtn.innerHTML = "&#9776;"; // Hamburger icon
  menuBtn.style.cssText = `
        display: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: white;
    `;

  const nav = document.querySelector("nav");
  const navLinks = document.querySelector(".nav-links");

  // Insert menu button before the CTA button or inside nav
  nav.insertBefore(menuBtn, nav.querySelector(".btn"));

  // Media query check
  const checkMobile = () => {
    if (window.innerWidth <= 968) {
      menuBtn.style.display = "block";
    } else {
      menuBtn.style.display = "none";
      navLinks.style.display = "flex";
    }
  };

  checkMobile();
  window.addEventListener("resize", checkMobile);

  menuBtn.addEventListener("click", () => {
    if (navLinks.style.display === "flex") {
      navLinks.style.display = "none";
    } else {
      navLinks.style.display = "flex";
      navLinks.style.flexDirection = "column";
      navLinks.style.position = "absolute";
      navLinks.style.top = "80px";
      navLinks.style.left = "0";
      navLinks.style.width = "100%";
      navLinks.style.background = "rgba(5, 5, 5, 0.95)";
      navLinks.style.padding = "20px";
      navLinks.style.borderBottom = "1px solid #333";
    }
  });

  // Smooth Scroll for Anchors
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth",
      });
      // Close mobile menu if open
      if (window.innerWidth <= 968) {
        navLinks.style.display = "none";
      }
    });
  });

  // Project Filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const caseCards = document.querySelectorAll(".case-studies-grid .case-card");

  if (filterBtns.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        // Remove active class from all
        filterBtns.forEach((b) => {
          b.classList.remove("btn-primary");
          b.classList.add("btn-outline");
        });
        // Add active class to clicked
        btn.classList.remove("btn-outline");
        btn.classList.add("btn-primary");

        const filterValue = btn.getAttribute("data-filter");

        caseCards.forEach((card) => {
          if (filterValue === "all" || card.getAttribute("data-category") === filterValue) {
            card.style.display = "block";
          } else {
            card.style.display = "none";
          }
        });
      });
    });
  }
});
