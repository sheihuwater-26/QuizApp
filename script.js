// Sample quiz data: 30+ questions across multiple categories and difficulty levels.
// Each question includes a category, difficulty, prompt, answer choices, correct answer,
// and an explanation to help users learn after answering.
const questionBank = [
  {
    category: "General Knowledge",
    difficulty: "Easy",
    question: "What is the capital of Japan?",
    choices: ["Seoul", "Tokyo", "Kyoto", "Osaka"],
    correctAnswer: "Tokyo",
    explanation: "Tokyo is Japan's capital and the country's largest city."
  },
  {
    category: "General Knowledge",
    difficulty: "Easy",
    question: "Which planet is known as the Red Planet?",
    choices: ["Venus", "Mars", "Jupiter", "Mercury"],
    correctAnswer: "Mars",
    explanation: "Mars appears reddish because of iron oxide, or rust, on its surface."
  },
  {
    category: "General Knowledge",
    difficulty: "Easy",
    question: "How many sides does a hexagon have?",
    choices: ["Five", "Six", "Seven", "Eight"],
    correctAnswer: "Six",
    explanation: "A hexagon is a six-sided polygon."
  },
  {
    category: "General Knowledge",
    difficulty: "Medium",
    question: "Which language has the most native speakers in the world?",
    choices: ["English", "Spanish", "Mandarin Chinese", "Hindi"],
    correctAnswer: "Mandarin Chinese",
    explanation: "Mandarin Chinese has the largest number of native speakers worldwide."
  },
  {
    category: "General Knowledge",
    difficulty: "Medium",
    question: "What is the largest ocean on Earth?",
    choices: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
    correctAnswer: "Pacific Ocean",
    explanation: "The Pacific Ocean covers more area than all of Earth's land combined."
  },
  {
    category: "General Knowledge",
    difficulty: "Hard",
    question: "Which famous explorer reached the Americas in 1492?",
    choices: ["Vasco da Gama", "Christopher Columbus", "Ferdinand Magellan", "Leif Erikson"],
    correctAnswer: "Christopher Columbus",
    explanation: "Christopher Columbus' voyage in 1492 led to sustained contact between Europe and the Americas."
  },
  {
    category: "General Knowledge",
    difficulty: "Hard",
    question: "Which element has the chemical symbol Au?",
    choices: ["Silver", "Gold", "Argon", "Aluminum"],
    correctAnswer: "Gold",
    explanation: "Au comes from the Latin word 'aurum,' meaning gold."
  },
  {
    category: "Science",
    difficulty: "Easy",
    question: "What gas do plants absorb from the atmosphere?",
    choices: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
    correctAnswer: "Carbon dioxide",
    explanation: "Plants absorb carbon dioxide during photosynthesis and release oxygen."
  },
  {
    category: "Science",
    difficulty: "Easy",
    question: "What is the boiling point of water at sea level?",
    choices: ["90°C", "100°C", "110°C", "120°C"],
    correctAnswer: "100°C",
    explanation: "Water boils at 100°C under standard atmospheric pressure at sea level."
  },
  {
    category: "Science",
    difficulty: "Easy",
    question: "Which organ pumps blood through the body?",
    choices: ["Lungs", "Brain", "Liver", "Heart"],
    correctAnswer: "Heart",
    explanation: "The heart is the muscular organ responsible for pumping blood throughout the body."
  },
  {
    category: "Science",
    difficulty: "Medium",
    question: "What force pulls objects toward Earth?",
    choices: ["Magnetism", "Gravity", "Friction", "Tension"],
    correctAnswer: "Gravity",
    explanation: "Gravity is the force that attracts objects toward Earth and other large masses."
  },
  {
    category: "Science",
    difficulty: "Medium",
    question: "Which part of the cell contains genetic material?",
    choices: ["Membrane", "Nucleus", "Cytoplasm", "Ribosome"],
    correctAnswer: "Nucleus",
    explanation: "The nucleus stores most of the cell's DNA and controls cellular activities."
  },
  {
    category: "Science",
    difficulty: "Hard",
    question: "What is the chemical formula for table salt?",
    choices: ["NaCl", "KCl", "H2O", "CO2"],
    correctAnswer: "NaCl",
    explanation: "Table salt is sodium chloride, which has the formula NaCl."
  },
  {
    category: "Science",
    difficulty: "Hard",
    question: "Which scientist developed the laws of motion?",
    choices: ["Albert Einstein", "Isaac Newton", "Galileo Galilei", "Nikola Tesla"],
    correctAnswer: "Isaac Newton",
    explanation: "Isaac Newton formulated the three laws of motion and the law of universal gravitation."
  },
  {
    category: "Technology",
    difficulty: "Easy",
    question: "What does CPU stand for?",
    choices: ["Central Process Unit", "Central Processing Unit", "Computer Power Unit", "Central Program Utility"],
    correctAnswer: "Central Processing Unit",
    explanation: "CPU stands for Central Processing Unit, the main processor of a computer."
  },
  {
    category: "Technology",
    difficulty: "Easy",
    question: "Which company created the iPhone?",
    choices: ["Samsung", "Apple", "Google", "Microsoft"],
    correctAnswer: "Apple",
    explanation: "Apple developed and released the iPhone in 2007."
  },
  {
    category: "Technology",
    difficulty: "Easy",
    question: "What does HTML stand for?",
    choices: ["HyperText Markup Language", "HighText Machine Language", "Hyperlink and Text Markup Language", "Home Tool Markup Language"],
    correctAnswer: "HyperText Markup Language",
    explanation: "HTML is the standard markup language used to structure web pages."
  },
  {
    category: "Technology",
    difficulty: "Medium",
    question: "Which language is primarily used for styling web pages?",
    choices: ["Python", "CSS", "SQL", "C++"],
    correctAnswer: "CSS",
    explanation: "CSS controls the presentation and layout of web pages."
  },
  {
    category: "Technology",
    difficulty: "Medium",
    question: "What does RAM do in a computer?",
    choices: ["Stores data permanently", "Processes the CPU instructions", "Temporarily stores data for active tasks", "Controls the display"],
    correctAnswer: "Temporarily stores data for active tasks",
    explanation: "RAM allows the computer to access active data quickly while programs are running."
  },
  {
    category: "Technology",
    difficulty: "Hard",
    question: "Which protocol is used to secure communication over the web?",
    choices: ["HTTP", "FTP", "HTTPS", "SMTP"],
    correctAnswer: "HTTPS",
    explanation: "HTTPS encrypts data between browsers and servers using SSL/TLS."
  },
  {
    category: "Technology",
    difficulty: "Hard",
    question: "What is the main function of an operating system?",
    choices: ["Display advertisements", "Manage hardware and software resources", "Build websites", "Create spreadsheets"],
    correctAnswer: "Manage hardware and software resources",
    explanation: "An operating system allocates resources and provides a platform for applications to run."
  },
  {
    category: "History",
    difficulty: "Easy",
    question: "In which year did the first moon landing occur?",
    choices: ["1965", "1969", "1972", "1959"],
    correctAnswer: "1969",
    explanation: "Apollo 11 landed on the Moon in 1969 with Neil Armstrong and Buzz Aldrin."
  },
  {
    category: "History",
    difficulty: "Easy",
    question: "Who was the first president of the United States?",
    choices: ["Thomas Jefferson", "George Washington", "Abraham Lincoln", "John Adams"],
    correctAnswer: "George Washington",
    explanation: "George Washington served as the first U.S. president from 1789 to 1797."
  },
  {
    category: "History",
    difficulty: "Medium",
    question: "The Great Wall of China was primarily built to protect against invasions from which direction?",
    choices: ["South", "East", "North", "West"],
    correctAnswer: "North",
    explanation: "Much of the Great Wall was built to defend Chinese states from northern nomadic groups."
  },
  {
    category: "History",
    difficulty: "Medium",
    question: "Which ancient civilization built Machu Picchu?",
    choices: ["Romans", "Maya", "Inca", "Greeks"],
    correctAnswer: "Inca",
    explanation: "Machu Picchu was built by the Inca civilization in present-day Peru."
  },
  {
    category: "History",
    difficulty: "Hard",
    question: "Which empire was ruled by Julius Caesar?",
    choices: ["Roman Empire", "Ottoman Empire", "Byzantine Empire", "British Empire"],
    correctAnswer: "Roman Empire",
    explanation: "Julius Caesar was a Roman general and statesman who played a major role in the fall of the Roman Republic."
  },
  {
    category: "History",
    difficulty: "Hard",
    question: "The Berlin Wall fell in which year?",
    choices: ["1984", "1989", "1991", "1979"],
    correctAnswer: "1989",
    explanation: "The Berlin Wall fell in 1989, symbolizing the end of Cold War division in Europe."
  },
  {
    category: "Geography",
    difficulty: "Easy",
    question: "Which is the longest river in the world?",
    choices: ["Amazon River", "Nile River", "Yangtze River", "Mississippi River"],
    correctAnswer: "Amazon River",
    explanation: "The Amazon River is generally considered the longest river in the world by length."
  },
  {
    category: "Geography",
    difficulty: "Easy",
    question: "Which desert is the largest hot desert in the world?",
    choices: ["Gobi", "Kalahari", "Sahara", "Atacama"],
    correctAnswer: "Sahara",
    explanation: "The Sahara Desert in North Africa is the largest hot desert on Earth."
  },
  {
    category: "Geography",
    difficulty: "Medium",
    question: "What is the capital city of Canada?",
    choices: ["Toronto", "Vancouver", "Ottawa", "Montreal"],
    correctAnswer: "Ottawa",
    explanation: "Ottawa is the capital of Canada, even though Toronto is the largest city."
  },
  {
    category: "Geography",
    difficulty: "Medium",
    question: "Which country has the most natural lakes?",
    choices: ["Canada", "Russia", "United States", "Brazil"],
    correctAnswer: "Canada",
    explanation: "Canada contains a large share of the world's freshwater lakes."
  },
  {
    category: "Geography",
    difficulty: "Hard",
    question: "The Himalayas are located between which two countries?",
    choices: ["India and China", "Nepal and Tibet", "Pakistan and India", "Iran and Afghanistan"],
    correctAnswer: "India and China",
    explanation: "The Himalayas run across northern India and Nepal, forming a natural border with China."
  },
  {
    category: "Geography",
    difficulty: "Hard",
    question: "What is the smallest country in the world by area?",
    choices: ["Monaco", "San Marino", "Vatican City", "Liechtenstein"],
    correctAnswer: "Vatican City",
    explanation: "Vatican City is the smallest independent state in the world by area."
  },
  {
    category: "Sports",
    difficulty: "Easy",
    question: "How many players are on the field for one soccer team at a time?",
    choices: ["9", "10", "11", "12"],
    correctAnswer: "11",
    explanation: "A standard soccer team fields 11 players, including the goalkeeper."
  },
  {
    category: "Sports",
    difficulty: "Easy",
    question: "In basketball, how many points is a free throw worth?",
    choices: ["1", "2", "3", "4"],
    correctAnswer: "1",
    explanation: "A successful free throw is worth one point in basketball."
  },
  {
    category: "Sports",
    difficulty: "Medium",
    question: "Which sport uses the terms love, deuce, and ace?",
    choices: ["Cricket", "Tennis", "Golf", "Baseball"],
    correctAnswer: "Tennis",
    explanation: "These are common tennis scoring terms used during matches."
  },
  {
    category: "Sports",
    difficulty: "Medium",
    question: "How many minutes are in a standard NBA quarter?",
    choices: ["8", "10", "12", "15"],
    correctAnswer: "12",
    explanation: "NBA games are divided into four quarters of 12 minutes each."
  },
  {
    category: "Sports",
    difficulty: "Hard",
    question: "Which country hosted the 2016 Summer Olympics?",
    choices: ["China", "Brazil", "United Kingdom", "Japan"],
    correctAnswer: "Brazil",
    explanation: "Rio de Janeiro, Brazil, hosted the 2016 Summer Olympics."
  },
  {
    category: "Sports",
    difficulty: "Hard",
    question: "In athletics, how many laps around a standard track make up a 10,000-meter race?",
    choices: ["5", "10", "25", "40"],
    correctAnswer: "25",
    explanation: "A standard outdoor track is 400 meters per lap, so 10,000 meters is 25 laps."
  }
];

