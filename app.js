const STORAGE_KEY = "daydock-state-v1";

const defaultState = {
  activeView: "dashboard",
  notesFilter: "all",
  modal: null,
  settings: {
    alwaysOnTop: true,
    startOnStartup: false,
    showTodaySchedule: true,
    showPinnedNotes: true,
    compactWidget: true,
  },
  notes: [
    {
      id: crypto.randomUUID(),
      title: "Rumus matriks",
      category: "Kuliah",
      content: "Det(A) = ad - bc untuk matriks 2x2. Simpan juga catatan invers saat determinan tidak nol.",
      pinned: true,
      updatedAt: "2 jam lalu",
    },
    {
      id: crypto.randomUUID(),
      title: "Ide project",
      category: "Tugas",
      content: "DayDock: widget note + jadwal, tampil ringkas di desktop dan mobile, dengan reminder lokal.",
      pinned: true,
      updatedAt: "Kemarin",
    },
    {
      id: crypto.randomUUID(),
      title: "Belanja",
      category: "Personal",
      content: "Kopi, susu, telur, roti, dan snack buat kerja malam.",
      pinned: false,
      updatedAt: "3 hari lalu",
    },
  ],
  schedules: [
    { id: crypto.randomUUID(), time: "09:00", title: "Kelas Algoritma", detail: "Ruang Zoom A1 • 2 Jam", category: "Kuliah" },
    { id: crypto.randomUUID(), time: "13:00", title: "Kerjain tugas", detail: "Deadline jam 17:00", category: "Tugas" },
    { id: crypto.randomUUID(), time: "20:00", title: "Review ujian", detail: "Chapter 4 dan latihan soal", category: "Belajar" },
  ],
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved ? { ...defaultState, ...saved, settings: { ...defaultState.settings, ...saved.settings } } : structuredClone(defaultState);
  } catch {
    return structuredClone(defaultState);
  }
}

let state = loadState();

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function icon(name, filled = false) {
  return `<span class="material-symbols-outlined" style="font-variation-settings:'FILL' ${filled ? 1 : 0},'wght' 600,'opsz' 24">${name}</span>`;
}

function filteredNotes() {
  if (state.notesFilter === "all") return state.notes;
  return state.notes.filter((note) => note.category === state.notesFilter);
}

function render() {
  const app = document.querySelector("#app");
  const today = new Date();
  const dateText = today.toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const view = state.activeView;
  const pinnedNotes = state.notes.filter((n) => n.pinned);

  app.innerHTML = `
    <div class="app-shell">
      <header class="topbar">
        <div class="brand">
          <div class="brand-mark">${icon("widgets", true)}</div>
          <div>
            <h1>DayDock</h1>
            <p>Dock harian untuk note, jadwal, dan reminder</p>
          </div>
        </div>
        <div class="toolbar">
          <button class="icon-btn" data-action="open-settings" aria-label="Settings">${icon("settings")}</button>
          <button class="primary-btn" data-action="open-modal" data-modal="note">${icon("add")} Quick Note</button>
        </div>
      </header>

      ${view === "dashboard" ? dashboardView(dateText, pinnedNotes) : ""}
      ${view === "notes" ? notesView() : ""}
      ${view === "schedule" ? scheduleView() : ""}
      ${view === "widget" ? widgetView() : ""}
      ${view === "settings" ? settingsView() : ""}
    </div>

    <nav class="footer-nav" aria-label="Primary">
      ${tabButton("dashboard", "dashboard", "Dashboard")}
      ${tabButton("notes", "description", "Notes")}
      ${tabButton("schedule", "calendar_month", "Jadwal")}
      ${tabButton("widget", "widgets", "Widget")}
    </nav>

    ${state.modal ? modalMarkup() : ""}
  `;

  bindEvents();
}

function tabButton(view, iconName, label) {
  const active = state.activeView === view ? "active" : "";
  return `<button class="tab-btn ${active}" data-action="switch-view" data-view="${view}">${icon(iconName, state.activeView === view)}<span>${label}</span></button>`;
}

