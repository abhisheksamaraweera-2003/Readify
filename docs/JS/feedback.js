"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("feedbackForm");
  const resetBtn = document.getElementById("fbResetBtn");
  const clearBtn = document.getElementById("fbClearBtn");

  const nameEl = document.getElementById("fbName");
  const emailEl = document.getElementById("fbEmail");
  const ratingEl = document.getElementById("fbRating");
  const messageEl = document.getElementById("fbMessage");

  const statusEl = document.getElementById("fbMsg");
  const listEl = document.getElementById("fbList");
  const emptyEl = document.getElementById("fbEmpty");

  const KEY = "readify_feedback";

  function setText(el, t) {
    if (el) el.textContent = t;
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function loadAll() {
    return loadJSON(KEY, []);
  }

  function saveAll(arr) {
    saveJSON(KEY, arr);
  }

  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    }[ch]));
  }

  function starsFromRating(n) {
    const num = Math.max(1, Math.min(5, Number(n) || 0));
    return "★★★★★".slice(0, num) + "☆☆☆☆☆".slice(0, 5 - num);
  }

  function render() {
    const arr = loadAll();
    if (!listEl || !emptyEl) return;

    listEl.innerHTML = "";

    if (arr.length === 0) {
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;

    arr.slice(0, 8).forEach(item => {
      const li = document.createElement("li");
      li.className = "feedback-item";

      const stars = starsFromRating(item.rating);

      li.innerHTML = `
        <div>
          <strong>${escapeHTML(item.name)}</strong>
          <span class="muted"> — ${escapeHTML(stars)}</span>
        </div>
        <div class="feedback-meta">
          ${escapeHTML(item.email)} • ${escapeHTML(item.date)}
        </div>
        <div class="muted" style="margin-top:8px;">
          ${escapeHTML(item.message)}
        </div>
      `;

      listEl.appendChild(li);
    });
  }

  function validate() {
    const name = (nameEl?.value || "").trim();
    const email = (emailEl?.value || "").trim();
    const rating = (ratingEl?.value || "").trim();
    const message = (messageEl?.value || "").trim();

    if (name.length < 2) return { ok: false, msg: "Name must be at least 2 characters." };
    if (!isValidEmail(email)) return { ok: false, msg: "Please enter a valid email." };
    if (!rating) return { ok: false, msg: "Please choose a rating." };
    if (message.length < 10) return { ok: false, msg: "Message must be at least 10 characters." };

    return { ok: true, data: { name, email, rating, message } };
  }

  // Submit feedback
  form?.addEventListener("submit", (e) => {
    e.preventDefault();

    const v = validate();
    if (!v.ok) {
      setText(statusEl, v.msg);
      return;
    }

    const entry = {
      id: crypto?.randomUUID ? crypto.randomUUID() : String(Date.now()),
      ...v.data,
      date: new Date().toLocaleString()
    };

    const arr = loadAll();
    arr.unshift(entry);
    saveAll(arr);

    setText(statusEl, "Feedback saved ✔ Thank you!");
    form.reset();
    render();
  });

  // Reset form
  resetBtn?.addEventListener("click", () => {
    form?.reset();
    setText(statusEl, "");
  });

  // Clear all feedback
  clearBtn?.addEventListener("click", () => {
    saveAll([]);
    render();
    setText(statusEl, "All feedback cleared.");
  });

  // FAQ Accordion (only one open at a time)
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const answer = item?.querySelector(".faq-a");
      if (!answer) return;

      const isOpen = btn.getAttribute("aria-expanded") === "true";

      // Close all
      document.querySelectorAll(".faq-q").forEach(b => b.setAttribute("aria-expanded", "false"));
      document.querySelectorAll(".faq-a").forEach(a => (a.hidden = true));
      document.querySelectorAll(".faq-icon").forEach(i => (i.textContent = "+"));

      // Open selected if it was closed
      if (!isOpen) {
        btn.setAttribute("aria-expanded", "true");
        answer.hidden = false;
        const icon = btn.querySelector(".faq-icon");
        if (icon) icon.textContent = "−";
      }
    });
  });

  // Init
  render();
});