// Storage keys used for the theme preference and quiz statistics.
const STORAGE_KEYS = {
  theme: "quizMasterTheme",
  stats: "quizMasterStats"
};

const QUESTION_COUNTS = [5, 10, 15, 20];
const difficultyTimerMap = {
  Easy: 18,
  Medium: 14,
  Hard: 10
};

// Application state holds the current quiz settings, question flow, timer, and results.
const state = {
  questions: [],
  currentIndex: 0,
  correctAnswers: 0,
  incorrectAnswers: 0,
  totalQuestions: 0,
  reviewEntries: [],
  currentSelectedAnswer: null,
  currentAnswered: false,
  timerId: null,
  timeLeft: 15,
  quizStartTime: null,
  theme: localStorage.getItem(STORAGE_KEYS.theme) || "light"
};

const elements = {
  homeScreen: document.getElementById("homeScreen"),
  quizScreen: document.getElementById("quizScreen"),
  resultsScreen: document.getElementById("resultsScreen"),
  reviewScreen: document.getElementById("reviewScreen"),
  categorySelect: document.getElementById("categorySelect"),
  difficultySelect: document.getElementById("difficultySelect"),
  questionCountSelect: document.getElementById("questionCountSelect"),
  startQuizBtn: document.getElementById("startQuizBtn"),
  homeError: document.getElementById("homeError"),
  bestScoreValue: document.getElementById("bestScoreValue"),
  bestPercentValue: document.getElementById("bestPercentValue"),
  quizzesCompletedValue: document.getElementById("quizzesCompletedValue"),
  themeToggle: document.getElementById("themeToggle"),
  progressBadge: document.getElementById("progressBadge"),
  timerValue: document.getElementById("timerValue"),
  progressBar: document.getElementById("progressBar"),
  questionText: document.getElementById("questionText"),
  answerList: document.getElementById("answerList"),
  quizFeedback: document.getElementById("quizFeedback"),
  nextQuestionBtn: document.getElementById("nextQuestionBtn"),
  finalPercentage: document.getElementById("finalPercentage"),
  correctAnswersValue: document.getElementById("correctAnswersValue"),
  incorrectAnswersValue: document.getElementById("incorrectAnswersValue"),
  totalQuestionsValue: document.getElementById("totalQuestionsValue"),
  timeTakenValue: document.getElementById("timeTakenValue"),
  performanceMessage: document.getElementById("performanceMessage"),
  playAgainBtn: document.getElementById("playAgainBtn"),
  backHomeBtn: document.getElementById("backHomeBtn"),
  reviewAnswersBtn: document.getElementById("reviewAnswersBtn"),
  reviewList: document.getElementById("reviewList"),
  reviewBackHomeBtn: document.getElementById("reviewBackHomeBtn")
};

