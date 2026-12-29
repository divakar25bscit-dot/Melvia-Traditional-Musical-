// Traditional Musical Instruments Guide — Authentication Module

(function () {
  const db = window.db;

  const state = {
    currentUser: null,
    sessionId: null,
    isInitialized: false,
  };

  // ---------- DOM Elements (cached on demand) ----------
  function getEls() {
    return {
      loginForm: document.getElementById("login-form"),
      registerForm: document.getElementById("register-form"),
      contactForm: document.getElementById("contact-form"),
      loginEmail: document.getElementById("email"),
      loginPassword: document.getElementById("password"),
      registerName: document.getElementById("name"),
      registerEmail: document.getElementById("email"),
      registerPassword: document.getElementById("password"),
      registerConfirm: document.getElementById("confirm-password"),
      userNav: document.getElementById("user-nav"),
      guestNav: document.getElementById("guest-nav"),
      userNameDisplay: document.getElementById("user-name"),
      logoutBtn: document.getElementById("logout-btn"),
      adminLink: document.getElementById("admin-link"),
    };
  }

  // ---------- Init ----------
  document.addEventListener("DOMContentLoaded", async () => {
    await initAuth();
  });

  async function initAuth() {
    // Check for existing session
    const sessionId = localStorage.getItem("tmi_session_id");
    if (sessionId) {
      try {
        const user = await db.getCurrentUser(sessionId);
        if (user) {
          state.currentUser = user;
          state.sessionId = sessionId;
          state.isInitialized = true;
          updateUI();
        } else {
          localStorage.removeItem("tmi_session_id");
        }
      } catch (e) {
        console.warn("Session check failed", e);
        localStorage.removeItem("tmi_session_id");
      }
    }
    state.isInitialized = true;
  }

  // ---------- UI Updates ----------
  function updateUI() {
    const els = getEls();

    if (state.currentUser) {
      // Show user nav, hide guest nav
      if (els.userNav) els.userNav.style.display = "flex";
      if (els.guestNav) els.guestNav.style.display = "none";
      if (els.userNameDisplay) els.userNameDisplay.textContent = state.currentUser.name;

      // Show admin link for admins
      if (els.adminLink) {
        if (state.currentUser.role === "admin") {
          els.adminLink.style.display = "block";
        } else {
          els.adminLink.style.display = "none";
        }
      }

      // Hide login/register forms if present
      if (els.loginForm) els.loginForm.style.display = "none";
      if (els.registerForm) els.registerForm.style.display = "none";
    } else {
      // Show guest nav, hide user nav
      if (els.userNav) els.userNav.style.display = "none";
      if (els.guestNav) els.guestNav.style.display = "flex";
      if (els.adminLink) els.adminLink.style.display = "none";

      // Show login/register forms if present
      if (els.loginForm) els.loginForm.style.display = "block";
      if (els.registerForm) els.registerForm.style.display = "block";
    }
  }

  // ---------- Register ----------
  async function handleRegister(e) {
    e.preventDefault();
    const els = getEls();

    const name = els.registerName.value.trim();
    const email = els.registerEmail.value.trim();
    const password = els.registerPassword.value.trim();
    const confirm = els.registerConfirm.value.trim();

    if (!name || !email || !password || !confirm) {
      alert("Please fill in all fields");
      return;
    }
    if (password !== confirm) {
      alert("Passwords do not match");
      return;
    }
    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    try {
      const user = await db.register({ name, email, password });
      state.currentUser = user;
      updateUI();
      alert("Account created successfully!");
      window.location.href = "index.html";
    } catch (err) {
      alert(err.message);
    }
  }

  // ---------- Login ----------
  async function handleLogin(e) {
    e.preventDefault();
    const els = getEls();

    const email = els.loginEmail.value.trim();
    const password = els.loginPassword.value.trim();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      const { user, sessionId } = await db.login(email, password);
      state.currentUser = user;
      state.sessionId = sessionId;
      localStorage.setItem("tmi_session_id", sessionId);
      updateUI();
      window.location.href = "index.html";
    } catch (err) {
      alert(err.message);
    }
  }

  // ---------- Logout ----------
  async function handleLogout(e) {
    if (e) e.preventDefault();
    if (state.sessionId) {
      await db.logout(state.sessionId);
    }
    state.currentUser = null;
    state.sessionId = null;
    localStorage.removeItem("tmi_session_id");
    updateUI();
    window.location.href = "index.html";
  }

  // ---------- Expose Globally ----------
  window.dbAuth = {
    getCurrentUser: () => state.currentUser,
    getSessionId: () => state.sessionId,
    isAuthenticated: () => !!state.currentUser,
    isAdmin: () => state.currentUser && state.currentUser.role === "admin",
    login: handleLogin,
    register: handleRegister,
    logout: handleLogout,
    init: initAuth,
  };

  // Auto-init on load
  document.addEventListener("DOMContentLoaded", () => {
    initAuth();
  });
})();
