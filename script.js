
/* =========================================
   NAVEEN NALLABOTHULA - PORTFOLIO
   JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // ---------- MOBILE NAVIGATION ----------

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const navigationItems = document.querySelectorAll(".nav-links a");

  function closeMenu() {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.innerHTML = "☰";
    menuToggle.setAttribute("aria-label", "Open navigation");
  }

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

      const isOpen = navLinks.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.innerHTML = isOpen ? "✕" : "☰";
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );

    });

    // Close menu after clicking a navigation link

    navigationItems.forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    // Close menu when clicking outside

    document.addEventListener("click", event => {

      const clickedInsideMenu = navLinks.contains(event.target);
      const clickedToggle = menuToggle.contains(event.target);

      if (!clickedInsideMenu && !clickedToggle) {
        closeMenu();
      }

    });

    // Close menu when switching to desktop width

    window.addEventListener("resize", () => {
      if (window.innerWidth > 800) {
        closeMenu();
      }
    });

  }


  // ---------- AUTOMATIC COPYRIGHT YEAR ----------

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  // ---------- ACTIVE NAVIGATION HIGHLIGHT ----------

  const sections = document.querySelectorAll(
    "main section[id], footer[id]"
  );

  if ("IntersectionObserver" in window && sections.length > 0) {

    const observer = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            const currentId = entry.target.id;

            navigationItems.forEach(link => {

              const isActive =
                link.getAttribute("href") === `#${currentId}`;

              link.classList.toggle("active", isActive);

            });

          }

        });

      },
      {
        root: null,
        rootMargin: "-25% 0px -65% 0px",
        threshold: 0
      }
    );

    sections.forEach(section => observer.observe(section));

  }


  // ---------- CONSOLE MESSAGE ----------

  console.log(
    "%c NAVEEN | CYBERSECURITY PORTFOLIO ",
    "background:#67ed43;color:#071007;padding:8px;font-weight:bold;"
  );

  console.log(
    "%c Stay secure. Stay curious. ",
    "color:#67ed43;font-size:12px;"
  );

});