// Initialize the app by binding interactions, loading saved settings, and showing the home screen.
function init() {
  bindEvents();
  applyTheme(state.theme);
  refreshHomeStats();
  showScreen("homeScreen");
}

function bindEvents() {
  elements.startQuizBtn.addEventListener("click", handleStartQuiz);
  elements.nextQuestionBtn.addEventListener("click", moveToNextQuestion);
  elements.playAgainBtn.addEventListener("click", handlePlayAgain);
  elements.backHomeBtn.addEventListener("click", returnToHome);
  elements.reviewAnswersBtn.addEventListener("click", showReviewScreen);
  elements.reviewBackHomeBtn.addEventListener("click", returnToHome);
  elements.themeToggle.addEventListener("click", toggleTheme);
  elements.categorySelect.addEventListener("change", clearHomeError);
  elements.difficultySelect.addEventListener("change", clearHomeError);
  elements.questionCountSelect.addEventListener("change", clearHomeError);
}

function showScreen(screenId) {
  const screens = ["homeScreen", "quizScreen", "resultsScreen", "reviewScreen"];
  screens.forEach((id) => {
    const screen = document.getElementById(id);
    if (screen) {
      screen.classList.toggle("active", id === screenId);
    }
  });
}

function clearHomeError() {
  elements.homeError.textContent = "";
}

