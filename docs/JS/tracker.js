"use strict";

// Self-contained helpers (works even if utils.js is missing)
function saveJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}
function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  console.log("tracker.js loaded ✅"); // <- keep this for testing

  const form = document.getElementById("trackerForm");
  const resetBtn = document.getElementById("resetBtn");

  const bookName = document.getElementById("bookName");
  const totalPages = document.getElementById("totalPages");
  const pagesRead = document.getElementById("pagesRead");
  const pagesPerDay = document.getElementById("pagesPerDay");

  const progressPct = document.getElementById("progressPct");
  const remainingPagesEl = document.getElementById("remainingPages");
  const daysLeftEl = document.getElementById("daysLeft");
  const finishDateEl = document.getElementById("finishDate");
  const progressFill = document.getElementById("progressFill");

  const formMsg = document.getElementById("formMsg");
  const savedMsg = document.getElementById("savedMsg");

  const STORAGE_KEY = "readify_tracker";

  function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
  }

  function formatDateLocal(date) {
    return date.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "2-digit"
    });
  }

  function setText(el, text) {
    if (el) el.textContent = text;
  }

  function setProgress(percent) {
    const p = clamp(percent, 0, 100);
    setText(progressPct, `${p.toFixed(0)}%`);
    if (progressFill) progressFill.style.width = `${p}%`;
  }

  function calcAndRender(data, shouldSave = true) {
    const total = Number(data.totalPages);
    const read = Number(data.pagesRead);
    const speed = Number(data.pagesPerDay);

    if (!Number.isFinite(total) || total <= 0) return false;
    if (!Number.isFinite(read) || read < 0) return false;
    if (!Number.isFinite(speed) || speed <= 0) return false;

    if (read > total) {
      setText(formMsg, "Pages read cannot be more than total pages.");
      return false;
    }

    setText(formMsg, "");

    const remaining = total - read;
    const pct = (read / total) * 100;

    const daysLeft = remaining === 0 ? 0 : Math.ceil(remaining / speed);

    const finish = new Date();
    finish.setDate(finish.getDate() + daysLeft);

    setProgress(pct);
    setText(remainingPagesEl, String(remaining));
    setText(daysLeftEl, String(daysLeft));
    setText(finishDateEl, remaining === 0 ? "Completed ✔" : formatDateLocal(finish));

    if (shouldSave) {
      saveJSON(STORAGE_KEY, {
        bookName: data.bookName || "",
        totalPages: total,
        pagesRead: read,
        pagesPerDay: speed,
        updatedAt: new Date().toISOString()
      });
      setText(savedMsg, "Saved automatically ✔");
    }

    return true;
  }

  function loadSaved() {
    const saved = loadJSON(STORAGE_KEY, null);
    if (!saved) return;

    if (bookName) bookName.value = saved.bookName || "";
    if (totalPages) totalPages.value = saved.totalPages ?? "";
    if (pagesRead) pagesRead.value = saved.pagesRead ?? "";
    if (pagesPerDay) pagesPerDay.value = saved.pagesPerDay ?? "";

    calcAndRender(saved, false);
    setText(savedMsg, "Loaded saved tracker data ✔");
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      console.log("calculate submit ✅"); // <- testing

      const data = {
        bookName: bookName?.value.trim() || "",
        totalPages: totalPages?.value,
        pagesRead: pagesRead?.value,
        pagesPerDay: pagesPerDay?.value
      };

      const ok = calcAndRender(data, true);
      if (!ok) setText(formMsg, "Please enter valid numbers to calculate.");
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      if (form) form.reset();

      setProgress(0);
      setText(remainingPagesEl, "0");
      setText(daysLeftEl, "—");
      setText(finishDateEl, "—");
      setText(savedMsg, "");
      setText(formMsg, "");
    });
  }

  loadSaved();
});