function dashboardView(dateText, pinnedNotes) {
  return `
    <main class="page-grid">
      <section class="panel hero">
        <div class="section-head">
          <div>
            <h2 style="font-size: 34px; margin-bottom: 6px;">Good Morning</h2>
            <div class="muted">${dateText}</div>
          </div>
          <span class="badge">${icon("bolt", true)} Focus Mode</span>
        </div>
        <div class="hero-grid">
          <div class="metric"><div class="label">Notes aktif</div><div class="value">${state.notes.length}</div></div>
          <div class="metric"><div class="label">Agenda hari ini</div><div class="value">${state.schedules.length}</div></div>
          <div class="metric"><div class="label">Pinned</div><div class="value">${pinnedNotes.length}</div></div>
        </div>
        <div style="margin-top: 18px;" class="chipbar">
          <button class="pill-btn active" data-action="open-modal" data-modal="note">${icon("edit")} Tambah note</button>
          <button class="pill-btn" data-action="open-modal" data-modal="schedule">${icon("event")} Tambah jadwal</button>
          <button class="pill-btn" data-action="switch-view" data-view="widget">${icon("dock")} Widget mode</button>
        </div>
      </section>

      <aside class="panel">
        <div class="section-head">
          <h3>Today Schedule</h3>
          <small>${state.settings.showTodaySchedule ? "Visible" : "Hidden"}</small>
        </div>
        <div class="list">
          ${state.schedules.map(scheduleRow).join("")}
        </div>
      </aside>

      <section class="panel" style="grid-column: 1 / -1;">
        <div class="section-head">
          <h3>Pinned Notes</h3>
          <small>${pinnedNotes.length} note penting</small>
        </div>
        <div class="notes-grid">
          ${pinnedNotes.map(noteCard).join("") || emptyState("Belum ada note yang dipin")}
        </div>
      </section>
    </main>
  `;
}

function notesView() {
  const categories = ["all", ...new Set(state.notes.map((n) => n.category))];
  return `
    <main class="layout-two">
      <section class="panel">
        <div class="section-head">
          <div>
            <h2>Notes</h2>
            <small>Search, filter, dan pin catatan penting.</small>
          </div>
          <button class="primary-btn" data-action="open-modal" data-modal="note">${icon("add")} Note Baru</button>
        </div>

        <div class="chipbar" style="margin-bottom: 16px;">
          ${categories.map((c) => {
            const active = state.notesFilter === c || (c === "all" && state.notesFilter === "all");
            return `<button class="pill-btn ${active ? "active" : ""}" data-action="set-filter" data-filter="${c}">${c === "all" ? "All" : c}</button>`;
          }).join("")}
        </div>

        <div class="notes-grid">
          ${filteredNotes().map(noteCard).join("") || emptyState("Tidak ada note untuk filter ini")}
        </div>
      </section>

      <aside class="panel">
        <div class="section-head">
          <h3>Widget preview</h3>
          <small>${state.settings.compactWidget ? "Compact" : "Expanded"}</small>
        </div>
        <div class="card" style="padding: 18px; background: linear-gradient(180deg, #5b54ee, #3f3ad8); color: white;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong>DayDock</strong>
            ${icon("widgets", true)}
          </div>
          <div style="margin-top: 18px; font-size: 13px; opacity: .9;">Today</div>
          <div style="margin-top: 8px; display:grid; gap: 8px;">
            ${state.schedules.slice(0, 2).map((s) => `<div style="display:flex; justify-content:space-between; gap:12px;"><span>${s.time}</span><span>${s.title}</span></div>`).join("")}
          </div>
        </div>
      </aside>
    </main>
  `;
}

function scheduleView() {
  const days = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
  const dates = Array.from({ length: 28 }, (_, i) => i + 1);
  return `
    <main class="layout-two">
      <section class="panel">
        <div class="section-head">
          <div>
            <h2>Schedule</h2>
            <small>Kalender ringkas dan daftar agenda harian.</small>
          </div>
          <button class="primary-btn" data-action="open-modal" data-modal="schedule">${icon("add")} Jadwal Baru</button>
        </div>
        <div class="calendar" style="margin-bottom: 12px;">
          ${days.map((d) => `<div class="dow">${d}</div>`).join("")}
          ${dates.map((d) => `<div class="day ${d === 17 ? "today" : ""} ${[8, 12, 17, 21, 24].includes(d) ? "has-dot" : ""}">${d}</div>`).join("")}
        </div>
        <div class="list">
          ${state.schedules.map((schedule) => `
            <div class="row schedule-item">
              <div class="time">${schedule.time}</div>
              <div>
                <h4>${schedule.title}</h4>
                <p>${schedule.detail}</p>
              </div>
              <span class="badge">${schedule.category}</span>
            </div>
          `).join("")}
        </div>
      </section>

      <aside class="panel">
        <div class="section-head">
          <h3>Reminder Settings</h3>
          <small>Local notification preview</small>
        </div>
        <div class="settings-list">
          ${settingRow("10 menit sebelum", true)}
          ${settingRow("30 menit sebelum", false)}
          ${settingRow("1 jam sebelum", false)}
        </div>
      </aside>
    </main>
  `;
}