function toggleTheme() {
  state.theme = state.theme === "dark" ? "light" : "dark";
  localStorage.setItem(STORAGE_KEYS.theme, state.theme);
  applyTheme(state.theme);
}

function applyTheme(theme) {
  document.body.setAttribute("data-theme", theme);
  const isDark = theme === "dark";
  elements.themeToggle.textContent = isDark ? "☀️ Light mode" : "🌙 Dark mode";
}

function getStats() {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.stats);
    if (!stored) {
      return { bestScore: 0, highestPercentage: 0, totalQuizzesCompleted: 0 };
    }

    const parsed = JSON.parse(stored);
    return {
      bestScore: Number(parsed.bestScore) || 0,
      highestPercentage: Number(parsed.highestPercentage) || 0,
      totalQuizzesCompleted: Number(parsed.totalQuizzesCompleted) || 0
    };
  } catch (error) {
    return { bestScore: 0, highestPercentage: 0, totalQuizzesCompleted: 0 };
  }
}

function saveStats(stats) {
  try {
    localStorage.setItem(STORAGE_KEYS.stats, JSON.stringify(stats));
  } catch (error) {
    console.warn("Unable to save quiz stats to localStorage.", error);
  }
}

function refreshHomeStats() {
  const stats = getStats();
  elements.bestScoreValue.textContent = `${stats.bestScore}`;
  elements.bestPercentValue.textContent = `${stats.highestPercentage}%`;
  elements.quizzesCompletedValue.textContent = `${stats.totalQuizzesCompleted}`;
}

