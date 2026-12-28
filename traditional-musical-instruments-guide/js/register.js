// Traditional Musical Instruments Guide — Registration Validation

(function () {
  const form = document.getElementById("register-form");
  const successMessage = document.getElementById("success-message");

  // Form fields
  const fields = {
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    password: document.getElementById("password"),
    confirmPassword: document.getElementById("confirm-password"),
  };

  // Error message elements
  const errors = {
    name: document.getElementById("name-error"),
    email: document.getElementById("email-error"),
    password: document.getElementById("password-error"),
    confirmPassword: document.getElementById("confirm-password-error"),
  };

  // Password requirement indicators
  const reqLength = document.getElementById("req-length");
  const reqUppercase = document.getElementById("req-uppercase");
  const reqNumber = document.getElementById("req-number");

  // Validation state
  const state = {
    name: false,
    email: false,
    password: false,
    confirmPassword: false,
  };

  // ---------- Helpers ----------
  function showError(field, show) {
    const input = fields[field];
    const errorEl = errors[field];
    if (!input || !errorEl) return;

    if (show) {
      input.classList.add("error");
      errorEl.classList.add("visible");
      state[field] = false;
    } else {
      input.classList.remove("error");
      errorEl.classList.remove("visible");
      state[field] = true;
    }
  }

  function isValidEmail(email) {
    // Basic email regex
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function checkPasswordRequirements(password) {
    const lengthOk = password.length >= 8;
    const uppercaseOk = /[A-Z]/.test(password);
    const numberOk = /[0-9]/.test(password);

    toggleReq(reqLength, lengthOk);
    toggleReq(reqUppercase, uppercaseOk);
    toggleReq(reqNumber, numberOk);

    return lengthOk && uppercaseOk && numberOk;
  }

  function toggleReq(el, valid) {
    if (!el) return;
    if (valid) {
      el.classList.remove("invalid");
      el.classList.add("valid");
    } else {
      el.classList.remove("valid");
      el.classList.add("invalid");
    }
  }

  function updateSubmitButton() {
    const btn = document.getElementById("register-btn");
    const allValid =
      state.name && state.email && state.password && state.confirmPassword;
    btn.disabled = !allValid;
  }

  // ---------- Field Validators ----------
  function validateName() {
    const value = fields.name.value.trim();
    if (value.length < 2) {
      showError("name", true);
    } else {
      showError("name", false);
    }
    updateSubmitButton();
  }

  function validateEmail() {
    const value = fields.email.value.trim();
    if (!isValidEmail(value)) {
      showError("email", true);
    } else {
      showError("email", false);
    }
    updateSubmitButton();
  }

  function validatePassword() {
    const value = fields.password.value;
    const reqOk = checkPasswordRequirements(value);
    if (!reqOk) {
      showError("password", true);
    } else {
      showError("password", false);
    }
    // Re-validate confirm password since it depends on password
    validateConfirmPassword();
    updateSubmitButton();
  }

  function validateConfirmPassword() {
    const password = fields.password.value;
    const confirm = fields.confirmPassword.value;
    if (confirm.length === 0) {
      // Don't show error if empty, just mark invalid state
      showError("confirmPassword", true);
    } else if (password !== confirm) {
      showError("confirmPassword", true);
    } else {
      showError("confirmPassword", false);
    }
    updateSubmitButton();
  }

  // ---------- Event Listeners ----------
  fields.name.addEventListener("input", validateName);
  fields.name.addEventListener("blur", validateName);

  fields.email.addEventListener("input", validateEmail);
  fields.email.addEventListener("blur", validateEmail);

  fields.password.addEventListener("input", validatePassword);
  fields.password.addEventListener("blur", validatePassword);

  fields.confirmPassword.addEventListener("input", validateConfirmPassword);
  fields.confirmPassword.addEventListener("blur", validateConfirmPassword);

  // Toggle password visibility
  document.getElementById("toggle-password").addEventListener("click", function () {
    togglePasswordVisibility(fields.password, this);
  });

  document.getElementById("toggle-confirm-password").addEventListener("click", function () {
    togglePasswordVisibility(fields.confirmPassword, this);
  });

  function togglePasswordVisibility(input, btn) {
    const isPassword = input.type === "password";
    input.type = isPassword ? "text" : "password";
    btn.textContent = isPassword ? "🙈" : "👁️";
    btn.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
  }

  // ---------- Form Submit ----------
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Run all validations one final time
    validateName();
    validateEmail();
    validatePassword();
    validateConfirmPassword();

    if (
      state.name &&
      state.email &&
      state.password &&
      state.confirmPassword
    ) {
      // Simulate successful registration
      const btn = document.getElementById("register-btn");
      const originalText = btn.textContent;
      btn.textContent = "Creating account…";
      btn.disabled = true;

      setTimeout(function () {
        form.style.display = "none";
        successMessage.classList.add("visible");
      }, 800);
    }
  });

  // Initialize button state
  updateSubmitButton();
})();
