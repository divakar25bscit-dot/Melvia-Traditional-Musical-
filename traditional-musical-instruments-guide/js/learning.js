// Traditional Musical Instruments Guide — Learning Center Logic

(function () {
  const INSTRUMENTS = window.INSTRUMENTS || [];
  const state = {
    favorites: new Set(JSON.parse(localStorage.getItem("tmi_favorites") || "[]")),
    currentTab: "facts",
    quizScore: 0,
    quizAnswered: false,
  };

  const els = {
    favBtn: document.getElementById("fav-btn"),
    favCount: document.getElementById("fav-count"),
  };

  // ---------- Helpers ----------
  function updateFavBadge() {
    const count = state.favorites.size;
    if (els.favCount) {
      els.favCount.textContent = count;
      els.favCount.style.display = count > 0 ? "block" : "none";
    }
    if (els.favBtn) {
      els.favBtn.setAttribute("aria-label", `View favorites (${count})`);
      els.favBtn.setAttribute("title", `View favorites (${count})`);
    }
  }

  // ---------- Tab switching ----------
  function showTab(tabId) {
    // Hide all tab panels
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.remove("active");
    });
    // Deactivate all tab buttons
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.classList.remove("active");
    });

    // Show selected tab
    const target = document.getElementById(`tab-${tabId}`);
    if (target) {
      target.classList.add("active");
    }
    const btn = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
    if (btn) {
      btn.classList.add("active");
    }

    state.currentTab = tabId;
  }

  // ---------- Quiz ----------
  const quizQuestions = [
    {
      question: "Which category does the djembe belong to?",
      options: ["Idiophone", "Membranophone", "Chordophone", "Aerophone"],
      correct: 1,
      explanation: "The djembe is a membranophone — it produces sound through a stretched membrane (skin) vibrating when struck.",
    },
    {
      question: "Which instrument family does the sitar belong to?",
      options: ["Wind", "Percussion", "String", "Keyboard"],
      correct: 2,
      explanation: "The sitar is a string instrument (chordophone) with vibrating strings that are plucked.",
    },
    {
      question: "What is the oldest known musical instrument?",
      options: ["Drum", "Flute", "Harp", "Lute"],
      correct: 1,
      explanation: "A bone flute found in Hohle Fels cave, Germany, dates back over 40,000 years.",
    },
    {
      question: "Which region is the didgeridoo from?",
      options: ["South America", "Africa", "Australia", "India"],
      correct: 2,
      explanation: "The didgeridoo originated with Aboriginal Australians in northern Australia.",
    },
    {
      question: "What do griots use the kora for?",
      options: ["Dance music", "Storytelling and history", "Military signals", "Children's songs"],
      correct: 1,
      explanation: "Griots are hereditary West African storytellers who use the kora to preserve history, genealogy, and praise songs.",
    },
  ];

  let currentQuestionIndex = 0;

  function renderQuiz() {
    const questionEl = document.getElementById("quiz-question");
    const optionsEl = document.getElementById("quiz-options");
    const feedbackEl = document.getElementById("quiz-feedback");

    if (!questionEl || !optionsEl) return;

    const q = quizQuestions[currentQuestionIndex];
    questionEl.textContent = q.question;
    optionsEl.innerHTML = "";
    feedbackEl.textContent = "";
    state.quizAnswered = false;

    q.options.forEach((option, index) => {
      const label = document.createElement("label");
      label.className = "quiz-option";
      label.innerHTML = `
        <input type="radio" name="quiz-answer" value="${index}" />
        <span>${option}</span>
      `;
      label.addEventListener("click", () => handleQuizAnswer(index));
      optionsEl.appendChild(label);
    });
  }

  function handleQuizAnswer(selectedIndex) {
    if (state.quizAnswered) return;
    state.quizAnswered = true;

    const q = quizQuestions[currentQuestionIndex];
    const feedbackEl = document.getElementById("quiz-feedback");
    const options = document.querySelectorAll(".quiz-option input");

    options.forEach((input, index) => {
      const label = input.parentElement;
      if (index === q.correct) {
        label.style.background = "rgba(16, 185, 129, 0.2)";
        label.style.borderColor = "rgba(16, 185, 129, 0.4)";
      }
      if (index === selectedIndex && index !== q.correct) {
        label.style.background = "rgba(239, 68, 68, 0.2)";
        label.style.borderColor = "rgba(239, 68, 68, 0.4)";
      }
      input.disabled = true;
    });

    if (selectedIndex === q.correct) {
      state.quizScore++;
      feedbackEl.textContent = "Correct! " + q.explanation;
      feedbackEl.style.color = "#10b981";
    } else {
      feedbackEl.textContent = "Incorrect. " + q.explanation;
      feedbackEl.style.color = "#ef4444";
    }

    // Auto-advance after delay
    setTimeout(() => {
      currentQuestionIndex++;
      if (currentQuestionIndex >= quizQuestions.length) {
        questionEl.textContent = `Quiz Complete! You scored ${state.quizScore} out of ${quizQuestions.length}.`;
        optionsEl.innerHTML = "";
        feedbackEl.textContent = "";
        currentQuestionIndex = 0;
        state.quizScore = 0;
      } else {
        renderQuiz();
      }
    }, 3000);
  }

  // ---------- Init ----------
  document.addEventListener("DOMContentLoaded", () => {
    updateFavBadge();

    // Tab switching
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        showTab(btn.getAttribute("data-tab"));
      });
    });

    // Initialize quiz
    renderQuiz();
  });
})();
