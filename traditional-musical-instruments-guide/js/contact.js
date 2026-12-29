// Traditional Musical Instruments Guide — Contact Form Validation

(function () {
  const form = document.getElementById("contact-form");
  const successMessage = document.getElementById("contact-success");
  const submitBtn = document.getElementById("contact-submit");

  const fields = {
    name: document.getElementById("contact-name"),
    email: document.getElementById("contact-email"),
    subject: document.getElementById("contact-subject"),
    color: document.getElementById("contact-color"),
    message: document.getElementById("contact-message"),
  };

  const errors = {
    name: document.getElementById("name-error"),
    email: document.getElementById("email-error"),
    message: document.getElementById("message-error"),
  };

  const colorPreview = document.getElementById("color-preview");

  const state = {
    name: false,
    email: false,
    message: false,
    color: "#7c3aed",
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
    // Apply selected color to submit button
    submitBtn.style.backgroundColor = state.color;
    submitBtn.style.borderColor = state.color;
  }

  function updateColorPreview(color) {
    colorPreview.style.backgroundColor = color;
    // Adjust text color for contrast
    const rgb = parseInt(color.slice(1), 16);
    const r = (rgb >> 16) & 0xff;
    const g = (rgb >> 8) & 0xff;
    const b = (rgb >> 0) & 0xff;
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    colorPreview.style.color = luminance > 0.5 ? "#000" : "#fff";
  }

  fields.name.addEventListener("input", validateName);
  fields.name.addEventListener("blur", validateName);

  fields.email.addEventListener("input", validateEmail);
  fields.email.addEventListener("blur", validateEmail);

  fields.message.addEventListener("input", validateMessage);
  fields.message.addEventListener("blur", validateMessage);

  // Color picker handling
  fields.color.addEventListener("input", function () {
    const color = this.value;
    state.color = color;
    updateColorPreview(color);
    updateSubmitButton();
  });

  // Initialize color preview
  updateColorPreview(state.color);
  updateSubmitButton();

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
})();
