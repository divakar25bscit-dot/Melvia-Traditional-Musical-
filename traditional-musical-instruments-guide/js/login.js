// Traditional Musical Instruments Guide — Login & Forgot Password Logic

(function () {
  // ---------- Elements ----------
  const loginCard = document.getElementById("login-card");
  const forgotCard = document.getElementById("forgot-card");
  const successMessage = document.getElementById("success-message");

  // Login form fields
  const loginEmail = document.getElementById("email");
  const loginPassword = document.getElementById("password");
  const loginBtn = document.getElementById("login-btn");
  const loginForm = document.getElementById("login-form");

  // Login error elements
  const loginEmailError = document.getElementById("email-error");
  const loginPasswordError = document.getElementById("password-error");

  // Forgot form fields
  const forgotEmail = document.getElementById("forgot-email");
  const forgotBtn = document.getElementById("forgot-btn");
  const forgotForm = document.getElementById("forgot-form");
  const forgotEmailError = document.getElementById("forgot-email-error");

  // Links / buttons
  const forgotLink = document.getElementById("forgot-password-link");
  const backToLoginBtn = document.getElementById("back-to-login");
  const backToLoginLink = document.getElementById("back-to-login-link");

  // ---------- State ----------
  const loginState = { email: false, password: false };
  const forgotState = { email: false };

  // ---------- Helpers ----------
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

  function updateLoginButton() {
    loginBtn.disabled = !(loginState.email && loginState.password);
  }

  function updateForgotButton() {
    forgotBtn.disabled = !forgotState.email;
  }

  function switchPanel(toForgot) {
    if (toForgot) {
      loginCard.style.display = "none";
      forgotCard.style.display = "block";
      forgotCard.setAttribute("aria-hidden", "false");
      forgotEmail.focus();
    } else {
      forgotCard.style.display = "none";
      loginCard.style.display = "block";
      loginCard.setAttribute("aria-hidden", "false");
      loginEmail.focus();
    }
  }

  // ---------- Login Validation ----------
  function validateLoginEmail() {
    const valid = isValidEmail(loginEmail.value);
    showError(loginEmail, loginEmailError, !valid);
    loginState.email = valid;
    updateLoginButton();
  }

  function validateLoginPassword() {
    const valid = loginPassword.value.trim().length > 0;
    showError(loginPassword, loginPasswordError, !valid);
    loginState.password = valid;
    updateLoginButton();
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

  // ---------- Forgot Password Validation ----------
  function validateForgotEmail() {
    const valid = isValidEmail(forgotEmail.value);
    showError(forgotEmail, forgotEmailError, !valid);
    forgotState.email = valid;
    updateForgotButton();
  }

  forgotEmail.addEventListener("input", validateForgotEmail);
  forgotEmail.addEventListener("blur", validateForgotEmail);

  // ---------- Panel Switching ----------
  forgotLink.addEventListener("click", function (e) {
    e.preventDefault();
    switchPanel(true);
  });

  backToLoginBtn.addEventListener("click", function (e) {
    e.preventDefault();
    switchPanel(false);
  });

  backToLoginLink.addEventListener("click", function (e) {
    e.preventDefault();
    switchPanel(false);
  });

  // ---------- Form Submits ----------
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    validateLoginEmail();
    validateLoginPassword();

    if (loginState.email && loginState.password) {
      loginBtn.textContent = "Signing in…";
      loginBtn.disabled = true;

      setTimeout(function () {
        loginForm.style.display = "none";
        successMessage.classList.add("visible");
      }, 800);
    }
  });

  forgotForm.addEventListener("submit", function (e) {
    e.preventDefault();
    validateForgotEmail();

    if (forgotState.email) {
      forgotBtn.textContent = "Sending…";
      forgotBtn.disabled = true;

      setTimeout(function () {
        forgotForm.innerHTML = `
          <div class="success-message" style="margin-bottom:1.5rem; display:block;">
            <strong>Reset link sent!</strong> Check your inbox for instructions to reset your password.
          </div>
          <button class="btn-back" id="back-to-login-from-forgot">← Back to Login</button>
        `;
        document.getElementById("back-to-login-from-forgot").addEventListener("click", function (e) {
          e.preventDefault();
          switchPanel(false);
        });
      }, 800);
    }
  });

  // Initialize
  updateLoginButton();
  updateForgotButton();
})();
