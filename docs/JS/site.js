"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Newsletter storage
  const form = document.getElementById("newsletterForm");
  const emailInput = document.getElementById("newsletterEmail");
  const KEY = "readify_newsletter_email";

  if (form && emailInput) {
    const saved = localStorage.getItem(KEY);
    if (saved) emailInput.value = saved;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!emailInput.checkValidity()) {
        emailInput.focus();
        return;
      }
      localStorage.setItem(KEY, emailInput.value.trim());
      alert("Subscribed! (Saved to localStorage)");
    });
  }
});
