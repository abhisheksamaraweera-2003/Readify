"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // ====== Quote Slider Data ======
  const QUOTES = [
    { text: "A reader lives a thousand lives before he dies.", author: "George R. R. Martin" },
    { text: "So many books, so little time.", author: "Frank Zappa" },
    { text: "Until I feared I would lose it, I never loved to read. One does not love breathing.", author: "Harper Lee" },
    { text: "Books are a uniquely portable magic.", author: "Stephen King" },
    { text: "There is no friend as loyal as a book.", author: "Ernest Hemingway" }
  ];

  let quoteIndex = 0;
  const quoteTextEl = document.getElementById("quoteText");
  const quoteMetaEl = document.getElementById("quoteMeta");
  const prevBtn = document.getElementById("prevQuote");
  const nextBtn = document.getElementById("nextQuote");

  function renderQuote(i) {
    if (!quoteTextEl || !quoteMetaEl) return;

    // small fade animation
    quoteTextEl.classList.add("fade");
    setTimeout(() => {
      quoteTextEl.textContent = `“${QUOTES[i].text}”`;
      quoteMetaEl.textContent = `— ${QUOTES[i].author}`;
      quoteTextEl.classList.remove("fade");
    }, 180);
  }

  function nextQuote() {
    quoteIndex = (quoteIndex + 1) % QUOTES.length;
    renderQuote(quoteIndex);
  }

  function prevQuote() {
    quoteIndex = (quoteIndex - 1 + QUOTES.length) % QUOTES.length;
    renderQuote(quoteIndex);
  }

  if (prevBtn) prevBtn.addEventListener("click", prevQuote);
  if (nextBtn) nextBtn.addEventListener("click", nextQuote);

  // auto rotate every 5 seconds
  renderQuote(quoteIndex);
  setInterval(nextQuote, 5000);

  // ====== Author of the Day ======
  const AUTHORS = [
    { name: "Jane Austen", desc: "Classic novelist known for wit, romance, and social commentary." },
    { name: "George Orwell", desc: "Known for powerful themes about freedom, truth, and society." },
    { name: "Agatha Christie", desc: "Legendary mystery writer with iconic detectives and twists." },
    { name: "J.R.R. Tolkien", desc: "Built one of the most influential fantasy worlds in literature." },
    { name: "Maya Angelou", desc: "Celebrated poet and memoirist with inspiring, human writing." },
    { name: "Arthur C. Clarke", desc: "Science fiction pioneer with visionary ideas and storytelling." }
  ];

  const authorNameEl = document.getElementById("authorName");
  const authorDescEl = document.getElementById("authorDesc");
  const authorDateEl = document.getElementById("authorDate");

  function getDayKey(date) {
    // YYYY-MM-DD in local time (stable per day)
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  const today = new Date();
  const dayKey = getDayKey(today);

  // turn the dayKey into a stable number
  const seed = dayKey.split("-").join(""); // "20260207"
  const idx = Number(seed) % AUTHORS.length;

  if (authorNameEl) authorNameEl.textContent = AUTHORS[idx].name;
  if (authorDescEl) authorDescEl.textContent = AUTHORS[idx].desc;
  if (authorDateEl) authorDateEl.textContent = dayKey;
});
