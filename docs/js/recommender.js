"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const genreSel = document.getElementById("recoGenre");
  const lengthSel = document.getElementById("recoLength");
  const moodSel = document.getElementById("recoMood");

  const pickBtn = document.getElementById("pickBtn");
  const surpriseBtn = document.getElementById("surpriseBtn");
  const clearRecoBtn = document.getElementById("clearRecoBtn");

  const msg = document.getElementById("recoMsg");

  const empty = document.getElementById("recoEmpty");
  const card = document.getElementById("recoCard");
  const cover = document.getElementById("recoCover");
  const title = document.getElementById("recoTitle");
  const meta = document.getElementById("recoMeta");
  const synopsis = document.getElementById("recoSynopsis");

  const saveListBtn = document.getElementById("saveListBtn");
  const openExplorerBtn = document.getElementById("openExplorerBtn");

  const listEl = document.getElementById("readingList");
  const listEmpty = document.getElementById("listEmpty");
  const clearListBtn = document.getElementById("clearListBtn");

  const LIST_KEY = "readify_reading_list";
  let currentPick = null;

  function setText(el, t) {
    if (el) el.textContent = t;
  }

  function uniqueGenres() {
    return Array.from(new Set(BOOKS.map(b => b.genre))).sort((a, b) => a.localeCompare(b));
  }

  function lengthBucket(pages) {
    if (pages <= 200) return "short";
    if (pages <= 400) return "medium";
    return "long";
  }

  function moodMatches(book, mood) {
    if (mood === "any") return true;
    const g = (book.genre || "").toLowerCase();

    // Simple mapping (you can tweak later)
    if (mood === "cozy") return ["classic", "fiction", "mystery", "fantasy"].includes(g);
    if (mood === "serious") return ["dystopian", "sci-fi", "horror"].includes(g);
    if (mood === "adventurous") return ["fantasy", "sci-fi", "mystery"].includes(g);

    return true;
  }

  function renderGenreOptions() {
    if (!genreSel) return;
    uniqueGenres().forEach(g => {
      const opt = document.createElement("option");
      opt.value = g;
      opt.textContent = g;
      genreSel.appendChild(opt);
    });
  }

  function clearPick(customEmptyText = "Pick your preferences and click “Pick a Book”.") {
    currentPick = null;

    if (card) {
      card.hidden = true;
      card.style.display = "none";
    }

    if (empty) {
      empty.hidden = false;
      empty.style.display = "block";
      empty.textContent = customEmptyText;
    }

    if (cover) {
      cover.removeAttribute("src");
      cover.alt = "";
    }

    setText(title, "");
    setText(meta, "");
    setText(synopsis, "");
  }

  function showPick(book) {
    currentPick = book;

    if (empty) {
      empty.hidden = true;
      empty.style.display = "none";
    }

    if (card) {
      card.hidden = false;
      card.style.display = "grid"; // matches your CSS layout
    }

    if (cover) {
      cover.src = book.cover;
      cover.alt = `Cover of ${book.title}`;
    }

    setText(title, book.title);
    setText(meta, `${book.author} • ${book.genre} • ${book.pages} pages`);
    setText(synopsis, book.synopsis);

    setText(msg, "Recommendation generated ✔");
  }

  function pickFrom(filters) {
    const g = (filters.genre || "all").toLowerCase();
    const len = filters.length || "all";
    const mood = filters.mood || "any";

    const pool = BOOKS.filter(b => {
      const genreOk = g === "all" || (b.genre || "").toLowerCase() === g;
      const lenOk = len === "all" || lengthBucket(Number(b.pages || 0)) === len;
      const moodOk = moodMatches(b, mood);
      return genreOk && lenOk && moodOk;
    });

    if (pool.length === 0) {
      setText(msg, "No matches found. Try different filters.");
      clearPick("No matches found for these filters.");
      return;
    }

    showPick(pool[Math.floor(Math.random() * pool.length)]);
  }

  function loadList() {
    return loadJSON(LIST_KEY, []);
  }

  function saveList(arr) {
    saveJSON(LIST_KEY, arr);
  }

  function renderList() {
    const arr = loadList();
    if (!listEl || !listEmpty) return;

    listEl.innerHTML = "";

    if (arr.length === 0) {
      listEmpty.hidden = false;
      return;
    }
    listEmpty.hidden = true;

    arr.forEach(item => {
      const li = document.createElement("li");
      li.innerHTML = `<strong>${item.title}</strong> — <span>${item.author}</span> (${item.genre})`;

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.textContent = "Remove";
      removeBtn.style.marginLeft = "10px";

      removeBtn.addEventListener("click", () => {
        saveList(loadList().filter(x => x.id !== item.id));
        renderList();
      });

      li.appendChild(removeBtn);
      listEl.appendChild(li);
    });
  }

  // Buttons
  pickBtn?.addEventListener("click", () => {
    pickFrom({
      genre: genreSel?.value || "all",
      length: lengthSel?.value || "all",
      mood: moodSel?.value || "any",
    });
  });

  surpriseBtn?.addEventListener("click", () => {
    const genres = ["all", ...uniqueGenres()];
    if (genreSel) genreSel.value = genres[Math.floor(Math.random() * genres.length)];
    if (lengthSel) lengthSel.value = ["all", "short", "medium", "long"][Math.floor(Math.random() * 4)];
    if (moodSel) moodSel.value = ["any", "cozy", "serious", "adventurous"][Math.floor(Math.random() * 4)];

    pickFrom({
      genre: genreSel?.value || "all",
      length: lengthSel?.value || "all",
      mood: moodSel?.value || "any",
    });
  });

  clearRecoBtn?.addEventListener("click", () => {
    if (genreSel) genreSel.value = "all";
    if (lengthSel) lengthSel.value = "all";
    if (moodSel) moodSel.value = "any";
    setText(msg, "");
    clearPick();
  });

  // Clear old recommendation when user changes filters
  [genreSel, lengthSel, moodSel].forEach(sel => {
    sel?.addEventListener("change", () => {
      setText(msg, "");
      clearPick();
    });
  });

  // Reading list
  saveListBtn?.addEventListener("click", () => {
    if (!currentPick) {
      setText(msg, "Pick a book first.");
      return;
    }

    const arr = loadList();
    if (!arr.some(x => x.id === currentPick.id)) {
      arr.push({
        id: currentPick.id,
        title: currentPick.title,
        author: currentPick.author,
        genre: currentPick.genre
      });
      saveList(arr);
      renderList();
      setText(msg, "Saved to reading list ✔");
    } else {
      setText(msg, "Already in reading list ✔");
    }
  });

  openExplorerBtn?.addEventListener("click", () => {
    window.location.href = "explorer.html";
  });

  clearListBtn?.addEventListener("click", () => {
    saveList([]);
    renderList();
    setText(msg, "Reading list cleared.");
  });

  // Init
  if (typeof BOOKS === "undefined") {
    setText(msg, "ERROR: data.js not loaded (BOOKS missing). Check script order.");
    return;
  }

  renderGenreOptions();
  renderList();
  clearPick();
});
