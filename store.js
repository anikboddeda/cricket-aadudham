/*
 * Cricket Aadudham — Live Supabase Data Store
 * Updated 2026-12-23: Free Players directory & team invite RPCs.
 * Connects directly to Supabase PostgREST RPC endpoints using the
 * public publishable key (sent on the `apikey` header only per Supabase docs).
 * Passwords are bcrypt-hashed in the unexposed `private.credentials` schema,
 * and login sessions are persisted via random opaque tokens in `private.sessions`.
 */

(function () {
  const SUPABASE_URL = "https://nqqmdsmkilhrlypricli.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_HMPTSCKFKzaNXmJBOMEIHA_vSWQU2fk";
  const TOKEN_KEY = "ca_sb_token_v1";

  const VIZAG_TOWNS = [
    "MVP Colony",
    "Gajuwaka",
    "Madhurawada",
    "Rushikonda",
    "Seethammadhara",
    "Dwaraka Nagar",
    "Pendurthi",
    "Anakapalle",
    "Bheemunipatnam",
    "Gopalapatnam",
    "Maddilapalem",
    "NAD Junction",
    "Steel Plant (Ukkunagaram)",
    "Simhachalam",
    "Siripuram",
    "Beach Road",
    "Other (Visakhapatnam)"
  ];

  const ADMIN_WHATSAPP = "6281661221";

  // In-memory state hydrated from Supabase `rpc_get_app_state`
  const cache = {
    user: null,
    teams: [],
    matches: [],
    freePlayers: [],
    notifications: [],
    sentMatchRequests: [],
    myJoinRequests: [],
    matchRequestStatuses: {},
    joinRequestStatuses: {},
    teamInviteStatuses: {},
    initialized: false
  };

  function getToken() {
    try {
      return localStorage.getItem(TOKEN_KEY) || "";
    } catch (_) {
      return "";
    }
  }

  function setToken(token) {
    try {
      if (token) localStorage.setItem(TOKEN_KEY, token);
      else localStorage.removeItem(TOKEN_KEY);
    } catch (_) {}
  }

  function clearCache() {
    cache.user = null;
    cache.teams = [];
    cache.matches = [];
    cache.freePlayers = [];
    cache.notifications = [];
    cache.sentMatchRequests = [];
    cache.myJoinRequests = [];
    cache.matchRequestStatuses = {};
    cache.joinRequestStatuses = {};
    cache.teamInviteStatuses = {};
  }

  async function rpc(fnName, params = {}) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fnName}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": SUPABASE_PUBLISHABLE_KEY
        },
        body: JSON.stringify(params)
      });

      const text = await res.text();
      let data = null;
      try {
        data = text ? JSON.parse(text) : null;
      } catch (_) {
        data = null;
      }

      if (!res.ok) {
        return {
          ok: false,
          error: (data && (data.message || data.error)) || `Server error (${res.status})`
        };
      }
      return data || { ok: false, error: "Empty response from server." };
    } catch (err) {
      return {
        ok: false,
        error: "Network error. Please check your internet connection and try again."
      };
    }
  }

  function normPhone(p) {
    return String(p || "").replace(/\D/g, "").slice(-10);
  }

  function isValidPhone(p) {
    return normPhone(p).length === 10;
  }

  function getTeamAvgAge(team) {
    const members = [
      { age: Number(team.captainAge) || 0 },
      ...(team.players || []).map((p) => ({ age: Number(p.age) || 0 }))
    ].filter((m) => m.age > 0);
    if (!members.length) return 0;
    const sum = members.reduce((acc, m) => acc + m.age, 0);
    return Math.round((sum / members.length) * 10) / 10;
  }

  function getTeamPlayerCount(team) {
    return 1 + (team.players ? team.players.length : 0);
  }

  function getInitials(name) {
    const parts = String(name || "?").trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function getFutureDate(daysAhead) {
    const d = new Date();
    d.setDate(d.getDate() + daysAhead);
    return d.toISOString().slice(0, 10);
  }

  const Store = {
    VIZAG_TOWNS,
    ADMIN_WHATSAPP,
    getTeamAvgAge,
    getTeamPlayerCount,
    getInitials,
    normPhone,
    getFutureDate,

    async sync() {
      const token = getToken();
      if (!token) {
        clearCache();
        cache.initialized = true;
        return { ok: false };
      }
      const res = await rpc("rpc_get_app_state", { p_token: token });
      cache.initialized = true;
      if (!res || !res.ok) {
        if (res && res.error && res.error.startsWith("Network error")) {
          // Keep token if temporarily offline
          return res;
        }
        setToken("");
        clearCache();
        return { ok: false };
      }
      cache.user = res.user;
      cache.teams = res.teams || [];
      cache.matches = res.matches || [];
      cache.freePlayers = res.freePlayers || [];
      cache.notifications = res.notifications || [];
      cache.sentMatchRequests = res.sentMatchRequests || [];
      cache.myJoinRequests = res.myJoinRequests || [];
      cache.matchRequestStatuses = res.matchRequestStatuses || {};
      cache.joinRequestStatuses = res.joinRequestStatuses || {};
      cache.teamInviteStatuses = res.teamInviteStatuses || {};
      return { ok: true };
    },

    hasToken() {
      return Boolean(getToken());
    },

    isInitialized() {
      return cache.initialized;
    },

    getTeams() {
      return cache.teams;
    },

    getTeamById(id) {
      return cache.teams.find((t) => t.id === id) || null;
    },

    getMatches() {
      return cache.matches;
    },

    getFreePlayers() {
      return cache.freePlayers;
    },

    getCurrentUserDetails() {
      const u = cache.user;
      if (!u) return null;
      const team = u.teamId ? this.getTeamById(u.teamId) : null;
      if (u.role === "captain") {
        if (!team) return null;
        return {
          role: "captain",
          name: team.captainName,
          age: team.captainAge,
          phone: team.captainPhone,
          password: null, // hashed securely in Supabase
          team
        };
      }
      if (u.role === "player") {
        if (!team) return null;
        return {
          role: "player",
          playerId: u.playerId,
          name: u.name,
          age: u.age,
          number: u.number,
          password: String(u.number),
          team
        };
      }
      if (u.role === "free") {
        return {
          role: "free",
          freePlayerId: u.freePlayerId,
          name: u.name,
          age: u.age,
          phone: u.phone,
          location: u.location,
          password: null, // hashed securely in Supabase
          team
        };
      }
      return null;
    },

    async logout() {
      const token = getToken();
      if (token) {
        rpc("rpc_logout", { p_token: token }).catch(() => {});
      }
      setToken("");
      clearCache();
    },

    async registerTeam(payload) {
      const teamName = String(payload.teamName || "").trim();
      const location = String(payload.location || "").trim();
      const captainName = String(payload.captainName || "").trim();
      const captainAge = Number(payload.captainAge);
      const captainPhone = normPhone(payload.captainPhone);
      const captainPassword = String(payload.captainPassword || "");
      const confirmPassword = String(payload.confirmPassword || "");

      if (!teamName) return { ok: false, error: "Please enter your team name." };
      if (!location) return { ok: false, error: "Please choose or enter your team's location." };
      if (!captainName) return { ok: false, error: "Please enter the captain's name." };
      if (!captainAge || captainAge < 10 || captainAge > 80) {
        return { ok: false, error: "Please enter a valid age for the captain (10–80)." };
      }
      if (!isValidPhone(captainPhone)) {
        return { ok: false, error: "Please enter a valid 10-digit mobile number." };
      }
      if (captainPassword.length < 3) {
        return { ok: false, error: "Captain password must be at least 3 characters." };
      }
      if (captainPassword !== confirmPassword) {
        return { ok: false, error: "Captain password and confirm password do not match." };
      }

      const res = await rpc("rpc_register_team", {
        p_team_name: teamName,
        p_location: location,
        p_captain_name: captainName,
        p_captain_age: captainAge,
        p_captain_phone: captainPhone,
        p_captain_password: captainPassword,
        p_players: payload.players || []
      });
      if (!res.ok) return res;

      setToken(res.token);
      await this.sync();
      return { ok: true, team: this.getTeamById(res.user.teamId) };
    },

    async loginCaptain(username, password) {
      const res = await rpc("rpc_login_captain", {
        p_username: String(username || "").trim(),
        p_password: String(password || "")
      });
      if (!res.ok) return res;
      setToken(res.token);
      await this.sync();
      return { ok: true, team: this.getTeamById(res.user.teamId) };
    },

    async loginPlayer(username, password) {
      const res = await rpc("rpc_login_player", {
        p_username: String(username || "").trim(),
        p_password: String(password || "").trim()
      });
      if (!res.ok) return res;
      setToken(res.token);
      await this.sync();
      return { ok: true, player: { name: res.user.name, number: res.user.number } };
    },

    async registerFreePlayer(payload) {
      const username = String(payload.username || "").trim();
      const age = Number(payload.age);
      const phone = normPhone(payload.phone);
      const location = String(payload.location || "MVP Colony").trim();
      const password = String(payload.password || "");
      const confirmPassword = String(payload.confirmPassword || "");

      if (!username) return { ok: false, error: "Please enter a username." };
      if (!age || age < 10 || age > 80) return { ok: false, error: "Please enter a valid age (10–80)." };
      if (!isValidPhone(phone)) return { ok: false, error: "Please enter a valid 10-digit mobile number." };
      if (password.length < 3) return { ok: false, error: "Password must be at least 3 characters." };
      if (password !== confirmPassword) return { ok: false, error: "Passwords do not match." };

      const res = await rpc("rpc_register_free_player", {
        p_username: username,
        p_age: age,
        p_phone: phone,
        p_location: location,
        p_password: password
      });
      if (!res.ok) return res;
      setToken(res.token);
      await this.sync();
      return { ok: true, freePlayer: { username } };
    },

    async loginFreePlayer(username, password) {
      const res = await rpc("rpc_login_free_player", {
        p_username: String(username || "").trim(),
        p_password: String(password || "")
      });
      if (!res.ok) return res;
      setToken(res.token);
      await this.sync();
      return { ok: true, freePlayer: { username: res.user.name } };
    },

    async toggleTeamActive() {
      const res = await rpc("rpc_toggle_team_active", { p_token: getToken() });
      if (!res.ok) return res;
      await this.sync();
      return res;
    },

    async updateTeam(payload) {
      const res = await rpc("rpc_update_team", {
        p_token: getToken(),
        p_name: payload.name,
        p_location: payload.location,
        p_captain_phone: normPhone(payload.captainPhone),
        p_is_active: Boolean(payload.isActive),
        p_players: payload.players || []
      });
      if (!res.ok) return res;
      await this.sync();
      return { ok: true };
    },

    async sendMatchRequest({ toTeamId, date, time, overs, ground }) {
      const res = await rpc("rpc_send_match_request", {
        p_token: getToken(),
        p_to_team_id: toTeamId || null,
        p_date: date || getFutureDate(1),
        p_time: time || "06:30 AM",
        p_overs: overs || "10 Overs",
        p_ground: String(ground || "").trim()
      });
      if (!res.ok) return res;
      await this.sync();
      return res;
    },

    async respondMatchRequest(requestId, accept) {
      const res = await rpc("rpc_respond_match_request", {
        p_token: getToken(),
        p_request_id: requestId,
        p_accept: Boolean(accept)
      });
      if (!res.ok) return res;
      await this.sync();
      return res;
    },

    async sendJoinRequest(teamId) {
      const res = await rpc("rpc_send_join_request", {
        p_token: getToken(),
        p_team_id: teamId
      });
      if (!res.ok) return res;
      await this.sync();
      return res;
    },

    async respondJoinRequest(requestId, accept) {
      const res = await rpc("rpc_respond_join_request", {
        p_token: getToken(),
        p_request_id: requestId,
        p_accept: Boolean(accept)
      });
      if (!res.ok) return res;
      await this.sync();
      return res;
    },

    async createTeamFromFreePlayers({ teamName, location, invitedIds }) {
      const name = String(teamName || "").trim();
      if (!name) return { ok: false, error: "Please enter a team name." };
      const res = await rpc("rpc_create_team_from_free_players", {
        p_token: getToken(),
        p_team_name: name,
        p_location: String(location || "").trim(),
        p_invited_ids: Array.isArray(invitedIds) ? invitedIds : []
      });
      if (!res.ok) return res;
      await this.sync();
      return res;
    },

    async respondTeamInvite(inviteId, accept) {
      const res = await rpc("rpc_respond_team_invite", {
        p_token: getToken(),
        p_invite_id: inviteId,
        p_accept: Boolean(accept)
      });
      if (!res.ok) return res;
      await this.sync();
      return res;
    },

    getNotificationsForUser(user) {
      if (!user) return [];
      if (user.role === "player") {
        return cache.matches
          .filter((m) => m.teamAId === user.team.id || m.teamBId === user.team.id)
          .map((m) => ({
            id: `pm_${m.id}`,
            type: "info",
            title: `Team Match: ${m.teamAName} vs ${m.teamBName}`,
            body: `${m.date} • ${m.time} • ${m.location} (${m.overs})`,
            read: true,
            createdAt: m.createdAt
          }));
      }
      return cache.notifications;
    },

    getUnreadCount(user) {
      if (!user || user.role === "player") return 0;
      return cache.notifications.filter((n) => !n.read).length;
    },

    async markAllRead() {
      const token = getToken();
      if (!token) return;
      cache.notifications.forEach((n) => {
        if (n.type === "info") n.read = true;
      });
      await rpc("rpc_mark_notifications_read", { p_token: token });
    },

    getSentMatchRequests() {
      return cache.sentMatchRequests;
    },

    getJoinRequestsForFreePlayer() {
      return cache.myJoinRequests;
    },

    getMatchRequestStatus(refId) {
      return cache.matchRequestStatuses[refId] || "pending";
    },

    getJoinRequestStatus(refId) {
      return cache.joinRequestStatuses[refId] || "pending";
    },

    getTeamInviteStatus(refId) {
      return cache.teamInviteStatuses[refId] || "pending";
    },

    async submitBugReport({ category, description }) {
      const text = String(description || "").trim();
      if (!text) return { ok: false, error: "Please describe the bug you noticed." };
      return rpc("rpc_submit_bug_report", {
        p_token: getToken(),
        p_category: category || "General",
        p_description: text
      });
    }
  };

  window.Store = Store;
})();