function widgetView() {
  return `
    <main class="layout-two">
      <section class="panel">
        <div class="section-head">
          <div>
            <h2>Widget mode</h2>
            <small>Mini window untuk desktop atau home screen.</small>
          </div>
          <span class="badge">${icon("memory", true)} Always on top</span>
        </div>
        <div class="card" style="background: linear-gradient(180deg, #4f46e5, #312e81); color: white; padding: 18px; min-height: 360px;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong>DayDock Widget</strong>
            <span style="opacity:.85">${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
          </div>
          <div style="margin-top: 22px; display:grid; gap: 14px;">
            <div style="font-size: 13px; opacity: .8; text-transform: uppercase; letter-spacing: .08em;">Next Schedule</div>
            ${state.schedules[0] ? `<div style="font-size: 24px; font-weight: 800;">${state.schedules[0].time} ${state.schedules[0].title}</div>` : ""}
            <div style="margin-top: 8px; display:grid; gap: 10px;">
              ${(state.settings.showPinnedNotes ? state.notes.filter((n) => n.pinned) : []).slice(0, 2).map((n) => `<div style="padding: 12px 14px; background: rgba(255,255,255,.12); border-radius: 16px;">• ${n.title}</div>`).join("") || `<div style="padding: 12px 14px; background: rgba(255,255,255,.12); border-radius: 16px;">Belum ada pinned note</div>`}
            </div>
          </div>
        </div>
      </section>

      <aside class="panel">
        <div class="section-head">
          <h3>Startup & Display</h3>
          <small>Settings yang relevan untuk desktop widget</small>
        </div>
        <div class="settings-list">
          ${settingRow("Start on laptop startup", state.settings.startOnStartup, "startOnStartup")}
          ${settingRow("Show today schedule", state.settings.showTodaySchedule, "showTodaySchedule")}
          ${settingRow("Show pinned notes", state.settings.showPinnedNotes, "showPinnedNotes")}
          ${settingRow("Compact widget", state.settings.compactWidget, "compactWidget")}
        </div>
        <div style="margin-top: 16px; display:flex; gap: 10px; flex-wrap: wrap;">
          <button class="primary-btn" data-action="open-settings">${icon("settings")} Open settings</button>
          <button class="ghost-btn" data-action="switch-view" data-view="dashboard">${icon("open_in_new")} Full app</button>
        </div>
      </aside>
    </main>
  `;
}

function settingsView() {
  return `
    <main class="panel">
      <div class="section-head">
        <div>
          <h2>Settings</h2>
          <small>Kontrol tampilan widget, startup, dan mode ringkas.</small>
        </div>
        <button class="ghost-btn" data-action="switch-view" data-view="dashboard">${icon("close")} Back</button>
      </div>
      <div class="settings-list">
        ${settingRow("Always on top", state.settings.alwaysOnTop, "alwaysOnTop")}
        ${settingRow("Start on laptop startup", state.settings.startOnStartup, "startOnStartup")}
        ${settingRow("Show today schedule", state.settings.showTodaySchedule, "showTodaySchedule")}
        ${settingRow("Show pinned notes", state.settings.showPinnedNotes, "showPinnedNotes")}
      </div>
    </main>
  `;
}

