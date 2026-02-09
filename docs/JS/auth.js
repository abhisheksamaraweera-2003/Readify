"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const loginOpen = document.getElementById("loginOpen");
  const loginLabel = document.getElementById("loginLabel");

  const dialog = document.getElementById("authDialog");
  const backdrop = document.getElementById("authBackdrop");
  const closeBtn = document.getElementById("authClose");

  const form = document.getElementById("loginForm");
  const nameInp = document.getElementById("loginName");
  const emailInp = document.getElementById("loginEmail");
  const msg = document.getElementById("authMsg");

  const logoutBtn = document.getElementById("logoutBtn");
  const loginSubmitBtn = document.getElementById("loginSubmitBtn");

  const KEY = "readify_user";

  const setText = (el, t) => { if (el) el.textContent = t; };

  function getUser() {
    try { return JSON.parse(localStorage.getItem(KEY) || "null"); }
    catch { return null; }
  }

  function setUser(user) {
    localStorage.setItem(KEY, JSON.stringify(user));
  }

  function clearUser() {
    localStorage.removeItem(KEY);
  }

  function updateNav() {
    const user = getUser();
    if (!loginLabel) return;

    if (user?.name) {
      loginLabel.textContent = `Hi, ${user.name}`;
    } else {
      loginLabel.textContent = "Login";
    }
  }

  function openDialog() {
    if (backdrop) backdrop.hidden = false;

    const user = getUser();
    if (user) {
      if (nameInp) nameInp.value = user.name || "";
      if (emailInp) emailInp.value = user.email || "";
      if (logoutBtn) logoutBtn.hidden = false;
      if (loginSubmitBtn) loginSubmitBtn.textContent = "Update";
      setText(msg, "You’re logged in (stored locally).");
    } else {
      if (logoutBtn) logoutBtn.hidden = true;
      if (loginSubmitBtn) loginSubmitBtn.textContent = "Login";
      setText(msg, "");
    }

    if (dialog && typeof dialog.showModal === "function") dialog.showModal();
  }

  function closeDialog() {
    if (dialog && dialog.open) dialog.close();
    if (backdrop) backdrop.hidden = true;
  }

  // Open/close handlers
  loginOpen?.addEventListener("click", openDialog);
  closeBtn?.addEventListener("click", closeDialog);
  backdrop?.addEventListener("click", closeDialog);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDialog();
  });

  dialog?.addEventListener("close", () => {
    if (backdrop) backdrop.hidden = true;
  });

  // Login / Update
  form?.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = (nameInp?.value || "").trim();
    const email = (emailInp?.value || "").trim();

    if (name.length < 2) {
      setText(msg, "Please enter a valid name.");
      return;
    }

    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!okEmail) {
      setText(msg, "Please enter a valid email address.");
      return;
    }

    setUser({ name, email, updatedAt: new Date().toISOString() });
    setText(msg, "Logged in ✔");
    updateNav();

    if (logoutBtn) logoutBtn.hidden = false;
    if (loginSubmitBtn) loginSubmitBtn.textContent = "Update";
  });

  // Logout
  logoutBtn?.addEventListener("click", () => {
    clearUser();
    if (nameInp) nameInp.value = "";
    if (emailInp) emailInp.value = "";
    setText(msg, "Logged out.");
    if (logoutBtn) logoutBtn.hidden = true;
    if (loginSubmitBtn) loginSubmitBtn.textContent = "Login";
    updateNav();
  });

  // init
  updateNav();
});