// Start a quiz using the selected category, difficulty, and question count.
function handleStartQuiz() {
  const category = elements.categorySelect.value.trim();
  const difficulty = elements.difficultySelect.value.trim();
  const countValue = Number(elements.questionCountSelect.value);

  if (!category) {
    setHomeError("Please choose a category before starting.");
    return;
  }

  if (!difficulty) {
    setHomeError("Please choose a difficulty before starting.");
    return;
  }

  if (!QUESTION_COUNTS.includes(countValue)) {
    setHomeError("Please choose a valid number of questions.");
    return;
  }

  const filteredQuestions = questionBank.filter(
    (question) => question.category === category && question.difficulty === difficulty
  );

  if (!filteredQuestions.length) {
    setHomeError("Quiz data is unavailable for this selection. Please choose another category or difficulty.");
    return;
  }

  const safeCount = Math.min(countValue, filteredQuestions.length);
  const randomQuestions = shuffleArray([...filteredQuestions]).slice(0, safeCount);

  state.questions = randomQuestions.map((question) => ({
    ...question,
    choices: shuffleArray([...question.choices])
  }));
  state.currentIndex = 0;
  state.correctAnswers = 0;
  state.incorrectAnswers = 0;
  state.totalQuestions = state.questions.length;
  state.reviewEntries = [];
  state.currentSelectedAnswer = null;
  state.currentAnswered = false;
  state.quizStartTime = Date.now();
  clearTimer();

  showScreen("quizScreen");
  renderQuestion();
}

function handlePlayAgain() {
  const category = elements.categorySelect.value.trim();
  const difficulty = elements.difficultySelect.value.trim();
  const countValue = Number(elements.questionCountSelect.value);

  if (!category || !difficulty || !QUESTION_COUNTS.includes(countValue)) {
    returnToHome();
    setHomeError("Select your quiz settings and start again.");
    return;
  }

  handleStartQuiz();
}

function setHomeError(message) {
  elements.homeError.textContent = message;
}

// Render the active question and reset the answer state for the new prompt.
function renderQuestion() {
  const currentQuestion = state.questions[state.currentIndex];

  if (!currentQuestion) {
    showResults();
    return;
  }

  state.currentSelectedAnswer = null;
  state.currentAnswered = false;
  elements.progressBadge.textContent = `Question ${state.currentIndex + 1} of ${state.totalQuestions}`;
  elements.questionText.textContent = currentQuestion.question;

  const progressPercent = ((state.currentIndex + 1) / state.totalQuestions) * 100;
  elements.progressBar.style.width = `${progressPercent}%`;

  elements.answerList.innerHTML = "";
  currentQuestion.choices.forEach((choice) => {
    const answerBtn = document.createElement("button");
    answerBtn.type = "button";
    answerBtn.className = "answer-option";
    answerBtn.textContent = choice;
    answerBtn.dataset.answer = choice;
    answerBtn.addEventListener("click", () => handleAnswerSelection(choice));
    elements.answerList.appendChild(answerBtn);
  });

  elements.quizFeedback.className = "quiz-feedback";
  elements.quizFeedback.textContent = "";
  elements.nextQuestionBtn.disabled = true;
  elements.nextQuestionBtn.textContent = state.currentIndex === state.totalQuestions - 1 ? "Finish Quiz" : "Next Question";

  startTimerForQuestion();
}

