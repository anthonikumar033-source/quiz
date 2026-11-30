const questions = [
  {
    question: "Which keyword is used by default in modern JavaScript when a variable will not be reassigned?",
    options: ["var", "let", "const", "static"],
    answer: 2
  },
  {
    question: "What does `typeof null` return in JavaScript?",
    options: ["'null'", "'undefined'", "'object'", "'boolean'"],
    answer: 2
  },
  {
    question: "Which array method creates a new array by transforming every element?",
    options: ["filter()", "map()", "reduce()", "forEach()"],
    answer: 1
  },
  {
    question: "Which operator returns the right-hand operand only when the left-hand side is null or undefined?",
    options: ["||", "&&", "??", "==="],
    answer: 2
  },
  {
    question: "Which storage type persists data in the browser even after the tab is closed?",
    options: ["sessionStorage", "localStorage", "Memory Cache", "Window Object"],
    answer: 1
  },
  {
    question: "In the JavaScript Event Loop, which runs first after synchronous code finishes?",
    options: ["setTimeout callbacks", "Microtasks (Promises)", "DOM click events", "setInterval timers"],
    answer: 1
  },
  {
    question: "Which HTTP method is typically used in a REST API to partially update an existing record?",
    options: ["GET", "POST", "PATCH", "DELETE"],
    answer: 2
  },
  {
    question: "Which method converts a JavaScript object into a JSON string?",
    options: ["JSON.parse()", "JSON.stringify()", "Object.entries()", "toString()"],
    answer: 1
  }
];

let currentIndex = 0;
let score = 0;
let answered = false;

const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const scoreBadge = document.getElementById("score-badge");
const questionCounter = document.getElementById("question-counter");
const progressPercent = document.getElementById("progress-percent");
const progressBar = document.getElementById("progress-bar");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const feedbackText = document.getElementById("feedback-text");
const nextBtn = document.getElementById("next-btn");
const finalScoreText = document.getElementById("final-score-text");
const performanceMsg = document.getElementById("performance-msg");
const restartBtn = document.getElementById("restart-btn");

function loadQuestion() {
  answered = false;
  feedbackText.textContent = "";
  nextBtn.classList.add("hidden");

  const currentQ = questions[currentIndex];
  const progress = Math.round((currentIndex / questions.length) * 100);

  questionCounter.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
  progressPercent.textContent = `${progress}%`;
  progressBar.style.width = `${progress}%`;
  questionText.textContent = currentQ.question;

  optionsContainer.innerHTML = "";

  currentQ.options.forEach((optionText, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = optionText;
    button.className =
      "w-full text-left px-4 py-3 rounded-xl border border-slate-600 bg-slate-700/50 hover:bg-slate-700 transition font-medium cursor-pointer";
    button.addEventListener("click", () => handleAnswer(index, button));
    optionsContainer.appendChild(button);
  });
}

function handleAnswer(selectedIndex, selectedButton) {
  if (answered) return;
  answered = true;

  const correctIndex = questions[currentIndex].answer;
  const allButtons = optionsContainer.querySelectorAll("button");

  allButtons.forEach((btn, idx) => {
    btn.disabled = true;
    btn.classList.remove("hover:bg-slate-700", "cursor-pointer");

    if (idx === correctIndex) {
      btn.classList.remove("border-slate-600", "bg-slate-700/50");
      btn.classList.add("border-emerald-500", "bg-emerald-500/20", "text-emerald-300");
    }
  });

  if (selectedIndex === correctIndex) {
    score++;
    scoreBadge.textContent = `Score: ${score}`;
    feedbackText.textContent = "Correct!";
    feedbackText.className = "text-sm font-semibold text-emerald-400";
  } else {
    selectedButton.classList.remove("border-slate-600", "bg-slate-700/50");
    selectedButton.classList.add("border-rose-500", "bg-rose-500/20", "text-rose-300");
    feedbackText.textContent = "Incorrect!";
    feedbackText.className = "text-sm font-semibold text-rose-400";
  }

  nextBtn.textContent =
    currentIndex === questions.length - 1 ? "See Results" : "Next Question →";
  nextBtn.classList.remove("hidden");
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
});

function showResults() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  progressBar.style.width = "100%";

  const percentage = Math.round((score / questions.length) * 100);
  finalScoreText.textContent = `You scored ${score} out of ${questions.length} (${percentage}%)`;

  if (percentage >= 80) {
    performanceMsg.textContent = "Excellent work! You have a strong grasp of JavaScript and MERN basics.";
  } else if (percentage >= 50) {
    performanceMsg.textContent = "Good effort! Review a few concepts and try again to hit 100%.";
  } else {
    performanceMsg.textContent = "Keep practicing! Revisit the study guide modules and retake the quiz.";
  }
}

restartBtn.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  scoreBadge.textContent = "Score: 0";
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  loadQuestion();
});

loadQuestion();