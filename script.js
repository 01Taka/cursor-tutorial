(function () {
  "use strict";

  const sidebarEl = document.getElementById("sidebar");
  const menuToggle = document.getElementById("menu-toggle");
  const tocLinks = document.querySelectorAll(".toc a");

  let backdrop = null;

  function ensureBackdrop() {
    if (backdrop) return backdrop;
    backdrop = document.createElement("div");
    backdrop.className = "sidebar-backdrop";
    backdrop.setAttribute("aria-hidden", "true");
    backdrop.addEventListener("click", closeSidebar);
    document.body.appendChild(backdrop);
    return backdrop;
  }

  function openSidebar() {
    sidebarEl.classList.add("is-open");
    ensureBackdrop().classList.add("is-visible");
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeSidebar() {
    sidebarEl.classList.remove("is-open");
    if (backdrop) backdrop.classList.remove("is-visible");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  menuToggle.addEventListener("click", function () {
    if (sidebarEl.classList.contains("is-open")) {
      closeSidebar();
    } else {
      openSidebar();
    }
  });

  tocLinks.forEach(function (link) {
    link.addEventListener("click", closeSidebar);
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 768) {
      closeSidebar();
    }
  });
})();