function startTimerForQuestion() {
  clearTimer();
  const currentQuestion = state.questions[state.currentIndex];
  const baseTime = difficultyTimerMap[currentQuestion.difficulty] || 15;
  state.timeLeft = baseTime;
  updateTimerDisplay();

  state.timerId = setInterval(() => {
    if (state.currentAnswered) {
      clearTimer();
      return;
    }

    state.timeLeft -= 1;
    updateTimerDisplay();

    if (state.timeLeft <= 0) {
      clearTimer();
      handleTimeExpired();
    }
  }, 1000);
}

function updateTimerDisplay() {
  elements.timerValue.textContent = `${state.timeLeft}s`;
}

function clearTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

// Validate the selected answer, show feedback, and record the result for review.
function handleAnswerSelection(selectedAnswer) {
  if (state.currentAnswered) {
    return;
  }

  state.currentAnswered = true;
  state.currentSelectedAnswer = selectedAnswer;
  clearTimer();

  const currentQuestion = state.questions[state.currentIndex];
  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

  const answerButtons = elements.answerList.querySelectorAll(".answer-option");
  answerButtons.forEach((button) => {
    const option = button.dataset.answer;
    button.disabled = true;

    if (option === currentQuestion.correctAnswer) {
      button.classList.add("correct");
    }

    if (option === selectedAnswer && !isCorrect) {
      button.classList.add("incorrect");
    }

    if (option === selectedAnswer) {
      button.classList.add("selected");
    }
  });

  const resultEntry = {
    question: currentQuestion.question,
    selectedAnswer,
    correctAnswer: currentQuestion.correctAnswer,
    isCorrect,
    explanation: currentQuestion.explanation,
    timedOut: false
  };

  state.reviewEntries[state.currentIndex] = resultEntry;

  if (isCorrect) {
    state.correctAnswers += 1;
    elements.quizFeedback.className = "quiz-feedback visible correct";
    elements.quizFeedback.textContent = `Correct! ${currentQuestion.explanation}`;
  } else {
    state.incorrectAnswers += 1;
    elements.quizFeedback.className = "quiz-feedback visible incorrect";
    elements.quizFeedback.textContent = `Incorrect. The correct answer is: ${currentQuestion.correctAnswer}. ${currentQuestion.explanation}`;
  }

  elements.nextQuestionBtn.disabled = false;
}

// Time-expired answers are marked incorrect and the correct result is shown immediately.
function handleTimeExpired() {
  if (state.currentAnswered) {
    return;
  }

  state.currentAnswered = true;
  const currentQuestion = state.questions[state.currentIndex];
  state.currentSelectedAnswer = null;
  state.incorrectAnswers += 1;

  const answerButtons = elements.answerList.querySelectorAll(".answer-option");
  answerButtons.forEach((button) => {
    const option = button.dataset.answer;
    button.disabled = true;

    if (option === currentQuestion.correctAnswer) {
      button.classList.add("correct");
    }
  });

  state.reviewEntries[state.currentIndex] = {
    question: currentQuestion.question,
    selectedAnswer: "No answer selected",
    correctAnswer: currentQuestion.correctAnswer,
    isCorrect: false,
    explanation: currentQuestion.explanation,
    timedOut: true
  };

  elements.quizFeedback.className = "quiz-feedback visible incorrect";
  elements.quizFeedback.textContent = `Time's up! The correct answer is: ${currentQuestion.correctAnswer}. ${currentQuestion.explanation}`;
  elements.nextQuestionBtn.disabled = false;

  setTimeout(() => {
    moveToNextQuestion();
  }, 1500);
}

function moveToNextQuestion() {
  if (!state.currentAnswered && !state.questions.length) {
    return;
  }

  if (state.currentIndex < state.totalQuestions - 1) {
    state.currentIndex += 1;
    renderQuestion();
    return;
  }

  showResults();
}

