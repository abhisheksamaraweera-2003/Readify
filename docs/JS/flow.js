"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // =========================
  // TIMER
  // =========================
  const minutesInput = document.getElementById("minutesInput");
  const startBtn = document.getElementById("startBtn");
  const pauseBtn = document.getElementById("pauseBtn");
  const resetTimerBtn = document.getElementById("resetTimerBtn");

  const timerTime = document.getElementById("timerTime");
  const timerSub = document.getElementById("timerSub");
  const timerMsg = document.getElementById("timerMsg");

  const sessionList = document.getElementById("sessionList");
  const clearSessionsBtn = document.getElementById("clearSessionsBtn");

  const SESSIONS_KEY = "readify_flow_sessions";

  let totalSeconds = 25 * 60;
  let remainingSeconds = totalSeconds;
  let running = false;
  let intervalId = null;

  function setText(el, t) { if (el) el.textContent = t; }

  function pad2(n) { return String(n).padStart(2, "0"); }

  function formatMMSS(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${pad2(m)}:${pad2(s)}`;
  }

  function renderTimer() {
    setText(timerTime, formatMMSS(remainingSeconds));
  }

  function setFromMinutesInput() {
    const m = Number(minutesInput?.value || 25);
    const safeM = Number.isFinite(m) ? Math.max(1, Math.min(180, Math.floor(m))) : 25;
    totalSeconds = safeM * 60;
    remainingSeconds = totalSeconds;
    renderTimer();
    setText(timerSub, "Ready");
  }

  function stopInterval() {
    if (intervalId) clearInterval(intervalId);
    intervalId = null;
    running = false;
  }

  function saveSession(minutesPlanned) {
    const sessions = loadJSON(SESSIONS_KEY, []);
    sessions.unshift({
      minutes: minutesPlanned,
      date: new Date().toLocaleString()
    });
    saveJSON(SESSIONS_KEY, sessions);
  }

  function renderSessions() {
    const sessions = loadJSON(SESSIONS_KEY, []);
    if (!sessionList) return;

    sessionList.innerHTML = "";
    if (sessions.length === 0) {
      const li = document.createElement("li");
      li.textContent = "No sessions yet.";
      sessionList.appendChild(li);
      return;
    }

    sessions.slice(0, 10).forEach(s => {
      const li = document.createElement("li");
      li.textContent = `${s.minutes} min • ${s.date}`;
      sessionList.appendChild(li);
    });
  }

  startBtn?.addEventListener("click", () => {
    if (running) return;

    // If user changed minutes while not running, apply it
    if (!intervalId && remainingSeconds === totalSeconds) setFromMinutesInput();

    running = true;
    setText(timerSub, "Running");
    setText(timerMsg, "");

    intervalId = setInterval(() => {
      remainingSeconds -= 1;
      renderTimer();

      if (remainingSeconds <= 0) {
        stopInterval();
        remainingSeconds = 0;
        renderTimer();
        setText(timerSub, "Done ✔");
        setText(timerMsg, "Session complete! Saved to history ✔");

        const m = Math.floor(totalSeconds / 60);
        saveSession(m);
        renderSessions();
      }
    }, 1000);
  });

  pauseBtn?.addEventListener("click", () => {
    if (!running) return;
    stopInterval();
    setText(timerSub, "Paused");
    setText(timerMsg, "Paused.");
  });

  resetTimerBtn?.addEventListener("click", () => {
    stopInterval();
    setFromMinutesInput();
    setText(timerMsg, "Reset.");
  });

  minutesInput?.addEventListener("input", () => {
    if (running) return; // don’t change while running
    setFromMinutesInput();
  });

  clearSessionsBtn?.addEventListener("click", () => {
    saveJSON(SESSIONS_KEY, []);
    renderSessions();
    setText(timerMsg, "History cleared.");
  });

  // init timer
  setFromMinutesInput();
  renderSessions();

  // =========================
  // COZY SOUNDS
  // =========================
  const soundBtns = document.querySelectorAll(".sound-btn");
  const stopAllBtn = document.getElementById("stopAllBtn");
  const volumeRange = document.getElementById("volumeRange");
  const soundMsg = document.getElementById("soundMsg");

  const audioMap = {
    rain: document.getElementById("audioRain"),
    fire: document.getElementById("audioFire"),
    cafe: document.getElementById("audioCafe")
  };

  const VOLUME_KEY = "readify_flow_volume";

  function setVolume(v) {
    Object.values(audioMap).forEach(a => { if (a) a.volume = v; });
  }

  function stopAllSounds() {
    Object.values(audioMap).forEach(a => {
      if (!a) return;
      a.pause();
      a.currentTime = 0;
    });
    soundBtns.forEach(b => b.setAttribute("aria-pressed", "false"));
    setText(soundMsg, "Stopped.");
  }

  async function toggleSound(id, btn) {
    const audio = audioMap[id];
    if (!audio) return;

    const isOn = btn.getAttribute("aria-pressed") === "true";

    // stop others first
    Object.entries(audioMap).forEach(([key, a]) => {
      if (!a) return;
      if (key !== id) { a.pause(); a.currentTime = 0; }
    });
    soundBtns.forEach(b => {
      if (b !== btn) b.setAttribute("aria-pressed", "false");
    });

    if (isOn) {
      audio.pause();
      audio.currentTime = 0;
      btn.setAttribute("aria-pressed", "false");
      setText(soundMsg, "Sound stopped.");
      return;
    }

    try {
      await audio.play();
      btn.setAttribute("aria-pressed", "true");
      setText(soundMsg, `Playing: ${id}`);
    } catch {
      btn.setAttribute("aria-pressed", "false");
      setText(soundMsg, "Could not play sound (check file path/name).");
    }
  }

  const savedVol = loadJSON(VOLUME_KEY, 0.6);
  if (volumeRange) volumeRange.value = String(savedVol);
  setVolume(Number(savedVol) || 0.6);

  volumeRange?.addEventListener("input", () => {
    const v = Number(volumeRange.value);
    setVolume(v);
    saveJSON(VOLUME_KEY, v);
  });

  soundBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-sound");
      if (id) toggleSound(id, btn);
    });
  });

  stopAllBtn?.addEventListener("click", stopAllSounds);

  // =========================
  // COMPLETED BOOKS
  // =========================
  const completeSelect = document.getElementById("completeSelect");
  const markCompletedBtn = document.getElementById("markCompletedBtn");
  const clearCompletedBtn = document.getElementById("clearCompletedBtn");
  const completedList = document.getElementById("completedList");
  const completedCount = document.getElementById("completedCount");
  const completedMsg = document.getElementById("completedMsg");

  const COMPLETED_KEY = "readify_completed_books";

  function loadCompleted() { return loadJSON(COMPLETED_KEY, []); }
  function saveCompleted(arr) { saveJSON(COMPLETED_KEY, arr); }

  function renderSelect() {
    if (!completeSelect) return;

    // IMPORTANT FIX: use BOOKS directly, not window.BOOKS
    if (typeof BOOKS === "undefined" || !Array.isArray(BOOKS)) {
      setText(completedMsg, "BOOKS not loaded. Check script order (data.js before flow.js).");
      return;
    }

    BOOKS.forEach(b => {
      const opt = document.createElement("option");
      opt.value = b.id;
      opt.textContent = `${b.title} — ${b.author}`;
      completeSelect.appendChild(opt);
    });
  }

  function renderCompleted() {
    const arr = loadCompleted();
    if (completedCount) completedCount.textContent = String(arr.length);
    if (!completedList) return;

    completedList.innerHTML = "";

    if (arr.length === 0) {
      const li = document.createElement("li");
      li.textContent = "No completed books yet.";
      completedList.appendChild(li);
      return;
    }

    arr.forEach(item => {
      const li = document.createElement("li");
      li.innerHTML = `
        <span>${item.title} <span class="muted small">(${item.date})</span></span>
        <button type="button" data-remove="${item.id}" style="margin-left:10px;">Remove</button>
      `;
      completedList.appendChild(li);
    });

    completedList.querySelectorAll("button[data-remove]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-remove");
        const next = loadCompleted().filter(x => x.id !== id);
        saveCompleted(next);
        setText(completedMsg, "Removed.");
        renderCompleted();
      });
    });
  }

  markCompletedBtn?.addEventListener("click", () => {
    const id = completeSelect?.value || "";
    if (!id) { setText(completedMsg, "Please select a book first."); return; }

    if (typeof BOOKS === "undefined" || !Array.isArray(BOOKS)) {
      setText(completedMsg, "BOOKS not loaded. Check script order.");
      return;
    }

    const book = BOOKS.find(b => b.id === id);
    if (!book) { setText(completedMsg, "Book not found."); return; }

    const arr = loadCompleted();
    if (arr.some(x => x.id === id)) { setText(completedMsg, "Already marked as completed."); return; }

    arr.unshift({ id, title: book.title, date: new Date().toLocaleDateString() });
    saveCompleted(arr);

    setText(completedMsg, "Marked as completed ✔");
    if (completeSelect) completeSelect.value = "";
    renderCompleted();
  });

  clearCompletedBtn?.addEventListener("click", () => {
    saveCompleted([]);
    setText(completedMsg, "Cleared all completed books.");
    renderCompleted();
  });

  // init completed
  renderSelect();
  renderCompleted();
});

