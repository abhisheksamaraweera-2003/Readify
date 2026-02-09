"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");

  // Hamburger open/close
  if (btn && menu) {
    const setOpen = (isOpen) => {
      menu.classList.toggle("open", isOpen);
      btn.setAttribute("aria-expanded", String(isOpen));
    };

    btn.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  }

  // Auto active link
  const current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll(".nav-link").forEach(a => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    a.classList.toggle("active", href === current);
  });
});
