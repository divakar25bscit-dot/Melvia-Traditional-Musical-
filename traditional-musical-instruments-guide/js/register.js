// Traditional Musical Instruments Guide — Registration Validation

(function () {
  const dbAuth = window.dbAuth;

  const form = document.getElementById("register-form");
  const successMessage = document.getElementById("success-message");

  const fields = {
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    password: document.getElementById("password"),
    confirmPassword: document.getElementById("confirm-password"),
  };

  const errors = {
    name: document.getElementById("name-error"),
    email: document.getElementById("email-error"),
    password: document.getElementById("password-error"),
    confirmPassword: document.getElementById("confirm-password-error"),
  };

  const reqLength = document.getElementById("req-length");
  const reqUppercase = document.getElementById("req-uppercase");
  const reqNumber = document.getElementById("req-number");

  const state = {
    name: false,
    email: false,
    password: false,
    confirmPassword: false,
  };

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
    updateSubmitButton();
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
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
    const allValid = state.name && state.email && state.password && state.confirmPassword;
    btn.disabled = !allValid;
  }

  function validateName() {
    const value = fields.name.value.trim();
    showError("name", value.length < 2);
  }

  function validateEmail() {
    const value = fields.email.value.trim();
    showError("email", !isValidEmail(value));
  }

  function validatePassword() {
    const value = fields.password.value;
    const reqOk = checkPasswordRequirements(value);
    showError("password", !reqOk);
    validateConfirmPassword();
    updateSubmitButton();
  }

  function validateConfirmPassword() {
    const password = fields.password.value;
    const confirm = fields.confirmPassword.value;
    if (confirm.length === 0) {
      showError("confirmPassword", true);
    } else if (password !== confirm) {
      showError("confirmPassword", true);
    } else {
      showError("confirmPassword", false);
    }
    updateSubmitButton();
  }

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

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    validateName();
    validateEmail();
    validatePassword();
    validateConfirmPassword();

    if (state.name && state.email && state.password && state.confirmPassword) {
      const btn = document.getElementById("register-btn");
      const originalText = btn.textContent;
      btn.textContent = "Creating account…";
      btn.disabled = true;

      try {
        await dbAuth.register({
          name: fields.name.value.trim(),
          email: fields.email.value.trim(),
          password: fields.password.value,
        });
        form.style.display = "none";
        successMessage.classList.add("visible");
      } catch (err) {
        btn.textContent = originalText;
        btn.disabled = false;
        alert(err.message);
      }
    }
  });

  updateSubmitButton();
})();
