"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("cardsGrid");
  const searchInput = document.getElementById("searchInput");
  const genreSelect = document.getElementById("genreSelect");
  const clearBtn = document.getElementById("clearBtn");
  const resultCount = document.getElementById("resultCount");

  const modal = document.getElementById("bookModal");
  const backdrop = document.getElementById("modalBackdrop");
  const closeBtn = document.getElementById("closeModal");

  const titleEl = document.getElementById("modalTitle");
  const subEl = document.getElementById("modalSub");
  const coverEl = document.getElementById("modalCover");
  const synEl = document.getElementById("modalSynopsis");
  const preEl = document.getElementById("modalPrequels");
  const seqEl = document.getElementById("modalSequels");
  const ratingsBody = document.getElementById("modalRatings");

  const saveViewedBtn = document.getElementById("saveViewedBtn");
  const viewedMsg = document.getElementById("viewedMsg");

  const VIEWED_KEY = "readify_viewed_books";

  // ---------- Helpers ----------
  function uniqueGenres() {
    const set = new Set(BOOKS.map(b => b.genre));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }

  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[ch]));
  }

  function lengthLabel(pages) {
    if (pages <= 200) return "Short";
    if (pages <= 400) return "Medium";
    return "Long";
  }

  // ---------- Render ----------
  function renderGenres() {
    if (!genreSelect) return;
    const genres = uniqueGenres();
    // keep "All" then add options
    genres.forEach(g => {
      const opt = document.createElement("option");
      opt.value = g;
      opt.textContent = g;
      genreSelect.appendChild(opt);
    });
  }

  function cardHTML(book) {
    return `
      <article class="card book-card" role="button" tabindex="0" data-id="${escapeHTML(book.id)}" aria-label="Open ${escapeHTML(book.title)}">
        <img class="cover" src="${escapeHTML(book.cover)}" alt="Cover of ${escapeHTML(book.title)}" loading="lazy" />
        <div>
          <h3>${escapeHTML(book.title)}</h3>
          <p class="muted">${escapeHTML(book.author)}</p>
          <div class="card-meta">
            <span class="pill">${escapeHTML(book.genre)}</span>
            <span class="pill">${book.pages} pages</span>
            <span class="pill">${lengthLabel(book.pages)}</span>
          </div>
        </div>
      </article>
    `;
  }

  function applyFilters() {
    const q = (searchInput?.value || "").trim().toLowerCase();
    const g = (genreSelect?.value || "all").toLowerCase();

    const filtered = BOOKS.filter(b => {
      const matchesText =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q);

      const matchesGenre =
        g === "all" || b.genre.toLowerCase() === g;

      return matchesText && matchesGenre;
    });

    if (grid) grid.innerHTML = filtered.map(cardHTML).join("");
    if (resultCount) resultCount.textContent = String(filtered.length);

    // bind click handlers (since we re-render)
    if (grid) {
      grid.querySelectorAll(".book-card").forEach(card => {
        card.addEventListener("click", () => openFromCard(card));
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openFromCard(card);
          }
        });
      });
    }
  }

  // ---------- Modal ----------
  let currentBookId = null;

  function fillList(ul, items) {
    if (!ul) return;
    ul.innerHTML = "";
    if (!items || items.length === 0) {
      const li = document.createElement("li");
      li.textContent = "None";
      ul.appendChild(li);
      return;
    }
    items.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item;
      ul.appendChild(li);
    });
  }

  function fillRatings(tbody, rows) {
    if (!tbody) return;
    tbody.innerHTML = "";
    rows.forEach(r => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${escapeHTML(r.source)}</td>
        <td>${escapeHTML(r.rating)}</td>
        <td>${escapeHTML(r.review)}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  function openModal(book) {
    currentBookId = book.id;
    if (titleEl) titleEl.textContent = book.title;
    if (subEl) subEl.textContent = `${book.author} • ${book.genre} • ${book.pages} pages`;
    if (synEl) synEl.textContent = book.synopsis;

    if (coverEl) {
      coverEl.src = book.cover;
      coverEl.alt = `Cover of ${book.title}`;
    }

    fillList(preEl, book.prequels);
    fillList(seqEl, book.sequels);
    fillRatings(ratingsBody, book.ratings || []);

    if (viewedMsg) viewedMsg.textContent = "";

    if (backdrop) backdrop.hidden = false;
    if (modal && typeof modal.showModal === "function") {
      modal.showModal();
    }
  }

  function closeModal() {
    if (modal && modal.open) modal.close();
    if (backdrop) backdrop.hidden = true;
    currentBookId = null;
  }

  function openFromCard(card) {
    const id = card.getAttribute("data-id");
    const book = BOOKS.find(b => b.id === id);
    if (book) openModal(book);
  }

  // backdrop click closes
  if (backdrop) {
    backdrop.addEventListener("click", closeModal);
  }

  if (closeBtn) closeBtn.addEventListener("click", closeModal);

  // ESC closes (dialog does it, but we also keep backdrop in sync)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  if (modal) {
    modal.addEventListener("close", () => {
      if (backdrop) backdrop.hidden = true;
    });
  }

  // Save as viewed (localStorage)
  if (saveViewedBtn) {
    saveViewedBtn.addEventListener("click", () => {
      if (!currentBookId) return;

      const viewed = loadJSON(VIEWED_KEY, []);
      if (!viewed.includes(currentBookId)) viewed.push(currentBookId);
      saveJSON(VIEWED_KEY, viewed);

      if (viewedMsg) viewedMsg.textContent = "Saved as viewed ✔";
    });
  }

  // ---------- Events ----------
  if (searchInput) searchInput.addEventListener("input", applyFilters);
  if (genreSelect) genreSelect.addEventListener("change", applyFilters);

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      if (genreSelect) genreSelect.value = "all";
      applyFilters();
    });
  }

  // ---------- Init ----------
  renderGenres();
  applyFilters();
});
