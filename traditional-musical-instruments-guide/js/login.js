// Traditional Musical Instruments Guide — Login Logic (using Database Auth)

(function () {
  const dbAuth = window.dbAuth;
  const db = window.db;

  const loginForm = document.getElementById("login-form");
  const loginEmail = document.getElementById("email");
  const loginPassword = document.getElementById("password");
  const loginBtn = document.getElementById("login-btn");
  const loginEmailError = document.getElementById("email-error");
  const loginPasswordError = document.getElementById("password-error");

  const state = { email: false, password: false };

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

  function showError(input, errorEl, show) {
    if (!input || !errorEl) return;
    if (show) {
      input.classList.add("error");
      errorEl.classList.add("visible");
    } else {
      input.classList.remove("error");
      errorEl.classList.remove("visible");
    }
  }

  function updateSubmitButton() {
    loginBtn.disabled = !(state.email && state.password);
  }

  function validateLoginEmail() {
    const valid = isValidEmail(loginEmail.value);
    showError(loginEmail, loginEmailError, !valid);
    state.email = valid;
    updateSubmitButton();
  }

  function validateLoginPassword() {
    const valid = loginPassword.value.trim().length > 0;
    showError(loginPassword, loginPasswordError, !valid);
    state.password = valid;
    updateSubmitButton();
  }

  loginEmail.addEventListener("input", validateLoginEmail);
  loginEmail.addEventListener("blur", validateLoginEmail);
  loginPassword.addEventListener("input", validateLoginPassword);
  loginPassword.addEventListener("blur", validateLoginPassword);

  // Toggle password visibility
  document.getElementById("toggle-password").addEventListener("click", function () {
    const isPassword = loginPassword.type === "password";
    loginPassword.type = isPassword ? "text" : "password";
    this.textContent = isPassword ? "🙈" : "👁️";
    this.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
  });

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    validateLoginEmail();
    validateLoginPassword();

    if (state.email && state.password) {
      loginBtn.textContent = "Signing in…";
      loginBtn.disabled = true;

      try {
        await dbAuth.login(loginEmail.value, loginPassword.value);
        window.location.href = "index.html";
      } catch (err) {
        loginBtn.textContent = "Log In";
        loginBtn.disabled = false;
        alert(err.message);
      }
    }
  });

  updateSubmitButton();
})();
