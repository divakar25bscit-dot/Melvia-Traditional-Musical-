// Traditional Musical Instruments Guide — Interactive Quiz Logic

(function () {
  const INSTRUMENTS = window.INSTRUMENTS || [];

  // ---------- Quiz Questions ----------
  const QUIZ_QUESTIONS = [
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
      question: "What do West African griots use the kora for?",
      options: ["Dance music", "Storytelling and history", "Military signals", "Children's songs"],
      correct: 1,
      explanation: "Griots are hereditary storytellers who use the kora to preserve history, genealogy, and praise songs.",
    },
    {
      question: "Which instrument is central to Indonesian gamelan ensembles?",
      options: ["Sitar", "Metallophone", "Bagpipes", "Accordion"],
      correct: 1,
      explanation: "Gamelan ensembles use bronze metallophones and gongs in interlocking patterns.",
    },
    {
      question: "The Armenian duduk is made primarily from what wood?",
      options: ["Oak", "Apricot", "Cedar", "Maple"],
      correct: 1,
      explanation: "The duduk is traditionally made from aged apricot wood, giving it its warm, mellow tone.",
    },
    {
      question: "Which of these is NOT a percussion instrument?",
      options: ["Tabla", "Mridangam", "Erhu", "Darbuka"],
      correct: 2,
      explanation: "The erhu is a bowed string instrument, while tabla, mridangam, and darbuka are all percussion (membranophones).",
    },
    {
      question: "Which South Indian drum forms the rhythmic foundation of Carnatic music?",
      options: ["Tabla", "Mridangam", "Djembe", "Dar"],
      correct: 1,
      explanation: "The mridangam is the primary percussion instrument of Carnatic classical music from South India.",
    },
    {
      question: "What makes the talking drum 'talk'?",
      options: ["Electronic modification", "Squeezing tension cords", "Special drumsticks", "Multiple drumheads"],
      correct: 1,
      explanation: "By squeezing the leather tension cords under the arm, the player changes the drum's pitch to mimic speech tones.",
    },
    {
      question: "Which instrument is associated with the Hindu goddess Saraswati?",
      options: ["Tabla", "Veena", "Bansuri", "Nadaswaram"],
      correct: 1,
      explanation: "The veena is closely associated with Saraswati, the Hindu goddess of knowledge, music, and the arts.",
    },
    {
      question: "Which country is the balalaika traditionally from?",
      options: ["Russia", "Spain", "Japan", "Brazil"],
      correct: 0,
      explanation: "The balalaika is a triangular-bodied, three-stringed lute that is a symbol of Russian folk music.",
    },
  ];

  const TOTAL_QUESTIONS = QUIZ_QUESTIONS.length;

  // ---------- Quiz State ----------
  const state = {
    currentQuestion: 0,
    answers: [], // array of { questionIndex, selectedIndex, correct }
    score: 0,
    completed: false,
    favorites: new Set(JSON.parse(localStorage.getItem("tmi_favorites") || "[]")),
  };

  // ---------- DOM Elements ----------
  const els = {
    favBtn: document.getElementById("fav-btn"),
    favCount: document.getElementById("fav-count"),

    // Progress
    quizProgress: document.getElementById("quiz-progress"),

    // Screens
    quizStart: document.getElementById("quiz-start"),
    quizResults: document.getElementById("quiz-results"),

    // Buttons
    btnStartQuiz: document.getElementById("btn-start-quiz"),
    btnRestartQuiz: document.getElementById("btn-restart-quiz"),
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

  function escapeHtml(text) {
    if (!text) return "";
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  // ---------- Progress Bar ----------
  function renderProgress() {
    if (!els.quizProgress) return;
    els.quizProgress.innerHTML = "";
    for (let i = 0; i < TOTAL_QUESTIONS; i++) {
      const step = document.createElement("div");
      step.className = "progress-step";
      if (i < state.currentQuestion) {
        step.classList.add("completed");
      } else if (i === state.currentQuestion) {
        step.classList.add("active");
      }
      els.quizProgress.appendChild(step);
    }
  }

  // ---------- Screen Management ----------
  function showScreen(screenId) {
    document.querySelectorAll(".quiz-screen").forEach((screen) => {
      screen.classList.remove("active");
    });
    const target = document.getElementById(screenId);
    if (target) {
      target.classList.add("active");
    }
  }

  // ---------- Start Quiz ----------
  function startQuiz() {
    state.currentQuestion = 0;
    state.answers = [];
    state.score = 0;
    state.completed = false;
    renderProgress();
    showScreen("quiz-question-0");
  }

  // ---------- Render Question ----------
  function renderQuestion(index) {
    const q = QUIZ_QUESTIONS[index];
    const screenId = `quiz-question-${index}`;
    let screen = document.getElementById(screenId);

    if (!screen) {
      screen = document.createElement("div");
      screen.className = "quiz-screen";
      screen.id = screenId;
      screen.innerHTML = `
        <div class="quiz-question">
          <span class="quiz-question-number">Question ${index + 1} of ${TOTAL_QUESTIONS}</span>
          ${escapeHtml(q.question)}
        </div>
        <div class="quiz-options" id="options-${index}">
          <!-- Options injected by JS -->
        </div>
        <div class="quiz-controls" style="margin-top: auto;">
          <button class="btn-quiz btn-next" id="btn-next-${index}" disabled>Next Question</button>
        </div>
      `;
      document.querySelector(".quiz-container").insertBefore(screen, document.getElementById("quiz-results"));

      // Option buttons
      const optionsContainer = screen.querySelector(`#options-${index}`);
      q.options.forEach((option, optIndex) => {
        const label = document.createElement("label");
        label.className = "quiz-option";
        label.innerHTML = `
          <input type="radio" name="quiz-answer-${index}" value="${optIndex}" />
          <span>${escapeHtml(option)}</span>
        `;
        label.addEventListener("click", () => handleOptionSelect(index, optIndex));
        optionsContainer.appendChild(label);
      });

      // Next button
      const nextBtn = screen.querySelector(`#btn-next-${index}`);
      nextBtn.addEventListener("click", () => handleNext(index));
    }

    showScreen(screenId);
    renderProgress();
  }

  function handleOptionSelect(questionIndex, optionIndex) {
    // Mark selected
    const screen = document.getElementById(`quiz-question-${questionIndex}`);
    const options = screen.querySelectorAll(".quiz-option");
    options.forEach((opt) => opt.classList.remove("selected"));
    options[optionIndex].classList.add("selected");

    // Enable next button
    const nextBtn = screen.querySelector(`#btn-next-${questionIndex}`);
    nextBtn.disabled = false;

    // Store answer
    const existing = state.answers.find((a) => a.questionIndex === questionIndex);
    if (existing) {
      existing.selectedIndex = optionIndex;
    } else {
      state.answers.push({ questionIndex, selectedIndex: optionIndex });
    }
  }

  function handleNext(questionIndex) {
    const q = QUIZ_QUESTIONS[questionIndex];
    const answer = state.answers.find((a) => a.questionIndex === questionIndex);
    const isCorrect = answer.selectedIndex === q.correct;

    if (isCorrect) {
      state.score++;
    }

    // Mark visual feedback
    const screen = document.getElementById(`quiz-question-${questionIndex}`);
    const options = screen.querySelectorAll(".quiz-option");
    options.forEach((opt, idx) => {
      opt.classList.remove("selected");
      if (idx === q.correct) {
        opt.classList.add("correct");
      } else if (idx === answer.selectedIndex) {
        opt.classList.add("wrong");
      }
      opt.querySelector("input").disabled = true;
    });

    // Disable next button temporarily then advance
    const nextBtn = screen.querySelector(`#btn-next-${questionIndex}`);
    nextBtn.disabled = true;
    nextBtn.textContent = "Next Question";

    setTimeout(() => {
      if (questionIndex + 1 < TOTAL_QUESTIONS) {
        state.currentQuestion = questionIndex + 1;
        renderQuestion(state.currentQuestion);
      } else {
        showResults();
      }
    }, 1500);
  }

  // ---------- Results ----------
  function showResults() {
    state.completed = true;
    const correctCount = state.score;
    const wrongCount = TOTAL_QUESTIONS - correctCount;
    const percent = Math.round((correctCount / TOTAL_QUESTIONS) * 100);

    // Update DOM
    document.getElementById("quiz-score-value").textContent = correctCount;
    document.getElementById("quiz-stat-correct").textContent = correctCount;
    document.getElementById("quiz-stat-wrong").textContent = wrongCount;
    document.getElementById("quiz-stat-percent").textContent = `${percent}%`;

    // Title and message
    const titleEl = document.getElementById("quiz-results-title");
    const messageEl = document.getElementById("quiz-results-message");

    if (percent >= 80) {
      titleEl.textContent = "Instrument Expert! 🏆";
      messageEl.textContent = "You really know your traditional instruments! Impressive knowledge of global musical heritage.";
    } else if (percent >= 60) {
      titleEl.textContent = "Good Knowledge! 👍";
      messageEl.textContent = "You have a solid understanding of traditional instruments. Keep exploring to learn more!";
    } else if (percent >= 40) {
      titleEl.textContent = "Getting There! 📚";
      messageEl.textContent = "You're on your way! Visit the Learning Center to expand your instrument knowledge.";
    } else {
      titleEl.textContent = "Beginner 🌱";
      messageEl.textContent = "Everyone starts somewhere! Check out the Learning Center to discover traditional instruments.";
    }

    // Build review
    const reviewContainer = document.getElementById("quiz-review");
    reviewContainer.innerHTML = "";
    QUIZ_QUESTIONS.forEach((q, idx) => {
      const answer = state.answers.find((a) => a.questionIndex === idx);
      const isCorrect = answer.selectedIndex === q.correct;

      const item = document.createElement("div");
      item.className = `review-item ${isCorrect ? "correct" : "wrong"}`;
      item.innerHTML = `
        <span class="review-icon">${isCorrect ? "✅" : "❌"}</span>
        <div class="review-content">
          <div class="review-question">${escapeHtml(q.question)}</div>
          <div class="review-answer">
            ${isCorrect ? "" : `<span class="review-user-answer">Your answer: ${escapeHtml(q.options[answer.selectedIndex])}</span> `}
            <span class="review-correct">Correct answer: ${escapeHtml(q.options[q.correct])}</span>
          </div>
          <div style="margin-top: 0.5rem; font-size: 0.85rem; color: var(--color-text-muted);">${escapeHtml(q.explanation)}</div>
        </div>
      `;
      reviewContainer.appendChild(item);
    });

    renderProgress();
    showScreen("quiz-results");
  }

  // ---------- Restart ----------
  function restartQuiz() {
    state.currentQuestion = 0;
    state.answers = [];
    state.score = 0;
    state.completed = false;
    renderProgress();
    showScreen("quiz-start");
  }

  // ---------- Event Listeners ----------
  if (els.btnStartQuiz) {
    els.btnStartQuiz.addEventListener("click", startQuiz);
  }

  if (els.btnRestartQuiz) {
    els.btnRestartQuiz.addEventListener("click", restartQuiz);
  }

  // ---------- Init ----------
  document.addEventListener("DOMContentLoaded", () => {
    updateFavBadge();
    renderProgress();

    // Update start button text with total questions
    const startBtnText = els.btnStartQuiz.querySelector("span");
    if (startBtnText) {
      startBtnText.textContent = `Start Quiz (${TOTAL_QUESTIONS} questions)`;
    }

    // Initialize question screens
    QUIZ_QUESTIONS.forEach((_, index) => {
      renderQuestion(index);
    });

    // Hide all question screens initially (only start should show)
    QUIZ_QUESTIONS.forEach((_, index) => {
      const screen = document.getElementById(`quiz-question-${index}`);
      if (screen && screen !== document.getElementById("quiz-start")) {
        screen.classList.remove("active");
      }
    });
  });
})();