function modalMarkup() {
  const isNote = state.modal === "note";
  return `
    <div class="modal-backdrop" data-action="close-modal">
      <div class="modal" role="dialog" aria-modal="true" onclick="event.stopPropagation()">
        <div class="modal-header">
          <div class="section-head" style="margin:0;">
            <div>
              <h2>${isNote ? "New Note" : "New Schedule"}</h2>
              <small>${isNote ? "Capture your thoughts instantly" : "Tambah agenda dan reminder"}</small>
            </div>
            <button class="icon-btn" data-action="close-modal" aria-label="Close">${icon("close")}</button>
          </div>
        </div>
        <form class="modal-body" data-action="submit-form">
          ${isNote ? noteFormFields() : scheduleFormFields()}
          <div class="modal-footer" style="padding:0; display:flex; gap:12px;">
            <button type="button" class="ghost-btn" style="flex:1" data-action="close-modal">Cancel</button>
            <button type="submit" class="primary-btn" style="flex:1">${icon("done")} Save</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

function noteFormFields() {
  return `
    <div class="form-grid">
      <div class="field" style="grid-column: 1 / -1;">
        <label>Title</label>
        <input name="title" placeholder="What's on your mind?" required />
      </div>
      <div class="field">
        <label>Category</label>
        <select name="category">
          <option>Kuliah</option>
          <option>Tugas</option>
          <option>Personal</option>
          <option>Belajar</option>
        </select>
      </div>
      <div class="field">
        <label>Pin note</label>
        <select name="pinned">
          <option value="true">Yes</option>
          <option value="false">No</option>
        </select>
      </div>
      <div class="field" style="grid-column: 1 / -1;">
        <label>Content</label>
        <textarea name="content" placeholder="Start typing your details here..." required></textarea>
      </div>
    </div>
  `;
}

function scheduleFormFields() {
  return `
    <div class="form-grid">
      <div class="field" style="grid-column: 1 / -1;">
        <label>Event name</label>
        <input name="title" placeholder="e.g. Project Sync" required />
      </div>
      <div class="field">
        <label>Date</label>
        <input name="date" type="date" required />
      </div>
      <div class="field">
        <label>Reminder</label>
        <select name="reminder">
          <option>10 minutes before</option>
          <option>30 minutes before</option>
          <option>1 hour before</option>
        </select>
      </div>
      <div class="field">
        <label>Start time</label>
        <input name="startTime" type="time" required />
      </div>
      <div class="field">
        <label>End time</label>
        <input name="endTime" type="time" required />
      </div>
      <div class="field">
        <label>Category</label>
        <select name="category">
          <option>Kuliah</option>
          <option>Tugas</option>
          <option>Personal</option>
          <option>Belajar</option>
        </select>
      </div>
      <div class="field" style="grid-column: 1 / -1;">
        <label>Description</label>
        <textarea name="content" placeholder="Catatan singkat untuk jadwal ini"></textarea>
      </div>
    </div>
  `;
}

function settingRow(label, enabled, key) {
  return `
    <div class="setting">
      <div>
        <strong>${label}</strong>
        <div class="muted" style="font-size: 13px; margin-top: 4px;">${enabled ? "Enabled" : "Disabled"}</div>
      </div>
      <button type="button" class="switch ${enabled ? "on" : ""}" data-action="toggle-setting" data-key="${key || label}" aria-label="${label}"></button>
    </div>
  `;
}

function noteCard(note) {
  return `
    <article class="card note-card">
      <div style="display:flex; justify-content:space-between; gap: 10px;">
        <span class="badge">${note.category}</span>
        <button class="icon-btn" data-action="toggle-pin" data-id="${note.id}" aria-label="Pin note">${icon("push_pin", note.pinned)}</button>
      </div>
      <div>
        <h4 style="font-size: 20px; margin-bottom: 8px;">${note.title}</h4>
        <p>${note.content}</p>
      </div>
      <small class="muted">Updated ${note.updatedAt}</small>
    </article>
  `;
}

function scheduleRow(schedule) {
  return `
    <div class="row schedule-item">
      <div class="time">${schedule.time}</div>
      <div>
        <h4>${schedule.title}</h4>
        <p>${schedule.detail}</p>
      </div>
      <span class="badge">${schedule.category}</span>
    </div>
  `;
}

function emptyState(text) {
  return `<div class="card" style="grid-column: 1 / -1; padding: 18px; color: var(--muted);">${text}</div>`;
}

function bindEvents() {
  document.querySelectorAll("[data-action]").forEach((el) => {
    el.addEventListener("click", handleAction);
  });
  const form = document.querySelector("[data-action='submit-form']");
  if (form) form.addEventListener("submit", handleSubmit);
}

function handleAction(event) {
  const el = event.currentTarget;
  const action = el.dataset.action;
  if (action === "switch-view") {
    state.activeView = el.dataset.view;
  }
  if (action === "open-modal") state.modal = el.dataset.modal;
  if (action === "close-modal") state.modal = null;
  if (action === "set-filter") state.notesFilter = el.dataset.filter;
  if (action === "toggle-pin") {
    const note = state.notes.find((n) => n.id === el.dataset.id);
    if (note) note.pinned = !note.pinned;
  }
  if (action === "toggle-setting") {
    const key = el.dataset.key;
    if (key in state.settings) state.settings[key] = !state.settings[key];
    else {
      const mapped = {
        "Always on top": "alwaysOnTop",
        "Start on laptop startup": "startOnStartup",
        "Show today schedule": "showTodaySchedule",
        "Show pinned notes": "showPinnedNotes",
      };
      const target = mapped[key];
      if (target) state.settings[target] = !state.settings[target];
    }
  }
  if (action === "open-settings") state.activeView = "settings";
  saveState();
  render();
}

function handleSubmit(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  if (state.modal === "note") {
    state.notes.unshift({
      id: crypto.randomUUID(),
      title: formData.get("title"),
      category: formData.get("category"),
      content: formData.get("content"),
      pinned: formData.get("pinned") === "true",
      updatedAt: "baru saja",
    });
  } else {
    const startTime = formData.get("startTime");
    const endTime = formData.get("endTime");
    state.schedules.unshift({
      id: crypto.randomUUID(),
      time: startTime,
      title: formData.get("title"),
      detail: `${startTime} - ${endTime}${formData.get("content") ? ` • ${formData.get("content")}` : ""}`,
      category: formData.get("category"),
    });
  }
  state.modal = null;
  saveState();
  render();
}

render();
