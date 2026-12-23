/*
 * Cricket Aadudham — UI & Interaction Controller (Supabase Live Edition)
 * Updated 2026-12-23: Free Players tab & Create Team with Free Players flow.
 * Clean iOS-inspired white / green / black mobile-first web app.
 */

(function () {
  const appEl = document.getElementById("app");
  const sheetOverlay = document.getElementById("sheet-overlay");
  const sheetBody = document.getElementById("sheet-body");
  const toastEl = document.getElementById("toast");

  const ICONS = {
    bat: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="m13 19 6-6"/><path d="m16 16 4 4"/><path d="m19 21 2-2"/><circle cx="19" cy="5" r="2.2" fill="#22C55E" stroke="#22C55E"/></svg>`,
    team: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    user: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    shield: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    spark: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>`,
    chevronRight: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
    chevronLeft: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,
    pin: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    info: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
    alert: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
    plus: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    phone: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    copy: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    close: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    eye: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
    eyeOff: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`,
    home: `<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1V9.5z"/></svg>`,
    swords: `<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" y1="19" x2="19" y2="13"/><line x1="16" y1="16" x2="20" y2="20"/><line x1="19" y1="21" x2="21" y2="19"/><polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"/><line x1="5" y1="14" x2="9" y2="18"/><line x1="7" y1="17" x2="4" y2="20"/><line x1="3" y1="19" x2="5" y2="21"/></svg>`,
    trophy: `<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
    bell: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
    bug: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="14" x="8" y="6" rx="4"/><path d="m19 7-3 2"/><path d="m5 7 3 2"/><path d="m19 19-3-2"/><path d="m5 19 3-2"/><path d="M20 13h-4"/><path d="M4 13h4"/><path d="m10 4 1 2"/><path d="m14 4-1 2"/></svg>`,
    edit: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
    logout: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
    lock: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    calendar: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    clock: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    whatsapp: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
    power: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/></svg>`,
    refresh: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
    book: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`
  };

  const state = {
    authView: "entry",
    tab: "home",
    formError: "",
    showPassword: false,
    busy: false,
    refreshing: false,

    regTeamDraft: {
      teamName: "",
      location: "MVP Colony",
      customLocation: "",
      captainName: "",
      captainAge: "",
      captainPhone: "",
      captainPassword: "",
      confirmPassword: "",
      acceptedTerms: false,
      players: [
        { name: "", age: "" },
        { name: "", age: "" },
        { name: "", age: "" },
        { name: "", age: "" }
      ]
    },

    homeSort: "newest",
    homeLocation: "All",
    homeSearch: "",

    freeSort: "newest",
    freeLocation: "All",
    freeSearch: "",
    createFromFreeDraft: null,

    fixOpponentId: "",
    fixDate: Store.getFutureDate(1),
    fixTime: "06:30 AM",
    fixOvers: "10 Overs",
    fixGround: "",

    matchFilter: "All",
    matchTown: "All",

    editTeamDraft: null
  };

  let toastTimer = null;

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg, type = "default") {
    toastEl.textContent = msg;
    toastEl.className = `toast ${type}`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.add("hidden");
    }, 2800);
  }

  function openSheet(html) {
    sheetBody.innerHTML = html;
    sheetOverlay.classList.remove("hidden");
    sheetOverlay.setAttribute("aria-hidden", "false");
    sheetBody.scrollTop = 0;
    document.body.style.overflow = "hidden";
  }

  function closeSheet() {
    sheetOverlay.classList.add("hidden");
    sheetOverlay.setAttribute("aria-hidden", "true");
    sheetBody.innerHTML = "";
    state.editTeamDraft = null;
    document.body.style.overflow = "";
  }

  sheetOverlay.addEventListener("click", (e) => {
    if (e.target.closest("[data-close-sheet]")) {
      closeSheet();
    }
  });

  function setButtonBusy(btn, busy, busyLabel = "Please wait...") {
    if (!btn) return;
    if (busy) {
      btn.dataset.origHtml = btn.innerHTML;
      btn.disabled = true;
      btn.textContent = busyLabel;
    } else {
      btn.disabled = false;
      if (btn.dataset.origHtml) btn.innerHTML = btn.dataset.origHtml;
    }
  }

  async function manualRefresh() {
    if (state.refreshing) return;
    state.refreshing = true;
    render();
    const res = await Store.sync();
    state.refreshing = false;
    if (res.ok) showToast("Synced with Supabase", "success");
    else if (res.error) showToast(res.error, "error");
    render();
  }

  function timeAgo(ts) {
    const diff = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (diff < 60) return "Just now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  }

  function formatDate(iso) {
    if (!iso) return "";
    const parts = iso.split("-");
    if (parts.length !== 3) return iso;
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return `${Number(parts[2])} ${months[Number(parts[1]) - 1] || parts[1]}`;
  }

  function copyText(text, label = "Copied!") {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(label, "success")).catch(() => fallbackCopy(text, label));
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(label, "success");
    } catch (_) {
      showToast(text);
    }
    ta.remove();
  }

  function townOptionsHtml(selected) {
    return Store.VIZAG_TOWNS.map(
      (town) => `<option value="${esc(town)}" ${town === selected ? "selected" : ""}>${esc(town)}</option>`
    ).join("");
  }

  /* =========================================================
     RENDER DISPATCHER
     ========================================================= */
  function render() {
    if (!Store.isInitialized() && Store.hasToken()) {
      appEl.innerHTML = `
        <div class="boot-loader">
          <div class="spinner"></div>
          <div>Connecting to Cricket Aadudham...</div>
        </div>
      `;
      return;
    }
    const user = Store.getCurrentUserDetails();
    if (!user) {
      renderAuthFlow();
      return;
    }
    renderMainApp(user);
  }

  /* =========================================================
     AUTH FLOWS
     ========================================================= */
  function renderAuthFlow() {
    switch (state.authView) {
      case "register_team":
        return renderRegisterTeam();
      case "login_player":
        return renderLoginPlayer();
      case "login_captain":
        return renderLoginCaptain();
      case "login_free":
        return renderLoginFree();
      case "register_free":
        return renderRegisterFree();
      default:
        return renderEntry();
    }
  }

  function renderEntry() {
    appEl.innerHTML = `
      <div class="screen screen-white">
        <div class="entry-screen">
          <div class="brand-hero">
            <div class="brand-mark">${ICONS.bat}</div>
            <h1 class="brand-name">Cricket <span>Aadudham</span></h1>
            <div class="brand-location">${ICONS.pin} Visakhapatnam</div>
            <p class="brand-tagline">
              Find active cricket teams near you, challenge captains, and fix matches across Vizag.
            </p>
          </div>

          <div class="entry-options">
            <button class="option-card primary" data-go-auth="register_team">
              <div class="option-icon">${ICONS.team}</div>
              <div class="option-text">
                <span class="option-title">Register as a Team</span>
                <span class="option-desc">Captain registers squad & sets active status</span>
              </div>
              <span class="option-chevron">${ICONS.chevronRight}</span>
            </button>

            <button class="option-card dark" data-go-auth="login_captain">
              <div class="option-icon">${ICONS.shield}</div>
              <div class="option-text">
                <span class="option-title">Login as Captain</span>
                <span class="option-desc">Manage team, fix matches & view requests</span>
              </div>
              <span class="option-chevron">${ICONS.chevronRight}</span>
            </button>

            <button class="option-card" data-go-auth="login_player">
              <div class="option-icon">${ICONS.user}</div>
              <div class="option-text">
                <span class="option-title">Login as Player</span>
                <span class="option-desc">Use your registered name & list number</span>
              </div>
              <span class="option-chevron">${ICONS.chevronRight}</span>
            </button>

            <button class="option-card" data-go-auth="login_free">
              <div class="option-icon">${ICONS.spark}</div>
              <div class="option-text">
                <span class="option-title">Register / Login as Free Player</span>
                <span class="option-desc">Find a team around Vizag & request to join</span>
              </div>
              <span class="option-chevron">${ICONS.chevronRight}</span>
            </button>
          </div>
        </div>
      </div>
    `;

    appEl.querySelectorAll("[data-go-auth]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.formError = "";
        state.authView = btn.getAttribute("data-go-auth");
        render();
      });
    });
  }

  function authNavBar(title) {
    return `
      <header class="nav-bar">
        <button class="nav-back" data-back-entry>${ICONS.chevronLeft}<span>Back</span></button>
        <div class="nav-title">${esc(title)}</div>
        <div class="nav-spacer"></div>
      </header>
    `;
  }

  function bindBackEntry() {
    const back = appEl.querySelector("[data-back-entry]");
    if (back) {
      back.addEventListener("click", () => {
        state.formError = "";
        state.authView = "entry";
        render();
      });
    }
  }

  function errorBanner() {
    if (!state.formError) return "";
    return `<div class="form-error">${ICONS.alert}<span>${esc(state.formError)}</span></div>`;
  }

  function renderRegisterTeam() {
    const d = state.regTeamDraft;
    const isOther = d.location === "Other (Visakhapatnam)";

    appEl.innerHTML = `
      ${authNavBar("Register Team")}
      <div class="screen">
        <form id="register-team-form" class="form-page">
          <div class="disclaimer-box">
            ${ICONS.info}
            <div>
              <strong>Login Disclaimer:</strong> When logging in later, every user's username is their
              <strong>exact name typed below</strong>. The Captain uses the captain's password.
              Players use their <strong>list number as password</strong> (Player 2 → <strong>2</strong>,
              Player 3 → <strong>3</strong>, etc.).
            </div>
          </div>

          ${errorBanner()}

          <div class="section-label">Team Details</div>
          <div class="group-card">
            <div class="field-row">
              <label class="field-label" for="rt-team-name">Team Name</label>
              <input class="field-input" id="rt-team-name" type="text" placeholder="e.g. Vizag Thunder XI" value="${esc(d.teamName)}" required />
            </div>
            <div class="field-row">
              <label class="field-label" for="rt-location">Location / Town</label>
              <select class="field-select" id="rt-location">${townOptionsHtml(d.location)}</select>
            </div>
            ${isOther ? `
              <div class="field-row">
                <label class="field-label" for="rt-custom-loc">Enter Town / Area Name</label>
                <input class="field-input" id="rt-custom-loc" type="text" placeholder="e.g. Kommadi" value="${esc(d.customLocation)}" required />
              </div>
            ` : ""}
          </div>

          <div class="section-label">Captain (Player #1 · Edit Access)</div>
          <div class="group-card">
            <div class="field-grid-2">
              <div class="field-row">
                <label class="field-label" for="rt-cap-name">Captain Name</label>
                <input class="field-input" id="rt-cap-name" type="text" placeholder="Unique name" value="${esc(d.captainName)}" required />
              </div>
              <div class="field-row">
                <label class="field-label" for="rt-cap-age">Age</label>
                <input class="field-input" id="rt-cap-age" type="number" min="10" max="80" placeholder="24" value="${esc(d.captainAge)}" required />
              </div>
            </div>
            <div class="field-row">
              <label class="field-label" for="rt-cap-phone">Phone Number</label>
              <input class="field-input" id="rt-cap-phone" type="tel" maxlength="10" inputmode="numeric" placeholder="10-digit mobile number" value="${esc(d.captainPhone)}" required />
            </div>
            <div class="field-row">
              <label class="field-label" for="rt-cap-pw">Captain Password</label>
              <input class="field-input" id="rt-cap-pw" type="password" placeholder="Create password (min 3 chars)" value="${esc(d.captainPassword)}" required />
            </div>
            <div class="field-row">
              <label class="field-label" for="rt-cap-cpw">Confirm Captain Password</label>
              <input class="field-input" id="rt-cap-cpw" type="password" placeholder="Re-enter password" value="${esc(d.confirmPassword)}" required />
            </div>
          </div>

          <div class="section-label">
            <span>Players (${1 + d.players.length} total)</span>
            <span style="text-transform:none;font-weight:500;color:var(--green);">Password = slot #</span>
          </div>
          <div class="group-card">
            <div class="player-edit-row" style="background:var(--bg-subtle);">
              <div class="player-num-badge captain">C</div>
              <div style="font-size:14px;font-weight:600;">${esc(d.captainName || "Captain (You)")}</div>
              <div style="font-size:13px;color:var(--text-tertiary);text-align:right;padding-right:4px;">${d.captainAge ? `Age ${esc(d.captainAge)}` : "Age —"}</div>
              <div></div>
            </div>
            ${d.players
              .map(
                (p, i) => `
              <div class="player-edit-row">
                <div class="player-num-badge">${i + 2}</div>
                <input class="player-mini-input" type="text" placeholder="Player ${i + 2} name" data-p-name="${i}" value="${esc(p.name)}" />
                <input class="player-mini-input" type="number" min="10" max="80" placeholder="Age" data-p-age="${i}" value="${esc(p.age)}" />
                <button type="button" class="remove-player-btn" data-remove-player="${i}" title="Remove player">−</button>
              </div>
            `
              )
              .join("")}
            <button type="button" class="add-player-btn" id="add-player-btn">
              ${ICONS.plus}<span>Add Player</span>
            </button>
          </div>

          ${termsConsentHtml("rt-terms-check", d.acceptedTerms)}
          <button type="submit" class="btn btn-primary" id="rt-submit-btn" ${d.acceptedTerms ? "" : "disabled"}>Register Team & Continue</button>
        </form>
      </div>
    `;

    bindBackEntry();
    bindTermsConsent("rt-terms-check", "rt-submit-btn", (checked) => {
      d.acceptedTerms = checked;
    });

    const syncDraft = () => {
      d.teamName = appEl.querySelector("#rt-team-name").value;
      d.location = appEl.querySelector("#rt-location").value;
      const customEl = appEl.querySelector("#rt-custom-loc");
      if (customEl) d.customLocation = customEl.value;
      d.captainName = appEl.querySelector("#rt-cap-name").value;
      d.captainAge = appEl.querySelector("#rt-cap-age").value;
      d.captainPhone = appEl.querySelector("#rt-cap-phone").value;
      d.captainPassword = appEl.querySelector("#rt-cap-pw").value;
      d.confirmPassword = appEl.querySelector("#rt-cap-cpw").value;
      const tcEl = appEl.querySelector("#rt-terms-check");
      if (tcEl) d.acceptedTerms = tcEl.checked;
      appEl.querySelectorAll("[data-p-name]").forEach((el) => {
        d.players[Number(el.getAttribute("data-p-name"))].name = el.value;
      });
      appEl.querySelectorAll("[data-p-age]").forEach((el) => {
        d.players[Number(el.getAttribute("data-p-age"))].age = el.value;
      });
    };

    appEl.querySelector("#rt-location").addEventListener("change", () => {
      syncDraft();
      renderRegisterTeam();
    });

    appEl.querySelector("#add-player-btn").addEventListener("click", () => {
      syncDraft();
      d.players.push({ name: "", age: "" });
      renderRegisterTeam();
    });

    appEl.querySelectorAll("[data-remove-player]").forEach((btn) => {
      btn.addEventListener("click", () => {
        syncDraft();
        d.players.splice(Number(btn.getAttribute("data-remove-player")), 1);
        renderRegisterTeam();
      });
    });

    appEl.querySelector("#register-team-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      syncDraft();
      if (!d.acceptedTerms) {
        state.formError = "Please accept the Terms and Conditions to register.";
        renderRegisterTeam();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const submitBtn = appEl.querySelector("#rt-submit-btn");
      setButtonBusy(submitBtn, true, "Registering...");
      const finalLocation =
        d.location === "Other (Visakhapatnam)" ? d.customLocation.trim() : d.location;
      const res = await Store.registerTeam({
        teamName: d.teamName,
        location: finalLocation,
        captainName: d.captainName,
        captainAge: d.captainAge,
        captainPhone: d.captainPhone,
        captainPassword: d.captainPassword,
        confirmPassword: d.confirmPassword,
        players: d.players
      });
      if (!res.ok) {
        state.formError = res.error;
        renderRegisterTeam();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      state.formError = "";
      state.tab = "home";
      state.regTeamDraft = {
        teamName: "",
        location: "MVP Colony",
        customLocation: "",
        captainName: "",
        captainAge: "",
        captainPhone: "",
        captainPassword: "",
        confirmPassword: "",
        acceptedTerms: false,
        players: [
          { name: "", age: "" },
          { name: "", age: "" },
          { name: "", age: "" },
          { name: "", age: "" }
        ]
      };
      showToast(`${res.team.name} registered!`, "success");
      render();
    });
  }

  function renderLoginPlayer() {
    appEl.innerHTML = `
      ${authNavBar("Login as Player")}
      <div class="screen">
        <form id="login-player-form" class="form-page">
          <div class="disclaimer-box neutral">
            ${ICONS.info}
            <div>
              Enter your <strong>exact player name</strong> as registered by your captain, and your
              <strong>player number</strong> as password (e.g., <strong>2</strong> for 2nd player,
              <strong>3</strong> for 3rd player). View-only access.
            </div>
          </div>

          ${errorBanner()}

          <div class="group-card">
            <div class="field-row">
              <label class="field-label" for="lp-user">Player Name (Username)</label>
              <input class="field-input" id="lp-user" type="text" placeholder="e.g. Rohan" autocomplete="username" required />
            </div>
            <div class="field-row">
              <label class="field-label" for="lp-pw">Player Number (Password)</label>
              <input class="field-input" id="lp-pw" type="password" inputmode="numeric" placeholder="e.g. 2, 3, 4..." required />
            </div>
          </div>

          <button type="submit" class="btn btn-primary" id="lp-submit-btn">Login as Player</button>
        </form>
      </div>
    `;

    bindBackEntry();

    appEl.querySelector("#login-player-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const submitBtn = appEl.querySelector("#lp-submit-btn");
      setButtonBusy(submitBtn, true, "Signing in...");
      const res = await Store.loginPlayer(
        appEl.querySelector("#lp-user").value,
        appEl.querySelector("#lp-pw").value
      );
      if (!res.ok) {
        state.formError = res.error;
        renderLoginPlayer();
        return;
      }
      state.formError = "";
      state.tab = "home";
      showToast(`Welcome, ${res.player.name}!`, "success");
      render();
    });
  }

  function renderLoginCaptain() {
    appEl.innerHTML = `
      ${authNavBar("Login as Captain")}
      <div class="screen">
        <form id="login-captain-form" class="form-page">
          <div class="disclaimer-box dark">
            ${ICONS.shield}
            <div>
              Captain accounts have full <strong>edit access</strong> to update team details,
              Active status, phone number, and player roster.
            </div>
          </div>

          ${errorBanner()}

          <div class="group-card">
            <div class="field-row">
              <label class="field-label" for="lc-user">Captain Name (Username)</label>
              <input class="field-input" id="lc-user" type="text" placeholder="e.g. Karthik" autocomplete="username" required />
            </div>
            <div class="field-row">
              <label class="field-label" for="lc-pw">Captain Password</label>
              <input class="field-input" id="lc-pw" type="password" placeholder="Enter your password" autocomplete="current-password" required />
            </div>
          </div>

          <button type="submit" class="btn btn-primary" id="lc-submit-btn">Login as Captain</button>

          <div class="auth-footer-links">
            <button type="button" class="text-link" data-forgot-pw>Forgot Password?</button>
          </div>
        </form>
      </div>
    `;

    bindBackEntry();
    appEl.querySelector("[data-forgot-pw]").addEventListener("click", openForgotPasswordSheet);

    appEl.querySelector("#login-captain-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const submitBtn = appEl.querySelector("#lc-submit-btn");
      setButtonBusy(submitBtn, true, "Signing in...");
      const res = await Store.loginCaptain(
        appEl.querySelector("#lc-user").value,
        appEl.querySelector("#lc-pw").value
      );
      if (!res.ok) {
        state.formError = res.error;
        renderLoginCaptain();
        return;
      }
      state.formError = "";
      state.tab = "home";
      showToast(`Welcome back, Captain ${res.team.captainName}!`, "success");
      render();
    });
  }

  function renderLoginFree() {
    appEl.innerHTML = `
      ${authNavBar("Free Player Login")}
      <div class="screen">
        <form id="login-free-form" class="form-page">
          <div class="disclaimer-box neutral">
            ${ICONS.spark}
            <div>
              Browse active teams around Visakhapatnam and send a <strong>join request</strong>
              directly to any team captain.
            </div>
          </div>

          ${errorBanner()}

          <div class="group-card">
            <div class="field-row">
              <label class="field-label" for="lf-user">Username</label>
              <input class="field-input" id="lf-user" type="text" placeholder="Enter your username" autocomplete="username" required />
            </div>
            <div class="field-row">
              <label class="field-label" for="lf-pw">Password</label>
              <input class="field-input" id="lf-pw" type="password" placeholder="Enter your password" autocomplete="current-password" required />
            </div>
          </div>

          <button type="submit" class="btn btn-primary" id="lf-submit-btn">Login</button>

          <div class="auth-footer-links">
            <button type="button" class="text-link" data-forgot-pw>Forgot Password?</button>
            <div class="muted-link-row">
              Not registered yet?
              <button type="button" class="text-link" id="go-reg-free">Register here</button>
            </div>
          </div>
        </form>
      </div>
    `;

    bindBackEntry();
    appEl.querySelector("[data-forgot-pw]").addEventListener("click", openForgotPasswordSheet);
    appEl.querySelector("#go-reg-free").addEventListener("click", () => {
      state.formError = "";
      state.authView = "register_free";
      render();
    });

    appEl.querySelector("#login-free-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const submitBtn = appEl.querySelector("#lf-submit-btn");
      setButtonBusy(submitBtn, true, "Signing in...");
      const res = await Store.loginFreePlayer(
        appEl.querySelector("#lf-user").value,
        appEl.querySelector("#lf-pw").value
      );
      if (!res.ok) {
        state.formError = res.error;
        renderLoginFree();
        return;
      }
      state.formError = "";
      state.tab = "home";
      showToast(`Welcome, ${res.freePlayer.username}!`, "success");
      render();
    });
  }

  function renderRegisterFree() {
    appEl.innerHTML = `
      <header class="nav-bar">
        <button class="nav-back" id="back-to-free-login">${ICONS.chevronLeft}<span>Login</span></button>
        <div class="nav-title">Register Free Player</div>
        <div class="nav-spacer"></div>
      </header>
      <div class="screen">
        <form id="register-free-form" class="form-page">
          ${errorBanner()}

          <div class="group-card">
            <div class="field-row">
              <label class="field-label" for="rf-user">Username (Unique)</label>
              <input class="field-input" id="rf-user" type="text" placeholder="e.g. Suresh#9" required />
            </div>
            <div class="field-grid-2">
              <div class="field-row">
                <label class="field-label" for="rf-age">Age</label>
                <input class="field-input" id="rf-age" type="number" min="10" max="80" placeholder="22" required />
              </div>
              <div class="field-row">
                <label class="field-label" for="rf-phone">Phone Number</label>
                <input class="field-input" id="rf-phone" type="tel" maxlength="10" inputmode="numeric" placeholder="10 digits" required />
              </div>
            </div>
            <div class="field-row">
              <label class="field-label" for="rf-loc">Area / Town</label>
              <select class="field-select" id="rf-loc">${townOptionsHtml("MVP Colony")}</select>
            </div>
            <div class="field-row">
              <label class="field-label" for="rf-pw">Password</label>
              <input class="field-input" id="rf-pw" type="password" placeholder="Create password (min 3 chars)" required />
            </div>
            <div class="field-row">
              <label class="field-label" for="rf-cpw">Confirm Password</label>
              <input class="field-input" id="rf-cpw" type="password" placeholder="Re-enter password" required />
            </div>
          </div>

          ${termsConsentHtml("rf-terms-check", false)}
          <button type="submit" class="btn btn-primary" id="rf-submit-btn" disabled>Register & Start Playing</button>
        </form>
      </div>
    `;

    bindTermsConsent("rf-terms-check", "rf-submit-btn");

    appEl.querySelector("#back-to-free-login").addEventListener("click", () => {
      state.formError = "";
      state.authView = "login_free";
      render();
    });

    appEl.querySelector("#register-free-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const tcEl = appEl.querySelector("#rf-terms-check");
      if (!tcEl || !tcEl.checked) {
        state.formError = "Please accept the Terms and Conditions to register.";
        renderRegisterFree();
        return;
      }
      const submitBtn = appEl.querySelector("#rf-submit-btn");
      setButtonBusy(submitBtn, true, "Registering...");
      const res = await Store.registerFreePlayer({
        username: appEl.querySelector("#rf-user").value,
        age: appEl.querySelector("#rf-age").value,
        phone: appEl.querySelector("#rf-phone").value,
        location: appEl.querySelector("#rf-loc").value,
        password: appEl.querySelector("#rf-pw").value,
        confirmPassword: appEl.querySelector("#rf-cpw").value
      });
      if (!res.ok) {
        state.formError = res.error;
        renderRegisterFree();
        return;
      }
      state.formError = "";
      state.tab = "home";
      showToast("Free player account created!", "success");
      render();
    });
  }

  function termsConsentHtml(checkboxId, checked = false) {
    return `
      <div class="terms-consent-card">
        <label class="terms-check-row" for="${checkboxId}">
          <input type="checkbox" class="terms-checkbox" id="${checkboxId}" ${checked ? "checked" : ""} />
          <span class="terms-check-text">
            I accept the
            <button type="button" class="terms-link" data-open-terms>Terms and Conditions</button>
          </span>
        </label>
        <div class="terms-hint">
          Click on <button type="button" class="terms-link" data-open-terms>Terms and Conditions</button> to visit T&amp;C.
        </div>
      </div>
    `;
  }

  function bindTermsConsent(checkboxId, submitBtnId, onChange) {
    appEl.querySelectorAll("[data-open-terms]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        openTermsSheet();
      });
    });

    const checkbox = appEl.querySelector(`#${checkboxId}`);
    const submitBtn = appEl.querySelector(`#${submitBtnId}`);
    if (checkbox && submitBtn) {
      submitBtn.disabled = !checkbox.checked;
      checkbox.addEventListener("change", () => {
        submitBtn.disabled = !checkbox.checked;
        if (onChange) onChange(checkbox.checked);
      });
    }
  }

  function openTermsSheet() {
    openSheet(`
      <div class="sheet-header">
        <div>
          <h2 class="sheet-title">Terms & Conditions</h2>
          <div style="font-size:13px;color:var(--text-tertiary);margin-top:2px;">Cricket Aadudham · Visakhapatnam</div>
        </div>
        <button type="button" class="sheet-close-btn" data-close-sheet>${ICONS.close}</button>
      </div>

      <div class="disclaimer-box">
        ${ICONS.shield}
        <div>
          <strong>Your data is safe.</strong> We do <strong>not</strong> sell, rent, trade, or use your
          personal data for advertising or anywhere outside Cricket Aadudham.
        </div>
      </div>

      <div class="group-card terms-list">
        <div class="terms-item">
          <div class="terms-item-title">1. Why we collect your information</div>
          <p class="terms-item-body">
            We only collect basic details (team name, player names, ages, area/town, and captain or free-player
            phone number) so cricket players around Visakhapatnam can discover nearby active teams, see average
            team age and squad size, and call captains to organize matches.
          </p>
        </div>
        <div class="terms-item">
          <div class="terms-item-title">2. Zero data selling or misuse</div>
          <p class="terms-item-body">
            Your information is strictly used inside this platform to gather local players and arrange matches.
            We never sell your data to third parties or send marketing spam.
          </p>
        </div>
        <div class="terms-item">
          <div class="terms-item-title">3. What other players can see</div>
          <p class="terms-item-body">
            Your team name, town/area, player names, ages, and the captain's contact number are visible to other
            logged-in users so teams can reach out and fix matches.
          </p>
        </div>
        <div class="terms-item">
          <div class="terms-item-title">4. Security & passwords</div>
          <p class="terms-item-body">
            Captain and free-player passwords are stored encrypted (hashed) in our database. Please still choose
            a simple app-specific password and do not reuse banking or email passwords.
          </p>
        </div>
        <div class="terms-item">
          <div class="terms-item-title">5. Roles & fair play</div>
          <p class="terms-item-body">
            Only team captains can edit team details, toggle Active status, or send and accept match requests.
            Team players have view-only access. Please enter genuine details and treat fellow players with respect.
          </p>
        </div>
        <div class="terms-item">
          <div class="terms-item-title">6. Updating or deleting your data</div>
          <p class="terms-item-body">
            If you forgot your password or want your team/account permanently removed, message us on WhatsApp at
            <strong>${Store.ADMIN_WHATSAPP}</strong> from your registered mobile number.
          </p>
        </div>
      </div>

      <button type="button" class="btn btn-primary" data-close-sheet>Got It</button>
    `);
  }

  function openForgotPasswordSheet() {
    const num = Store.ADMIN_WHATSAPP;
    const waText = encodeURIComponent(
      "Hi! I forgot my password on Cricket Aadudham. I am messaging from my registered phone number to verify my account."
    );
    openSheet(`
      <div class="sheet-header">
        <div>
          <h2 class="sheet-title">Forgot Password</h2>
          <div style="font-size:13px;color:var(--text-tertiary);margin-top:2px;">Quick WhatsApp verification</div>
        </div>
        <button type="button" class="sheet-close-btn" data-close-sheet>${ICONS.close}</button>
      </div>

      <div class="disclaimer-box neutral">
        ${ICONS.info}
        <div>
          Message the WhatsApp number below <strong>from your registered phone number</strong>
          along with your username so we can verify it's you and reset your password.
        </div>
      </div>

      <div class="wa-number-box">
        <div class="wa-number-label">Admin WhatsApp Number</div>
        <div class="wa-number">${num}</div>
        <div style="font-size:12px;color:var(--text-tertiary);">Send from your registered mobile number</div>
      </div>

      <div class="btn-row">
        <a class="btn btn-primary" href="https://wa.me/91${num}?text=${waText}" target="_blank" rel="noopener">
          ${ICONS.whatsapp}<span>WhatsApp</span>
        </a>
        <button type="button" class="btn btn-dark" id="copy-wa-btn">
          ${ICONS.copy}<span>Copy</span>
        </button>
      </div>
    `);

    sheetBody.querySelector("#copy-wa-btn").addEventListener("click", () => {
      copyText(num, "WhatsApp number copied!");
    });
  }

  /* =========================================================
     MAIN LOGGED-IN APP (5 Tabs)
     ========================================================= */
  function renderMainApp(user) {
    const unread = Store.getUnreadCount(user);
    let screenHtml = "";
    if (state.tab === "home") screenHtml = buildHomeHtml(user);
    else if (state.tab === "free") screenHtml = buildFreePlayersHtml(user);
    else if (state.tab === "fix") screenHtml = buildFixMatchHtml(user);
    else if (state.tab === "matches") screenHtml = buildMatchesHtml();
    else screenHtml = buildYouHtml(user, unread);

    appEl.innerHTML = `
      <div class="screen with-tabs" id="main-scroll">
        ${screenHtml}
      </div>

      <nav class="tab-bar" aria-label="Main navigation">
        <button class="tab-btn ${state.tab === "home" ? "active" : ""}" data-tab="home">
          <span class="tab-icon-wrap">${ICONS.home}</span>
          <span>Home</span>
        </button>
        <button class="tab-btn ${state.tab === "free" ? "active" : ""}" data-tab="free">
          <span class="tab-icon-wrap">${ICONS.team}</span>
          <span>Free</span>
        </button>
        <button class="tab-btn ${state.tab === "fix" ? "active" : ""}" data-tab="fix">
          <span class="tab-icon-wrap">${ICONS.swords}</span>
          <span>Fix Match</span>
        </button>
        <button class="tab-btn ${state.tab === "matches" ? "active" : ""}" data-tab="matches">
          <span class="tab-icon-wrap">${ICONS.trophy}</span>
          <span>Matches</span>
        </button>
        <button class="tab-btn ${state.tab === "you" ? "active" : ""}" data-tab="you">
          <span class="tab-icon-wrap">
            ${ICONS.user}
            ${unread > 0 ? `<span class="tab-dot-badge">${unread > 9 ? "9+" : unread}</span>` : ""}
          </span>
          <span>You</span>
        </button>
      </nav>
    `;

    appEl.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tab = btn.getAttribute("data-tab");
        render();
      });
    });

    appEl.querySelectorAll("[data-refresh]").forEach((btn) => {
      btn.addEventListener("click", manualRefresh);
    });

    if (state.tab === "home") bindHomeEvents(user);
    else if (state.tab === "free") bindFreePlayersEvents(user);
    else if (state.tab === "fix") bindFixMatchEvents(user);
    else if (state.tab === "matches") bindMatchesEvents();
    else bindYouEvents(user);
  }

  /* ---------------- TAB: FREE PLAYERS ---------------- */
  function getFilteredFreePlayers(list) {
    let items = list.slice();
    if (state.freeLocation !== "All") {
      items = items.filter((fp) => fp.location === state.freeLocation);
    }
    const q = state.freeSearch.trim().toLowerCase();
    if (q) {
      items = items.filter(
        (fp) =>
          fp.username.toLowerCase().includes(q) ||
          fp.location.toLowerCase().includes(q)
      );
    }
    if (state.freeSort === "age_asc") {
      items.sort((a, b) => Number(a.age) - Number(b.age));
    } else if (state.freeSort === "age_desc") {
      items.sort((a, b) => Number(b.age) - Number(a.age));
    } else if (state.freeSort === "area") {
      items.sort((a, b) => a.location.localeCompare(b.location) || a.username.localeCompare(b.username));
    } else {
      items.sort((a, b) => b.createdAt - a.createdAt);
    }
    return items;
  }

  function buildFreePlayersHtml(user) {
    const allFree = Store.getFreePlayers();
    const filtered = getFilteredFreePlayers(allFree);
    const areas = ["All", ...Array.from(new Set(allFree.map((fp) => fp.location))).sort()];
    const canCreateTeam = user.role === "free" && !user.team;

    return `
      <header class="nav-bar large">
        <div class="nav-bar-top">
          <div>
            <h1 class="large-title">Free Players</h1>
            <div class="nav-subtitle">${ICONS.pin} Available players in Visakhapatnam</div>
          </div>
          ${refreshBtnHtml()}
        </div>
      </header>

      <div class="content-pad">
        ${canCreateTeam ? `
          <div class="create-team-banner">
            <div>
              <div class="create-team-banner-title">Form your own squad!</div>
              <div class="create-team-banner-desc">
                Pick free players below to invite. You'll become Captain (and can still log in as Free Player too).
              </div>
            </div>
            <button type="button" class="btn btn-primary" id="open-create-from-free-btn">
              ${ICONS.plus}<span>Create Team with Free Players</span>
            </button>
          </div>
        ` : user.team ? `
          <div class="disclaimer-box neutral">
            ${ICONS.info}
            <div>
              You're already in <strong>${esc(user.team.name)}</strong>. Unassigned free players can form a new team from this tab.
            </div>
          </div>
        ` : ""}

        <section>
          <div class="section-header">
            <h2 class="section-title">
              Available Players
              <span class="count-pill green">${filtered.length}</span>
            </h2>
          </div>

          <div class="controls-row no-scrollbar">
            <select class="chip-select" id="free-sort-select" aria-label="Sort free players">
              <option value="newest" ${state.freeSort === "newest" ? "selected" : ""}>Sort: Newest</option>
              <option value="age_asc" ${state.freeSort === "age_asc" ? "selected" : ""}>Age: Low → High</option>
              <option value="age_desc" ${state.freeSort === "age_desc" ? "selected" : ""}>Age: High → Low</option>
              <option value="area" ${state.freeSort === "area" ? "selected" : ""}>Sort: Area (A–Z)</option>
            </select>
            <select class="chip-select" id="free-loc-select" aria-label="Filter free players by area">
              ${areas
                .map(
                  (loc) =>
                    `<option value="${esc(loc)}" ${state.freeLocation === loc ? "selected" : ""}>${
                      loc === "All" ? "All Vizag Areas" : esc(loc)
                    }</option>`
                )
                .join("")}
            </select>
          </div>

          <div class="search-box">
            ${ICONS.search}
            <input type="search" id="free-search-input" placeholder="Search free player or area..." value="${esc(state.freeSearch)}" />
          </div>

          ${
            filtered.length
              ? `<div class="group-card">
                  ${filtered
                    .map((fp) => {
                      const isMe = user.role === "free" && user.freePlayerId === fp.id;
                      return `
                        <div class="team-list-row" style="cursor:default;">
                          <div class="team-avatar ${isMe ? "green" : ""}">${esc(Store.getInitials(fp.username))}</div>
                          <div class="team-row-body">
                            <div class="team-row-title">
                              <span>${esc(fp.username)}</span>
                              <span class="status-badge ${isMe ? "dark" : "active"}">${isMe ? "You" : "Free"}</span>
                            </div>
                            <div class="team-row-meta">
                              Age ${esc(fp.age)} · ${esc(fp.location)}
                            </div>
                          </div>
                        </div>
                      `;
                    })
                    .join("")}
                </div>`
              : `<div class="empty-state">
                  <strong>No free players found</strong>
                  <p>${allFree.length ? "Try changing your area filter or search text." : "Everyone is currently in a team, or no free players have signed up yet."}</p>
                </div>`
          }
        </section>
      </div>
    `;
  }

  function bindFreePlayersEvents(user) {
    const createBtn = appEl.querySelector("#open-create-from-free-btn");
    if (createBtn) {
      createBtn.addEventListener("click", () => {
        state.createFromFreeDraft = {
          teamName: "",
          location: Store.VIZAG_TOWNS.includes(user.location) ? user.location : "MVP Colony",
          customLocation: Store.VIZAG_TOWNS.includes(user.location) ? "" : (user.location || ""),
          invitedIds: []
        };
        openCreateFromFreeSheet(user);
      });
    }

    appEl.querySelector("#free-sort-select").addEventListener("change", (e) => {
      state.freeSort = e.target.value;
      render();
    });

    appEl.querySelector("#free-loc-select").addEventListener("change", (e) => {
      state.freeLocation = e.target.value;
      render();
    });

    const searchInput = appEl.querySelector("#free-search-input");
    searchInput.addEventListener("input", (e) => {
      state.freeSearch = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const next = appEl.querySelector("#free-search-input");
      if (next) {
        next.focus();
        next.setSelectionRange(pos, pos);
      }
    });
  }

  function openCreateFromFreeSheet(user) {
    if (!state.createFromFreeDraft) {
      state.createFromFreeDraft = {
        teamName: "",
        location: Store.VIZAG_TOWNS.includes(user.location) ? user.location : "MVP Colony",
        customLocation: "",
        invitedIds: []
      };
    }
    const d = state.createFromFreeDraft;
    const isOther = d.location === "Other (Visakhapatnam)";
    const others = Store.getFreePlayers().filter((fp) => fp.id !== user.freePlayerId);
    const selectedSet = new Set(d.invitedIds);

    openSheet(`
      <div class="sheet-header">
        <div>
          <h2 class="sheet-title">Create Team</h2>
          <div style="font-size:12.5px;color:var(--text-tertiary);">Invite free players to join your new squad</div>
        </div>
        <button type="button" class="sheet-close-btn" data-close-sheet>${ICONS.close}</button>
      </div>

      <div class="disclaimer-box">
        ${ICONS.shield}
        <div>
          You'll become the <strong>Captain</strong> of this team and leave the Free Players list.
          You can still log in as <strong>either Captain or Free Player</strong> with the same username &amp; password.
          Invited players only join if they tap <strong>Accept</strong>.
        </div>
      </div>

      <form id="create-from-free-form" style="display:flex;flex-direction:column;gap:12px;">
        <div id="cff-error"></div>

        <div class="group-card">
          <div class="field-row">
            <label class="field-label" for="cff-team-name">New Team Name</label>
            <input class="field-input" id="cff-team-name" type="text" placeholder="e.g. Vizag Warriors" value="${esc(d.teamName)}" required />
          </div>
          <div class="field-row">
            <label class="field-label" for="cff-loc">Location / Town</label>
            <select class="field-select" id="cff-loc">${townOptionsHtml(d.location)}</select>
          </div>
          ${isOther ? `
            <div class="field-row">
              <label class="field-label" for="cff-custom-loc">Custom Town Name</label>
              <input class="field-input" id="cff-custom-loc" type="text" placeholder="e.g. Kommadi" value="${esc(d.customLocation)}" required />
            </div>
          ` : ""}
        </div>

        <div class="section-label" style="margin-bottom:-6px;">
          <span>Invite Free Players</span>
          <span style="color:var(--green);" id="cff-selected-count">${selectedSet.size} selected</span>
        </div>

        ${
          others.length
            ? `<div class="group-card">
                ${others
                  .map(
                    (fp) => `
                  <label class="invite-check-row" for="inv_${fp.id}">
                    <input type="checkbox" class="terms-checkbox" id="inv_${fp.id}" data-invite-id="${fp.id}" ${selectedSet.has(fp.id) ? "checked" : ""} />
                    <div class="team-row-body">
                      <div class="team-row-title"><span>${esc(fp.username)}</span></div>
                      <div class="team-row-meta">Age ${esc(fp.age)} · ${esc(fp.location)}</div>
                    </div>
                  </label>
                `
                  )
                  .join("")}
              </div>`
            : `<div class="empty-state">
                <strong>No other free players right now</strong>
                <p>You can still create your team now and add or invite players later!</p>
              </div>`
        }

        <button type="submit" class="btn btn-primary" id="cff-submit-btn">
          ${ICONS.plus}<span>Create Team &amp; Send Invites</span>
        </button>
      </form>
    `);

    const syncDraft = () => {
      d.teamName = sheetBody.querySelector("#cff-team-name").value;
      d.location = sheetBody.querySelector("#cff-loc").value;
      const customEl = sheetBody.querySelector("#cff-custom-loc");
      if (customEl) d.customLocation = customEl.value;
      d.invitedIds = Array.from(sheetBody.querySelectorAll("[data-invite-id]:checked")).map((el) =>
        el.getAttribute("data-invite-id")
      );
    };

    sheetBody.querySelector("#cff-loc").addEventListener("change", () => {
      syncDraft();
      openCreateFromFreeSheet(user);
    });

    sheetBody.querySelectorAll("[data-invite-id]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const count = sheetBody.querySelectorAll("[data-invite-id]:checked").length;
        d.invitedIds = Array.from(sheetBody.querySelectorAll("[data-invite-id]:checked")).map((el) =>
          el.getAttribute("data-invite-id")
        );
        const badge = sheetBody.querySelector("#cff-selected-count");
        if (badge) badge.textContent = `${count} selected`;
      });
    });

    sheetBody.querySelector("#create-from-free-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      syncDraft();
      const submitBtn = sheetBody.querySelector("#cff-submit-btn");
      setButtonBusy(submitBtn, true, "Creating team...");
      const finalLocation =
        d.location === "Other (Visakhapatnam)" ? d.customLocation.trim() : d.location;
      const res = await Store.createTeamFromFreePlayers({
        teamName: d.teamName,
        location: finalLocation,
        invitedIds: d.invitedIds
      });
      if (!res.ok) {
        setButtonBusy(submitBtn, false);
        sheetBody.querySelector("#cff-error").innerHTML =
          `<div class="form-error">${ICONS.alert}<span>${esc(res.error)}</span></div>`;
        return;
      }
      state.createFromFreeDraft = null;
      state.tab = "home";
      closeSheet();
      const invMsg = res.invitedCount > 0 ? ` Sent ${res.invitedCount} invite(s)!` : "";
      showToast(`${res.teamName} created!${invMsg}`, "success");
      render();
    });
  }

  function refreshBtnHtml() {
    return `<button type="button" class="refresh-icon-btn ${state.refreshing ? "spinning" : ""}" data-refresh title="Sync latest data">${ICONS.refresh}</button>`;
  }

  /* ---------------- TAB 1: HOME ---------------- */
  function getFilteredActiveTeams(teams) {
    let list = teams.filter((t) => t.isActive);
    if (state.homeLocation !== "All") {
      list = list.filter((t) => t.location === state.homeLocation);
    }
    if (state.homeSort === "age_asc") {
      list.sort((a, b) => Store.getTeamAvgAge(a) - Store.getTeamAvgAge(b));
    } else if (state.homeSort === "age_desc") {
      list.sort((a, b) => Store.getTeamAvgAge(b) - Store.getTeamAvgAge(a));
    } else if (state.homeSort === "players_desc") {
      list.sort((a, b) => Store.getTeamPlayerCount(b) - Store.getTeamPlayerCount(a));
    } else if (state.homeSort === "location") {
      list.sort((a, b) => a.location.localeCompare(b.location));
    } else {
      list.sort((a, b) => b.createdAt - a.createdAt);
    }
    return list;
  }

  function buildHomeHtml(user) {
    const teams = Store.getTeams();
    const activeTeams = getFilteredActiveTeams(teams);
    const locations = ["All", ...Array.from(new Set(teams.map((t) => t.location))).sort()];

    const q = state.homeSearch.trim().toLowerCase();
    const totalFiltered = q
      ? teams.filter(
          (t) =>
            t.name.toLowerCase().includes(q) ||
            t.location.toLowerCase().includes(q) ||
            t.captainName.toLowerCase().includes(q)
        )
      : teams;

    return `
      <header class="nav-bar large">
        <div class="nav-bar-top">
          <div>
            <h1 class="large-title">Home</h1>
            <div class="nav-subtitle">${ICONS.pin} Visakhapatnam · ${esc(user.name)}</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            ${refreshBtnHtml()}
            ${user.role === "captain" ? `
              <button class="quick-toggle-pill ${user.team.isActive ? "is-active" : ""}" id="home-active-toggle">
                <span class="quick-toggle-dot"></span>
                <span>${user.team.isActive ? "Active" : "Offline"}</span>
              </button>
            ` : `
              <span class="status-badge dark">${user.role === "player" ? "Player" : "Free"}</span>
            `}
          </div>
        </div>
      </header>

      <div class="content-pad">
        <section>
          <div class="section-header">
            <h2 class="section-title">
              Teams Active
              <span class="count-pill green">${activeTeams.length}</span>
            </h2>
          </div>

          <div class="controls-row no-scrollbar">
            <select class="chip-select" id="home-sort-select" aria-label="Sort active teams">
              <option value="newest" ${state.homeSort === "newest" ? "selected" : ""}>Sort: Newest</option>
              <option value="location" ${state.homeSort === "location" ? "selected" : ""}>Sort: Location</option>
              <option value="age_asc" ${state.homeSort === "age_asc" ? "selected" : ""}>Avg Age: Low → High</option>
              <option value="age_desc" ${state.homeSort === "age_desc" ? "selected" : ""}>Avg Age: High → Low</option>
              <option value="players_desc" ${state.homeSort === "players_desc" ? "selected" : ""}>Players: Most</option>
            </select>
            <select class="chip-select" id="home-loc-select" aria-label="Filter by location">
              ${locations
                .map(
                  (loc) =>
                    `<option value="${esc(loc)}" ${state.homeLocation === loc ? "selected" : ""}>${
                      loc === "All" ? "All Vizag Areas" : esc(loc)
                    }</option>`
                )
                .join("")}
            </select>
          </div>

          ${
            activeTeams.length
              ? `<div class="active-carousel no-scrollbar">
                  ${activeTeams
                    .map((t) => {
                      const avg = Store.getTeamAvgAge(t);
                      const count = Store.getTeamPlayerCount(t);
                      return `
                        <button class="active-team-card" data-open-team="${t.id}">
                          <div class="card-top-row">
                            <span class="status-badge active">Active</span>
                            <span style="font-size:11.5px;color:var(--text-tertiary);font-weight:600;">${esc(t.captainName)} (C)</span>
                          </div>
                          <div>
                            <h3 class="team-card-name">${esc(t.name)}</h3>
                            <div class="team-card-loc">${ICONS.pin}<span>${esc(t.location)}</span></div>
                          </div>
                          <div class="team-stats-strip">
                            <div>
                              <div class="mini-stat-label">Avg Age</div>
                              <div class="mini-stat-value">${avg} yrs</div>
                            </div>
                            <div>
                              <div class="mini-stat-label">Players</div>
                              <div class="mini-stat-value">${count}</div>
                            </div>
                          </div>
                          <div class="team-card-cta">
                            <span>View & Call Captain</span>
                            ${ICONS.chevronRight}
                          </div>
                        </button>
                      `;
                    })
                    .join("")}
                </div>`
              : `<div class="empty-state">
                  <strong>No active teams in this filter</strong>
                  <p>Try switching to "All Vizag Areas" or check Total Teams below.</p>
                </div>`
          }
        </section>

        <section>
          <div class="section-header">
            <h2 class="section-title">
              Total Teams
              <span class="count-pill">${totalFiltered.length}</span>
            </h2>
          </div>

          <div class="search-box">
            ${ICONS.search}
            <input type="search" id="home-search-input" placeholder="Search team, town, or captain..." value="${esc(state.homeSearch)}" />
          </div>

          ${
            totalFiltered.length
              ? `<div class="group-card">
                  ${totalFiltered
                    .map((t) => {
                      const avg = Store.getTeamAvgAge(t);
                      const count = Store.getTeamPlayerCount(t);
                      return `
                        <button class="team-list-row" data-open-team="${t.id}">
                          <div class="team-avatar ${t.isActive ? "green" : ""}">${esc(Store.getInitials(t.name))}</div>
                          <div class="team-row-body">
                            <div class="team-row-title">
                              <span>${esc(t.name)}</span>
                              <span class="status-badge ${t.isActive ? "active" : "inactive"}">${t.isActive ? "Active" : "Offline"}</span>
                            </div>
                            <div class="team-row-meta">
                              ${esc(t.location)} · ${count} players · Avg ${avg} yrs · Capt: ${esc(t.captainName)}
                            </div>
                          </div>
                          <span style="color:#C7C7CC;">${ICONS.chevronRight}</span>
                        </button>
                      `;
                    })
                    .join("")}
                </div>`
              : `<div class="empty-state">
                  <strong>No teams match "${esc(state.homeSearch)}"</strong>
                  <p>Try searching by another Vizag area or team name.</p>
                </div>`
          }
        </section>
      </div>
    `;
  }

  function bindHomeEvents(user) {
    const toggle = appEl.querySelector("#home-active-toggle");
    if (toggle && user.role === "captain") {
      toggle.addEventListener("click", async () => {
        toggle.disabled = true;
        const res = await Store.toggleTeamActive();
        if (res.ok) {
          showToast(
            res.isActive ? `${user.team.name} is now Active!` : `${user.team.name} set to Not Available`,
            res.isActive ? "success" : "default"
          );
        } else {
          showToast(res.error, "error");
        }
        render();
      });
    }

    appEl.querySelector("#home-sort-select").addEventListener("change", (e) => {
      state.homeSort = e.target.value;
      render();
    });

    appEl.querySelector("#home-loc-select").addEventListener("change", (e) => {
      state.homeLocation = e.target.value;
      render();
    });

    const searchInput = appEl.querySelector("#home-search-input");
    searchInput.addEventListener("input", (e) => {
      state.homeSearch = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const next = appEl.querySelector("#home-search-input");
      if (next) {
        next.focus();
        next.setSelectionRange(pos, pos);
      }
    });

    appEl.querySelectorAll("[data-open-team]").forEach((btn) => {
      btn.addEventListener("click", () => openTeamDetailSheet(btn.getAttribute("data-open-team")));
    });
  }

  /* ---------------- TEAM DETAILS SHEET ---------------- */
  function openTeamDetailSheet(teamId) {
    const team = Store.getTeamById(teamId);
    const user = Store.getCurrentUserDetails();
    if (!team) return;

    const avg = Store.getTeamAvgAge(team);
    const count = Store.getTeamPlayerCount(team);
    const isOwnTeam = user && user.team && user.team.id === team.id;
    const canFixMatch = user && user.role === "captain" && !isOwnTeam;
    const canJoinTeam = user && user.role === "free" && !isOwnTeam;

    openSheet(`
      <div class="sheet-header">
        <div>
          <div style="margin-bottom:6px;">
            <span class="status-badge ${team.isActive ? "active" : "inactive"}">${team.isActive ? "Active · Ready to Play" : "Not Available"}</span>
          </div>
          <h2 class="sheet-title">${esc(team.name)}</h2>
          <div style="font-size:13.5px;color:var(--text-secondary);display:flex;align-items:center;gap:4px;margin-top:3px;">
            ${ICONS.pin} ${esc(team.location)}
          </div>
        </div>
        <button type="button" class="sheet-close-btn" data-close-sheet>${ICONS.close}</button>
      </div>

      <div class="group-card" style="padding:14px;">
        <div style="display:grid;grid-template-columns:repeat(3,1fr);text-align:center;gap:8px;">
          <div>
            <div class="mini-stat-label">Avg Age</div>
            <div style="font-size:18px;font-weight:800;margin-top:2px;">${avg}</div>
          </div>
          <div style="border-left:0.5px solid var(--separator);border-right:0.5px solid var(--separator);">
            <div class="mini-stat-label">Players</div>
            <div style="font-size:18px;font-weight:800;margin-top:2px;">${count}</div>
          </div>
          <div>
            <div class="mini-stat-label">Captain</div>
            <div style="font-size:15px;font-weight:700;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(team.captainName)}</div>
          </div>
        </div>
      </div>

      <div class="group-card" style="padding:14px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <div class="mini-stat-label">Captain Contact</div>
          <div style="font-size:18px;font-weight:700;letter-spacing:0.03em;margin-top:2px;">${esc(team.captainPhone)}</div>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn btn-secondary btn-sm" id="sheet-copy-phone">${ICONS.copy}</button>
          <a class="btn btn-primary btn-sm" href="tel:${esc(team.captainPhone)}">${ICONS.phone}<span>Call</span></a>
        </div>
      </div>

      ${canFixMatch ? `
        <button type="button" class="btn btn-dark" id="sheet-fix-match-btn">
          ${ICONS.swords}<span>Challenge ${esc(team.name)}</span>
        </button>
      ` : ""}

      ${canJoinTeam ? `
        <button type="button" class="btn btn-primary" id="sheet-join-team-btn">
          ${ICONS.plus}<span>Request to Join Team</span>
        </button>
      ` : ""}

      ${isOwnTeam && user.role === "captain" ? `
        <button type="button" class="btn btn-outline" id="sheet-edit-team-btn">
          ${ICONS.edit}<span>Edit Your Team</span>
        </button>
      ` : ""}

      <div class="section-label" style="margin-bottom:-6px;">Squad Roster</div>
      <div class="group-card">
        <div class="roster-row">
          <div class="player-num-badge captain">C</div>
          <div class="roster-name">${esc(team.captainName)} <span style="font-size:11.5px;color:var(--green);font-weight:700;">Captain</span></div>
          <div class="roster-age">Age ${esc(team.captainAge)}</div>
        </div>
        ${(team.players || [])
          .map(
            (p) => `
          <div class="roster-row">
            <div class="player-num-badge">${p.number}</div>
            <div class="roster-name">${esc(p.name)}</div>
            <div class="roster-age">Age ${esc(p.age)}</div>
          </div>
        `
          )
          .join("")}
      </div>
    `);

    sheetBody.querySelector("#sheet-copy-phone").addEventListener("click", () => {
      copyText(team.captainPhone, "Phone number copied!");
    });

    const fixBtn = sheetBody.querySelector("#sheet-fix-match-btn");
    if (fixBtn) {
      fixBtn.addEventListener("click", () => {
        state.fixOpponentId = team.id;
        state.tab = "fix";
        closeSheet();
        render();
      });
    }

    const joinBtn = sheetBody.querySelector("#sheet-join-team-btn");
    if (joinBtn) {
      joinBtn.addEventListener("click", async () => {
        setButtonBusy(joinBtn, true, "Sending...");
        const res = await Store.sendJoinRequest(team.id);
        if (!res.ok) {
          setButtonBusy(joinBtn, false);
          showToast(res.error, "error");
          return;
        }
        showToast(`Join request sent to ${res.captainName}!`, "success");
        closeSheet();
      });
    }

    const editBtn = sheetBody.querySelector("#sheet-edit-team-btn");
    if (editBtn) {
      editBtn.addEventListener("click", () => openEditTeamSheet(team.id));
    }
  }

  /* ---------------- TAB 2: FIX MATCH ---------------- */
  function buildFixMatchHtml(user) {
    const teams = Store.getTeams();
    const myTeam = user.team;

    if (!myTeam) {
      return `
        <header class="nav-bar large">
          <div class="nav-bar-top">
            <div>
              <h1 class="large-title">Fix Match</h1>
              <div class="nav-subtitle">Challenge another team across Vizag</div>
            </div>
            ${refreshBtnHtml()}
          </div>
        </header>
        <div class="content-pad">
          <div class="empty-state">
            <strong>Join a team first</strong>
            <p>You're logged in as a Free Player. Go to the <strong>You</strong> tab → <strong>Join a Team</strong> to send a request to a captain.</p>
            <div style="margin-top:14px;">
              <button class="btn btn-primary btn-sm" id="fix-go-join">Browse Teams to Join</button>
            </div>
          </div>
        </div>
      `;
    }

    const opponents = teams
      .filter((t) => t.id !== myTeam.id)
      .sort((a, b) => (b.isActive ? 1 : 0) - (a.isActive ? 1 : 0) || a.name.localeCompare(b.name));

    const selectedOpp = opponents.find((t) => t.id === state.fixOpponentId) || null;
    const sentRequests = Store.getSentMatchRequests();

    return `
      <header class="nav-bar large">
        <div class="nav-bar-top">
          <div>
            <h1 class="large-title">Fix Match</h1>
            <div class="nav-subtitle">Pick an opponent & send a match request</div>
          </div>
          ${refreshBtnHtml()}
        </div>
      </header>

      <div class="content-pad">
        ${user.role !== "captain" ? `
          <div class="disclaimer-box neutral">
            ${ICONS.info}
            <div>View-only mode. Only team captain <strong>${esc(myTeam.captainName)}</strong> can send official match requests.</div>
          </div>
        ` : ""}

        <form id="fix-match-form" style="display:flex;flex-direction:column;gap:14px;">
          <div class="vs-arena">
            <div class="vs-box">
              <div class="vs-box-label">Your Team</div>
              <div class="team-avatar green" style="width:46px;height:46px;">${esc(Store.getInitials(myTeam.name))}</div>
              <div class="vs-team-name">${esc(myTeam.name)}</div>
              <div class="vs-team-sub">${esc(myTeam.location)}</div>
            </div>

            <div class="vs-badge">VS</div>

            <div class="vs-box">
              <div class="vs-box-label">Opponent</div>
              <div class="team-avatar" style="width:46px;height:46px;background:${selectedOpp ? "var(--black)" : "#D1D1D6"};">
                ${selectedOpp ? esc(Store.getInitials(selectedOpp.name)) : "?"}
              </div>
              <select class="vs-select" id="fix-opp-select" ${user.role !== "captain" ? "disabled" : ""} required>
                <option value="">Choose team...</option>
                ${opponents
                  .map(
                    (t) =>
                      `<option value="${t.id}" ${t.id === state.fixOpponentId ? "selected" : ""}>${
                        t.isActive ? "● " : ""
                      }${esc(t.name)}</option>`
                  )
                  .join("")}
              </select>
              <div class="vs-team-sub">${selectedOpp ? esc(selectedOpp.location) : "Select from list"}</div>
            </div>
          </div>

          <div class="group-card">
            <div class="field-grid-2">
              <div class="field-row">
                <label class="field-label" for="fix-date">Match Date</label>
                <input class="field-input" id="fix-date" type="date" value="${esc(state.fixDate)}" ${user.role !== "captain" ? "disabled" : ""} />
              </div>
              <div class="field-row">
                <label class="field-label" for="fix-time">Start Time</label>
                <input class="field-input" id="fix-time" type="text" value="${esc(state.fixTime)}" placeholder="06:30 AM" ${user.role !== "captain" ? "disabled" : ""} />
              </div>
            </div>
            <div class="field-grid-2">
              <div class="field-row">
                <label class="field-label" for="fix-overs">Overs</label>
                <select class="field-select" id="fix-overs" ${user.role !== "captain" ? "disabled" : ""}>
                  ${["6 Overs", "8 Overs", "10 Overs", "12 Overs", "15 Overs", "20 Overs"]
                    .map((ov) => `<option value="${ov}" ${state.fixOvers === ov ? "selected" : ""}>${ov}</option>`)
                    .join("")}
                </select>
              </div>
              <div class="field-row">
                <label class="field-label" for="fix-ground">Ground</label>
                <input class="field-input" id="fix-ground" type="text" value="${esc(state.fixGround)}" placeholder="e.g. Beach Road" ${user.role !== "captain" ? "disabled" : ""} />
              </div>
            </div>
          </div>

          <button type="submit" class="btn btn-primary" id="fix-submit-btn" ${user.role !== "captain" ? "disabled" : ""}>
            ${ICONS.swords}<span>Request Match</span>
          </button>
        </form>

        <section>
          <div class="section-header">
            <h2 class="section-title">Sent Requests <span class="count-pill">${sentRequests.length}</span></h2>
          </div>
          ${
            sentRequests.length
              ? `<div style="display:flex;flex-direction:column;gap:10px;">
                  ${sentRequests
                    .map(
                      (r) => `
                    <div class="notif-card">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                        <div class="notif-title">vs ${esc(r.toTeamName)}</div>
                        <span class="status-badge ${
                          r.status === "accepted" ? "active" : r.status === "declined" ? "declined" : "pending"
                        }">${r.status.charAt(0).toUpperCase() + r.status.slice(1)}</span>
                      </div>
                      <div class="notif-body">${formatDate(r.date)} · ${esc(r.time)} · ${esc(r.overs)} · ${esc(r.ground)}</div>
                      <div class="notif-time">${timeAgo(r.createdAt)}</div>
                    </div>
                  `
                    )
                    .join("")}
                </div>`
              : `<div class="empty-state">
                  <strong>No requests sent yet</strong>
                  <p>Pick an active team above and tap Request Match to notify their captain.</p>
                </div>`
          }
        </section>
      </div>
    `;
  }

  function bindFixMatchEvents(user) {
    const goJoin = appEl.querySelector("#fix-go-join");
    if (goJoin) {
      goJoin.addEventListener("click", () => {
        state.tab = "you";
        render();
        setTimeout(() => openJoinTeamSheet(user), 60);
      });
      return;
    }

    const oppSelect = appEl.querySelector("#fix-opp-select");
    if (oppSelect) {
      oppSelect.addEventListener("change", (e) => {
        state.fixOpponentId = e.target.value;
        render();
      });
    }

    const form = appEl.querySelector("#fix-match-form");
    if (!form) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (user.role !== "captain") return;
      state.fixDate = appEl.querySelector("#fix-date").value;
      state.fixTime = appEl.querySelector("#fix-time").value;
      state.fixOvers = appEl.querySelector("#fix-overs").value;
      state.fixGround = appEl.querySelector("#fix-ground").value;

      const submitBtn = appEl.querySelector("#fix-submit-btn");
      setButtonBusy(submitBtn, true, "Sending request...");

      const res = await Store.sendMatchRequest({
        toTeamId: state.fixOpponentId,
        date: state.fixDate,
        time: state.fixTime,
        overs: state.fixOvers,
        ground: state.fixGround
      });
      if (!res.ok) {
        setButtonBusy(submitBtn, false);
        showToast(res.error, "error");
        return;
      }
      state.fixOpponentId = "";
      state.fixGround = "";
      showToast(`Match request sent to ${res.toTeamName}!`, "success");
      render();
    });
  }

  /* ---------------- TAB 3: SEE MATCHES AROUND ---------------- */
  function buildMatchesHtml() {
    const matches = Store.getMatches();
    const towns = ["All", ...Array.from(new Set(matches.map((m) => m.teamALocation).concat(matches.map((m) => m.teamBLocation)))).sort()];

    let filtered = matches;
    if (state.matchFilter !== "All") {
      filtered = filtered.filter((m) => m.status === state.matchFilter);
    }
    if (state.matchTown !== "All") {
      filtered = filtered.filter(
        (m) =>
          m.teamALocation === state.matchTown ||
          m.teamBLocation === state.matchTown ||
          (m.location || "").toLowerCase().includes(state.matchTown.toLowerCase())
      );
    }

    return `
      <header class="nav-bar large">
        <div class="nav-bar-top">
          <div>
            <h1 class="large-title">Matches Around</h1>
            <div class="nav-subtitle">${ICONS.pin} Upcoming games in Visakhapatnam</div>
          </div>
          ${refreshBtnHtml()}
        </div>
      </header>

      <div class="content-pad">
        <div class="controls-row no-scrollbar" style="margin-bottom:0;">
          ${["All", "Today", "Upcoming"]
            .map(
              (f) =>
                `<button class="filter-chip ${state.matchFilter === f ? "active-green" : ""}" data-mfilter="${f}">${f}</button>`
            )
            .join("")}
          <select class="chip-select" id="match-town-select" aria-label="Filter matches by area">
            ${towns
              .map(
                (t) =>
                  `<option value="${esc(t)}" ${state.matchTown === t ? "selected" : ""}>${
                    t === "All" ? "All Areas" : esc(t)
                  }</option>`
              )
              .join("")}
          </select>
        </div>

        ${
          filtered.length
            ? `<div style="display:flex;flex-direction:column;gap:12px;">
                ${filtered
                  .map(
                    (m) => `
                  <div class="match-card">
                    <div style="display:flex;align-items:center;justify-content:space-between;">
                      <span class="status-badge ${m.status === "Today" ? "active" : "dark"}">${esc(m.status)}</span>
                      <span style="font-size:12px;font-weight:700;color:var(--green);">${esc(m.overs)}</span>
                    </div>

                    <div class="match-versus-row">
                      <button class="match-team-side" data-open-team="${m.teamAId}">
                        <div class="team-avatar green" style="width:40px;height:40px;font-size:13px;">${esc(Store.getInitials(m.teamAName))}</div>
                        <div class="match-team-name">${esc(m.teamAName)}</div>
                        <div class="match-team-town">${esc(m.teamALocation)}</div>
                      </button>

                      <div class="match-vs-pill">VS</div>

                      <button class="match-team-side" data-open-team="${m.teamBId}">
                        <div class="team-avatar" style="width:40px;height:40px;font-size:13px;">${esc(Store.getInitials(m.teamBName))}</div>
                        <div class="match-team-name">${esc(m.teamBName)}</div>
                        <div class="match-team-town">${esc(m.teamBLocation)}</div>
                      </button>
                    </div>

                    <div class="match-meta-bar">
                      <span class="match-meta-item">${ICONS.calendar} ${formatDate(m.date)}</span>
                      <span class="match-meta-item">${ICONS.clock} ${esc(m.time)}</span>
                      <span class="match-meta-item">${ICONS.pin} ${esc(m.location)}</span>
                    </div>
                  </div>
                `
                  )
                  .join("")}
              </div>`
            : `<div class="empty-state">
                <strong>No matches found here</strong>
                <p>Accepted Fix Match requests will automatically appear here for everyone around Vizag.</p>
              </div>`
        }
      </div>
    `;
  }

  function bindMatchesEvents() {
    appEl.querySelectorAll("[data-mfilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.matchFilter = btn.getAttribute("data-mfilter");
        render();
      });
    });

    appEl.querySelector("#match-town-select").addEventListener("change", (e) => {
      state.matchTown = e.target.value;
      render();
    });

    appEl.querySelectorAll("[data-open-team]").forEach((btn) => {
      btn.addEventListener("click", () => openTeamDetailSheet(btn.getAttribute("data-open-team")));
    });
  }

  /* ---------------- TAB 4: YOU ---------------- */
  function buildYouHtml(user, unread) {
    const roleLabel =
      user.role === "captain" ? "Team Captain" : user.role === "player" ? "Team Player" : "Free Player";

    const passwordDisplay =
      user.role === "player"
        ? `
          <span style="font-family:monospace;font-weight:700;color:var(--text);">
            ${state.showPassword ? esc(user.password) : "••••"}
          </span>
          <button type="button" class="icon-btn-inline" id="toggle-pw-vis" title="Show or hide password">
            ${state.showPassword ? ICONS.eyeOff : ICONS.eye}
          </button>
        `
        : `<span style="font-size:13px;color:var(--green);font-weight:600;">Secured (Encrypted)</span>`;

    return `
      <header class="nav-bar large">
        <div class="nav-bar-top">
          <div>
            <h1 class="large-title">You</h1>
            <div class="nav-subtitle">Account, notifications & team settings</div>
          </div>
          ${refreshBtnHtml()}
        </div>
      </header>

      <div class="content-pad">
        <div class="profile-hero">
          <div class="profile-avatar ${user.role === "captain" ? "captain" : ""}">
            ${esc(user.name.slice(0, 1).toUpperCase())}
          </div>
          <div style="min-width:0;flex:1;">
            <h2 class="profile-name">${esc(user.name)}</h2>
            <div class="profile-sub">
              <span class="status-badge ${user.role === "captain" ? "active" : "dark"}">${roleLabel}</span>
              ${user.team ? `<span>${esc(user.team.name)}</span>` : `<span>No team yet</span>`}
            </div>
          </div>
        </div>

        <div class="section-label">About You</div>
        <div class="group-card">
          <div class="settings-row">
            <div class="settings-icon black">${ICONS.user}</div>
            <div class="settings-label">Name (Username)</div>
            <div class="settings-value">${esc(user.name)}</div>
          </div>
          <div class="settings-row">
            <div class="settings-icon">${ICONS.calendar}</div>
            <div class="settings-label">Age</div>
            <div class="settings-value">${esc(user.age)} yrs</div>
          </div>
          ${user.phone ? `
            <div class="settings-row">
              <div class="settings-icon green">${ICONS.phone}</div>
              <div class="settings-label">Phone</div>
              <div class="settings-value">${esc(user.phone)}</div>
            </div>
          ` : ""}
          <div class="settings-row">
            <div class="settings-icon">${ICONS.lock}</div>
            <div class="settings-label">Password</div>
            <div class="settings-value">${passwordDisplay}</div>
          </div>
        </div>

        ${user.role === "captain" ? `
          <div class="section-label">Your Team</div>
          <div class="group-card">
            <div class="settings-row">
              <div class="settings-icon green">${ICONS.power}</div>
              <div class="settings-label">
                Active Status
                <div style="font-size:12px;color:var(--text-tertiary);font-weight:400;">
                  ${user.team.isActive ? "Visible in Active Teams" : "Hidden as Not Available"}
                </div>
              </div>
              <button type="button" class="ios-switch ${user.team.isActive ? "on" : ""}" id="you-active-switch" aria-label="Toggle team active status"></button>
            </div>
            <button type="button" class="settings-row" id="you-edit-team">
              <div class="settings-icon black">${ICONS.edit}</div>
              <div class="settings-label">Edit Team & Players</div>
              <div class="settings-value">${Store.getTeamPlayerCount(user.team)} ${ICONS.chevronRight}</div>
            </button>
          </div>
        ` : user.role === "player" ? `
          <div class="disclaimer-box neutral">
            ${ICONS.info}
            <div>
              You have <strong>view-only access</strong> in <strong>${esc(user.team.name)}</strong>.
              Only your captain (${esc(user.team.captainName)}) can edit team details or active status.
            </div>
          </div>
        ` : ""}

        <div class="section-label">Activity & Support</div>
        <div class="group-card">
          <button type="button" class="settings-row" id="you-notifs">
            <div class="settings-icon green">${ICONS.bell}</div>
            <div class="settings-label">Notifications</div>
            <div class="settings-value">
              ${unread > 0 ? `<span class="notif-badge">${unread}</span>` : ""}
              ${ICONS.chevronRight}
            </div>
          </button>

          ${user.role === "free" ? `
            <button type="button" class="settings-row" id="you-join-team">
              <div class="settings-icon black">${ICONS.team}</div>
              <div class="settings-label">Join a Team</div>
              <div class="settings-value">${user.team ? esc(user.team.name) : "Browse"} ${ICONS.chevronRight}</div>
            </button>
          ` : ""}

          <button type="button" class="settings-row" id="you-user-manual">
            <div class="settings-icon black">${ICONS.book}</div>
            <div class="settings-label">User Manual</div>
            <div class="settings-value">Guide ${ICONS.chevronRight}</div>
          </button>

          <button type="button" class="settings-row" id="you-report-bug">
            <div class="settings-icon amber">${ICONS.bug}</div>
            <div class="settings-label">Report a Bug</div>
            <div class="settings-value">${ICONS.chevronRight}</div>
          </button>
        </div>

        <div class="group-card">
          <button type="button" class="settings-row" id="you-logout">
            <div class="settings-icon red">${ICONS.logout}</div>
            <div class="settings-label" style="color:var(--red);font-weight:600;">Log Out</div>
          </button>
        </div>
      </div>
    `;
  }

  function bindYouEvents(user) {
    const pwBtn = appEl.querySelector("#toggle-pw-vis");
    if (pwBtn) {
      pwBtn.addEventListener("click", () => {
        state.showPassword = !state.showPassword;
        render();
      });
    }

    const sw = appEl.querySelector("#you-active-switch");
    if (sw) {
      sw.addEventListener("click", async () => {
        sw.disabled = true;
        const res = await Store.toggleTeamActive();
        if (res.ok) {
          showToast(
            res.isActive ? "Your team is now Active!" : "Your team is set to Not Available",
            res.isActive ? "success" : "default"
          );
        } else {
          showToast(res.error, "error");
        }
        render();
      });
    }

    const editBtn = appEl.querySelector("#you-edit-team");
    if (editBtn) {
      editBtn.addEventListener("click", () => openEditTeamSheet(user.team.id));
    }

    appEl.querySelector("#you-notifs").addEventListener("click", () => openNotificationsSheet(user));

    const joinBtn = appEl.querySelector("#you-join-team");
    if (joinBtn) {
      joinBtn.addEventListener("click", () => openJoinTeamSheet(user));
    }

    appEl.querySelector("#you-user-manual").addEventListener("click", () => openUserManualSheet());

    appEl.querySelector("#you-report-bug").addEventListener("click", () => openReportBugSheet());

    appEl.querySelector("#you-logout").addEventListener("click", async () => {
      await Store.logout();
      state.authView = "entry";
      state.formError = "";
      state.showPassword = false;
      showToast("Logged out");
      render();
    });
  }

  /* ---------------- EDIT TEAM SHEET ---------------- */
  function openEditTeamSheet(teamId) {
    const team = Store.getTeamById(teamId);
    if (!team) return;
    if (!state.editTeamDraft || state.editTeamDraft.id !== teamId) {
      state.editTeamDraft = {
        id: team.id,
        name: team.name,
        location: Store.VIZAG_TOWNS.includes(team.location) ? team.location : "Other (Visakhapatnam)",
        customLocation: Store.VIZAG_TOWNS.includes(team.location) ? "" : team.location,
        captainPhone: team.captainPhone,
        isActive: team.isActive,
        players: (team.players || []).map((p) => ({
          id: p.id || "",
          name: p.name,
          age: String(p.age),
          freePlayerId: p.freePlayerId || ""
        }))
      };
    }

    const d = state.editTeamDraft;
    const isOther = d.location === "Other (Visakhapatnam)";

    openSheet(`
      <div class="sheet-header">
        <div>
          <h2 class="sheet-title">Edit Team</h2>
          <div style="font-size:12.5px;color:var(--text-tertiary);">Player login passwords follow their slot number (2, 3, 4...)</div>
        </div>
        <button type="button" class="sheet-close-btn" data-close-sheet>${ICONS.close}</button>
      </div>

      <form id="edit-team-form" style="display:flex;flex-direction:column;gap:12px;">
        <div id="edit-team-error"></div>

        <div class="group-card">
          <div class="field-row">
            <label class="field-label">Team Name</label>
            <input class="field-input" id="et-name" type="text" value="${esc(d.name)}" required />
          </div>
          <div class="field-row">
            <label class="field-label">Location / Town</label>
            <select class="field-select" id="et-loc">${townOptionsHtml(d.location)}</select>
          </div>
          ${isOther ? `
            <div class="field-row">
              <label class="field-label">Custom Town Name</label>
              <input class="field-input" id="et-custom-loc" type="text" value="${esc(d.customLocation)}" required />
            </div>
          ` : ""}
          <div class="field-row">
            <label class="field-label">Captain Phone Number</label>
            <input class="field-input" id="et-phone" type="tel" maxlength="10" inputmode="numeric" value="${esc(d.captainPhone)}" required />
          </div>
          <div class="settings-row">
            <div class="settings-label" style="font-size:14.5px;">Active Status</div>
            <button type="button" class="ios-switch ${d.isActive ? "on" : ""}" id="et-active-toggle"></button>
          </div>
        </div>

        <div class="section-label" style="margin-bottom:-6px;">Players (${1 + d.players.length})</div>
        <div class="group-card">
          <div class="player-edit-row" style="background:var(--bg-subtle);">
            <div class="player-num-badge captain">C</div>
            <div style="font-size:14px;font-weight:600;">${esc(team.captainName)}</div>
            <div style="font-size:12.5px;color:var(--text-tertiary);text-align:right;padding-right:4px;">Age ${esc(team.captainAge)}</div>
            <div></div>
          </div>
          ${d.players
            .map(
              (p, i) => `
            <div class="player-edit-row">
              <div class="player-num-badge">${i + 2}</div>
              <input class="player-mini-input" type="text" placeholder="Name" data-ep-name="${i}" value="${esc(p.name)}" />
              <input class="player-mini-input" type="number" min="10" max="80" placeholder="Age" data-ep-age="${i}" value="${esc(p.age)}" />
              <button type="button" class="remove-player-btn" data-ep-remove="${i}">−</button>
            </div>
          `
            )
            .join("")}
          <button type="button" class="add-player-btn" id="et-add-player">${ICONS.plus}<span>Add Player</span></button>
        </div>

        <button type="submit" class="btn btn-primary" id="et-save-btn">Save Changes</button>
      </form>
    `);

    const syncEditDraft = () => {
      d.name = sheetBody.querySelector("#et-name").value;
      d.location = sheetBody.querySelector("#et-loc").value;
      const customEl = sheetBody.querySelector("#et-custom-loc");
      if (customEl) d.customLocation = customEl.value;
      d.captainPhone = sheetBody.querySelector("#et-phone").value;
      sheetBody.querySelectorAll("[data-ep-name]").forEach((el) => {
        d.players[Number(el.getAttribute("data-ep-name"))].name = el.value;
      });
      sheetBody.querySelectorAll("[data-ep-age]").forEach((el) => {
        d.players[Number(el.getAttribute("data-ep-age"))].age = el.value;
      });
    };

    sheetBody.querySelector("#et-loc").addEventListener("change", () => {
      syncEditDraft();
      openEditTeamSheet(teamId);
    });

    sheetBody.querySelector("#et-active-toggle").addEventListener("click", () => {
      syncEditDraft();
      d.isActive = !d.isActive;
      openEditTeamSheet(teamId);
    });

    sheetBody.querySelector("#et-add-player").addEventListener("click", () => {
      syncEditDraft();
      d.players.push({ id: "", name: "", age: "", freePlayerId: "" });
      openEditTeamSheet(teamId);
    });

    sheetBody.querySelectorAll("[data-ep-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        syncEditDraft();
        d.players.splice(Number(btn.getAttribute("data-ep-remove")), 1);
        openEditTeamSheet(teamId);
      });
    });

    sheetBody.querySelector("#edit-team-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      syncEditDraft();
      const saveBtn = sheetBody.querySelector("#et-save-btn");
      setButtonBusy(saveBtn, true, "Saving...");
      const loc = d.location === "Other (Visakhapatnam)" ? d.customLocation.trim() : d.location;
      const res = await Store.updateTeam({
        name: d.name,
        location: loc,
        captainPhone: d.captainPhone,
        isActive: d.isActive,
        players: d.players
      });
      if (!res.ok) {
        setButtonBusy(saveBtn, false);
        sheetBody.querySelector("#edit-team-error").innerHTML =
          `<div class="form-error">${ICONS.alert}<span>${esc(res.error)}</span></div>`;
        return;
      }
      showToast("Team updated!", "success");
      closeSheet();
      render();
    });
  }

  /* ---------------- NOTIFICATIONS SHEET ---------------- */
  function openNotificationsSheet(user) {
    const notifs = Store.getNotificationsForUser(user);

    const cardsHtml = notifs
      .map((n) => {
        let actionsHtml = "";
        if (n.type === "match_request" && n.refId) {
          const status = Store.getMatchRequestStatus(n.refId);
          if (status === "pending") {
            actionsHtml = `
              <div class="btn-row">
                <button type="button" class="btn btn-primary btn-sm" data-mr-accept="${n.refId}">Accept</button>
                <button type="button" class="btn btn-danger btn-sm" data-mr-decline="${n.refId}">Decline</button>
              </div>
            `;
          } else {
            actionsHtml = `<span class="status-badge ${status === "accepted" ? "active" : "declined"}">${status.toUpperCase()}</span>`;
          }
        } else if (n.type === "join_request" && n.refId) {
          const status = Store.getJoinRequestStatus(n.refId);
          if (status === "pending") {
            actionsHtml = `
              <div class="btn-row">
                <button type="button" class="btn btn-primary btn-sm" data-jr-accept="${n.refId}">Accept Player</button>
                <button type="button" class="btn btn-danger btn-sm" data-jr-decline="${n.refId}">Decline</button>
              </div>
            `;
          } else {
            actionsHtml = `<span class="status-badge ${status === "accepted" ? "active" : "declined"}">${status.toUpperCase()}</span>`;
          }
        } else if (n.type === "team_invite" && n.refId) {
          const status = Store.getTeamInviteStatus(n.refId);
          if (status === "pending") {
            actionsHtml = `
              <div class="btn-row">
                <button type="button" class="btn btn-primary btn-sm" data-ti-accept="${n.refId}">Accept &amp; Join</button>
                <button type="button" class="btn btn-danger btn-sm" data-ti-decline="${n.refId}">Refuse</button>
              </div>
            `;
          } else {
            actionsHtml = `<span class="status-badge ${status === "accepted" ? "active" : "declined"}">${status === "declined" ? "REFUSED" : "ACCEPTED"}</span>`;
          }
        }

        return `
          <div class="notif-card ${!n.read ? "unread" : ""}">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;">
              <div class="notif-title">${esc(n.title)}</div>
              <span class="notif-time">${timeAgo(n.createdAt)}</span>
            </div>
            <div class="notif-body">${esc(n.body)}</div>
            ${actionsHtml}
          </div>
        `;
      })
      .join("");

    openSheet(`
      <div class="sheet-header">
        <div>
          <h2 class="sheet-title">Notifications</h2>
          <div style="font-size:12.5px;color:var(--text-tertiary);">Match requests & team updates</div>
        </div>
        <button type="button" class="sheet-close-btn" data-close-sheet>${ICONS.close}</button>
      </div>

      ${
        notifs.length
          ? `<div style="display:flex;flex-direction:column;gap:10px;">${cardsHtml}</div>`
          : `<div class="empty-state">
              <strong>All caught up!</strong>
              <p>Incoming match challenges and join requests will appear here.</p>
            </div>`
      }
    `);

    Store.markAllRead().then(() => render());

    sheetBody.querySelectorAll("[data-mr-accept]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        setButtonBusy(btn, true, "...");
        const res = await Store.respondMatchRequest(btn.getAttribute("data-mr-accept"), true);
        if (res.ok) {
          showToast("Match accepted! Added to Matches Around.", "success");
          openNotificationsSheet(Store.getCurrentUserDetails());
        } else {
          showToast(res.error, "error");
        }
      });
    });

    sheetBody.querySelectorAll("[data-mr-decline]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        setButtonBusy(btn, true, "...");
        const res = await Store.respondMatchRequest(btn.getAttribute("data-mr-decline"), false);
        if (res.ok) {
          showToast("Match request declined");
          openNotificationsSheet(Store.getCurrentUserDetails());
        } else {
          showToast(res.error, "error");
        }
      });
    });

    sheetBody.querySelectorAll("[data-jr-accept]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        setButtonBusy(btn, true, "...");
        const res = await Store.respondJoinRequest(btn.getAttribute("data-jr-accept"), true);
        if (res.ok) {
          showToast("Player added to your team!", "success");
          openNotificationsSheet(Store.getCurrentUserDetails());
        } else {
          showToast(res.error, "error");
        }
      });
    });

    sheetBody.querySelectorAll("[data-jr-decline]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        setButtonBusy(btn, true, "...");
        const res = await Store.respondJoinRequest(btn.getAttribute("data-jr-decline"), false);
        if (res.ok) {
          showToast("Join request declined");
          openNotificationsSheet(Store.getCurrentUserDetails());
        } else {
          showToast(res.error, "error");
        }
      });
    });

    sheetBody.querySelectorAll("[data-ti-accept]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        setButtonBusy(btn, true, "...");
        const res = await Store.respondTeamInvite(btn.getAttribute("data-ti-accept"), true);
        if (res.ok) {
          showToast(`Welcome to ${res.teamName}!`, "success");
          openNotificationsSheet(Store.getCurrentUserDetails());
        } else {
          showToast(res.error, "error");
          openNotificationsSheet(Store.getCurrentUserDetails());
        }
      });
    });

    sheetBody.querySelectorAll("[data-ti-decline]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        setButtonBusy(btn, true, "...");
        const res = await Store.respondTeamInvite(btn.getAttribute("data-ti-decline"), false);
        if (res.ok) {
          showToast("Invite refused — you stayed a free player");
          openNotificationsSheet(Store.getCurrentUserDetails());
        } else {
          showToast(res.error, "error");
        }
      });
    });
  }

  /* ---------------- JOIN A TEAM SHEET (Free Player) ---------------- */
  function openJoinTeamSheet(user) {
    const teams = Store.getTeams();
    const myRequests = Store.getJoinRequestsForFreePlayer();
    const pendingIds = new Set(myRequests.filter((r) => r.status === "pending").map((r) => r.teamId));

    openSheet(`
      <div class="sheet-header">
        <div>
          <h2 class="sheet-title">Join a Team</h2>
          <div style="font-size:12.5px;color:var(--text-tertiary);">Send a request to any team captain</div>
        </div>
        <button type="button" class="sheet-close-btn" data-close-sheet>${ICONS.close}</button>
      </div>

      <div class="group-card">
        ${teams
          .map((t) => {
            const isMember = user.team && user.team.id === t.id;
            const isPending = pendingIds.has(t.id);
            return `
              <div class="team-list-row" style="cursor:default;">
                <div class="team-avatar ${t.isActive ? "green" : ""}">${esc(Store.getInitials(t.name))}</div>
                <div class="team-row-body">
                  <div class="team-row-title"><span>${esc(t.name)}</span></div>
                  <div class="team-row-meta">${esc(t.location)} · ${Store.getTeamPlayerCount(t)} players · Capt: ${esc(t.captainName)}</div>
                </div>
                ${
                  isMember
                    ? `<span class="status-badge active">Joined</span>`
                    : isPending
                    ? `<span class="status-badge pending">Pending</span>`
                    : `<button type="button" class="btn btn-primary btn-sm" data-send-join="${t.id}">Join</button>`
                }
              </div>
            `;
          })
          .join("")}
      </div>
    `);

    sheetBody.querySelectorAll("[data-send-join]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        setButtonBusy(btn, true, "...");
        const res = await Store.sendJoinRequest(btn.getAttribute("data-send-join"));
        if (!res.ok) {
          setButtonBusy(btn, false);
          showToast(res.error, "error");
          return;
        }
        showToast("Join request sent!", "success");
        openJoinTeamSheet(Store.getCurrentUserDetails());
      });
    });
  }

  /* ---------------- USER MANUAL SHEET ---------------- */
  function openUserManualSheet() {
    openSheet(`
      <div class="sheet-header">
        <div>
          <h2 class="sheet-title">User Manual</h2>
          <div style="font-size:13px;color:var(--text-tertiary);margin-top:2px;">How to use Cricket Aadudham</div>
        </div>
        <button type="button" class="sheet-close-btn" data-close-sheet>${ICONS.close}</button>
      </div>

      <div class="disclaimer-box">
        ${ICONS.info}
        <div>
          <strong>Welcome!</strong> Cricket Aadudham connects cricket teams and players across
          Visakhapatnam so you can find active opponents and fix matches quickly.
        </div>
      </div>

      <div class="group-card terms-list">
        <div class="terms-item">
          <div class="terms-item-title">1. Three Account Roles</div>
          <p class="terms-item-body">
            <strong>Captain:</strong> Registers the team, logs in with their captain username &amp; password,
            and has full edit access (Active status, roster, phone, sending &amp; accepting requests).<br/>
            <strong>Team Player:</strong> Logs in using their <em>exact registered name</em> as username
            and their <em>list number</em> as password (Player 2 → <strong>2</strong>, Player 3 → <strong>3</strong>, etc.).
            View-only access.<br/>
            <strong>Free Player:</strong> Not in a team yet? Register as a Free Player, browse teams, and
            send a request to join any squad.
          </p>
        </div>

        <div class="terms-item">
          <div class="terms-item-title">2. Home Tab — Find Active Teams</div>
          <p class="terms-item-body">
            The top row shows teams currently marked <strong>Active</strong> (ready to play). Use the dropdowns
            to filter by Visakhapatnam area or sort by <strong>location</strong>, <strong>average age</strong>,
            or <strong>number of players</strong>. Use <strong>Total Teams</strong> below to search any team.
            Tap a team card to view the squad and call or copy the captain's number.
          </p>
        </div>

        <div class="terms-item">
          <div class="terms-item-title">3. Active / Offline Toggle (Captains)</div>
          <p class="terms-item-body">
            When your players are ready for a game, toggle <strong>Active</strong> ON (from the Home header or
            <strong>You → Active Status</strong>). Turn it off when you're unavailable so other teams know.
          </p>
        </div>

        <div class="terms-item">
          <div class="terms-item-title">4. Fix Match Tab — Challenge a Team</div>
          <p class="terms-item-body">
            Your team appears on the left. Pick an opponent on the right (active teams appear first with a green
            dot), optionally set Date, Time, Overs, and Ground, then tap <strong>Request Match</strong>. Only
            captains can send official match requests. Track status (Pending, Accepted, Declined) under
            <strong>Sent Requests</strong>.
          </p>
        </div>

        <div class="terms-item">
          <div class="terms-item-title">5. Matches Tab — See Matches Around</div>
          <p class="terms-item-body">
            Once a challenged captain taps <strong>Accept</strong>, the match is automatically posted here for
            players across Vizag. Filter by <strong>All</strong>, <strong>Today</strong>, <strong>Upcoming</strong>,
            or area. Tap either team to view their squad and contact info.
          </p>
        </div>

        <div class="terms-item">
          <div class="terms-item-title">6. Free Players Tab &amp; Team Invites</div>
          <p class="terms-item-body">
            The <strong>Free</strong> tab lists all unassigned free players (sortable by age &amp; area).
            An unassigned free player can tap <strong>Create Team with Free Players</strong> to form a new
            team, become Captain (and still log in as Free Player too), and send invite notifications.
            Invited players only join if they tap <strong>Accept &amp; Join</strong>; if they refuse, they
            stay on the Free Players list.
          </p>
        </div>

        <div class="terms-item">
          <div class="terms-item-title">7. Notifications &amp; Join Requests</div>
          <p class="terms-item-body">
            Open <strong>You → Notifications</strong> (red badge shows unread alerts) to Accept or Decline
            incoming match challenges and free-player join requests. Tap the circular <strong>Refresh</strong>
            icon in the top-right header anytime to sync the latest updates.
          </p>
        </div>

        <div class="terms-item">
          <div class="terms-item-title">8. Editing Your Team &amp; Player Numbers</div>
          <p class="terms-item-body">
            Captains can tap <strong>You → Edit Team &amp; Players</strong> to update team name, town, captain
            phone, or add/remove players. Note that player login numbers always follow their current order
            in the squad list (2, 3, 4, ...).
          </p>
        </div>

        <div class="terms-item">
          <div class="terms-item-title">9. Forgot Password, Privacy &amp; Bugs</div>
          <p class="terms-item-body">
            Forgot your password or want your data removed? Message WhatsApp <strong>${Store.ADMIN_WHATSAPP}</strong>
            from your registered phone number. We never sell or share your data. Spot an issue? Send it via
            <strong>You → Report a Bug</strong>.
          </p>
        </div>

        <div class="terms-item">
          <div class="terms-item-title">10. Tip: Use Like a Phone App</div>
          <p class="terms-item-body">
            On <strong>iPhone (Safari)</strong>: tap Share → <em>Add to Home Screen</em>.<br/>
            On <strong>Android (Chrome)</strong>: tap menu (⋮) → <em>Add to Home screen</em>.<br/>
            Your login stays saved on your device until you tap <strong>Log Out</strong>.
          </p>
        </div>
      </div>

      <div class="btn-row">
        <button type="button" class="btn btn-outline" id="manual-view-terms">Terms &amp; Conditions</button>
        <button type="button" class="btn btn-primary" data-close-sheet>Got It</button>
      </div>
    `);

    sheetBody.querySelector("#manual-view-terms").addEventListener("click", openTermsSheet);
  }

  /* ---------------- REPORT A BUG SHEET ---------------- */
  function openReportBugSheet() {
    openSheet(`
      <div class="sheet-header">
        <div>
          <h2 class="sheet-title">Report a Bug</h2>
          <div style="font-size:12.5px;color:var(--text-tertiary);">Help us improve Cricket Aadudham</div>
        </div>
        <button type="button" class="sheet-close-btn" data-close-sheet>${ICONS.close}</button>
      </div>

      <form id="bug-report-form" style="display:flex;flex-direction:column;gap:12px;">
        <div class="group-card">
          <div class="field-row">
            <label class="field-label" for="bug-cat">Category</label>
            <select class="field-select" id="bug-cat">
              <option value="Login / Registration">Login / Registration</option>
              <option value="Teams / Home">Teams / Home</option>
              <option value="Fix Match">Fix Match</option>
              <option value="Notifications">Notifications</option>
              <option value="UI / Mobile Layout">UI / Mobile Layout</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div class="field-row">
            <label class="field-label" for="bug-desc">What went wrong?</label>
            <textarea class="field-textarea" id="bug-desc" placeholder="Describe the issue briefly..." required></textarea>
          </div>
        </div>

        <button type="submit" class="btn btn-primary" id="bug-submit-btn">Submit Bug Report</button>
        <a class="btn btn-outline" href="https://wa.me/91${Store.ADMIN_WHATSAPP}?text=${encodeURIComponent("Hi! I found a bug on Cricket Aadudham: ")}" target="_blank" rel="noopener">
          ${ICONS.whatsapp}<span>Or Message on WhatsApp</span>
        </a>
      </form>
    `);

    sheetBody.querySelector("#bug-report-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const submitBtn = sheetBody.querySelector("#bug-submit-btn");
      setButtonBusy(submitBtn, true, "Submitting...");
      const res = await Store.submitBugReport({
        category: sheetBody.querySelector("#bug-cat").value,
        description: sheetBody.querySelector("#bug-desc").value
      });
      if (!res.ok) {
        setButtonBusy(submitBtn, false);
        showToast(res.error, "error");
        return;
      }
      showToast("Thanks! Bug report submitted.", "success");
      closeSheet();
    });
  }

  // Boot app: restore cached Supabase session token if present
  (async function boot() {
    if (Store.hasToken()) {
      render(); // show crisp loader
      await Store.sync();
    }
    render();
  })();
})();
