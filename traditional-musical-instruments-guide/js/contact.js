// Traditional Musical Instruments Guide — Contact Form Validation

(function () {
  const form = document.getElementById("contact-form");
  const successMessage = document.getElementById("contact-success");
  const submitBtn = document.getElementById("contact-submit");

  const fields = {
    name: document.getElementById("contact-name"),
    email: document.getElementById("contact-email"),
    subject: document.getElementById("contact-subject"),
    message: document.getElementById("contact-message"),
  };

  const errors = {
    name: document.getElementById("name-error"),
    email: document.getElementById("email-error"),
    message: document.getElementById("message-error"),
  };

  const state = {
    name: false,
    email: false,
    message: false,
  };

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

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

  function validateName() {
    const value = fields.name.value.trim();
    showError("name", value.length < 2);
  }

  function validateEmail() {
    const value = fields.email.value.trim();
    showError("email", !isValidEmail(value));
  }

  function validateMessage() {
    const value = fields.message.value.trim();
    showError("message", value.length < 10);
  }

  function updateSubmitButton() {
    submitBtn.disabled = !(state.name && state.email && state.message);
  }

  fields.name.addEventListener("input", validateName);
  fields.name.addEventListener("blur", validateName);

  fields.email.addEventListener("input", validateEmail);
  fields.email.addEventListener("blur", validateEmail);

  fields.message.addEventListener("input", validateMessage);
  fields.message.addEventListener("blur", validateMessage);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    validateName();
    validateEmail();
    validateMessage();

    if (state.name && state.email && state.message) {
      const originalText = submitBtn.textContent;
      submitBtn.textContent = "Sending…";
      submitBtn.disabled = true;

      setTimeout(function () {
        form.style.display = "none";
        successMessage.classList.add("visible");
      }, 800);
    }
  });

  updateSubmitButton();
})();