// Calculate the final percentage and update the saved statistics for the best score and completion count.
function showResults() {
  clearTimer();
  const totalQuestions = state.totalQuestions || 0;
  const correct = state.correctAnswers;
  const incorrect = state.incorrectAnswers;
  const percentage = totalQuestions ? Math.round((correct / totalQuestions) * 100) : 0;
  const timeTakenSeconds = Math.max(0, Math.floor((Date.now() - state.quizStartTime) / 1000));

  const stats = getStats();
  const updatedStats = {
    bestScore: Math.max(stats.bestScore, correct),
    highestPercentage: Math.max(stats.highestPercentage, percentage),
    totalQuizzesCompleted: stats.totalQuizzesCompleted + 1
  };
  saveStats(updatedStats);
  refreshHomeStats();

  elements.finalPercentage.textContent = `${percentage}%`;
  elements.correctAnswersValue.textContent = `${correct}`;
  elements.incorrectAnswersValue.textContent = `${incorrect}`;
  elements.totalQuestionsValue.textContent = `${totalQuestions}`;
  elements.timeTakenValue.textContent = `${timeTakenSeconds}s`;

  const scoreCircle = document.querySelector(".score-circle");
  const normalized = Math.max(0, Math.min(percentage, 100));
  const degrees = (normalized / 100) * 360;
  scoreCircle.style.background = `conic-gradient(var(--primary) 0deg ${degrees}deg, var(--track) ${degrees}deg 360deg)`;

  const performanceText = getPerformanceMessage(percentage);
  elements.performanceMessage.textContent = performanceText;
  showScreen("resultsScreen");
}

function getPerformanceMessage(percentage) {
  if (percentage >= 80) {
    return "Excellent work!";
  }
  if (percentage >= 60) {
    return "Good job!";
  }
  if (percentage >= 40) {
    return "Keep practicing!";
  }
  return "Don't give up!";
}

// Show each answered question with the selected answer, correct answer, and explanation.
function showReviewScreen() {
  const entries = state.reviewEntries.length ? state.reviewEntries : [];
  elements.reviewList.innerHTML = "";

  if (!entries.length) {
    const emptyState = document.createElement("p");
    emptyState.textContent = "No review data is available yet.";
    emptyState.className = "review-empty";
    elements.reviewList.appendChild(emptyState);
    showScreen("reviewScreen");
    return;
  }

  entries.forEach((entry, index) => {
    const card = document.createElement("article");
    card.className = `review-item ${entry.isCorrect ? "correct" : "incorrect"}`;

    const status = document.createElement("div");
    status.className = `review-status ${entry.isCorrect ? "correct" : "incorrect"}`;
    status.textContent = entry.isCorrect ? "Correct" : "Incorrect";

    const question = document.createElement("div");
    question.className = "review-question";
    question.textContent = `${index + 1}. ${entry.question}`;

    const meta = document.createElement("div");
    meta.className = "review-meta";
    meta.innerHTML = `
      <div><strong>Your answer:</strong> ${entry.selectedAnswer || "No answer selected"}</div>
      <div><strong>Correct answer:</strong> ${entry.correctAnswer}</div>
      <div><strong>Explanation:</strong> ${entry.explanation}</div>
    `;

    card.appendChild(status);
    card.appendChild(question);
    card.appendChild(meta);
    elements.reviewList.appendChild(card);
  });

  showScreen("reviewScreen");
}

function returnToHome() {
  clearTimer();
  state.questions = [];
  state.currentIndex = 0;
  state.correctAnswers = 0;
  state.incorrectAnswers = 0;
  state.totalQuestions = 0;
  state.reviewEntries = [];
  state.currentAnswered = false;
  state.currentSelectedAnswer = null;
  elements.answerList.innerHTML = "";
  elements.progressBar.style.width = "0%";
  elements.quizFeedback.className = "quiz-feedback";
  elements.quizFeedback.textContent = "";
  elements.nextQuestionBtn.disabled = true;
  showScreen("homeScreen");
}

// Randomize the order of questions and answer choices without repeating a question in the same quiz.
function shuffleArray(items) {
  const array = [...items];
  for (let i = array.length - 1; i > 0; i -= 1) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [array[i], array[randomIndex]] = [array[randomIndex], array[i]];
  }
  return array;
}

init();
