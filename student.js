const unitSelect = document.getElementById("unitSelect");
const startBtn = document.getElementById("startBtn");
const quizContainer = document.getElementById("quizContainer");
const questionEl = document.getElementById("question");
const answerInput = document.getElementById("answerInput");
const answerBtn = document.getElementById("answerBtn");
const nextBtn = document.getElementById("nextBtn");
const endBtn = document.getElementById("endBtn");
const resultEl = document.getElementById("result");
const scoreContainer = document.getElementById("scoreContainer");
const scoreText = document.getElementById("scoreText");
const mistakeList = document.getElementById("mistakeList");
const reviewBtn = document.getElementById("reviewBtn");

let units = JSON.parse(localStorage.getItem("units")) || {};
let currentUnit = [];
let currentIndex = 0;
let score = 0;
let mistakes = [];

function updateUnitSelect() {
  unitSelect.innerHTML = "";
  Object.keys(units).forEach(unit => {
    const option = document.createElement("option");
    option.value = unit;
    option.textContent = unit;
    unitSelect.appendChild(option);
  });
}

function startTest() {
  const selected = unitSelect.value;
  if (!selected) return alert("単元を選択してください。");

  currentUnit = [...units[selected]];
  if (currentUnit.length === 0) return alert("この単元には単語がありません。");

  currentIndex = 0;
  score = 0;
  mistakes = [];

  startBtn.style.display = "none";
  unitSelect.style.display = "none";
  quizContainer.style.display = "block";
  scoreContainer.style.display = "none";
  showQuestion();
}

function showQuestion() {
  if (currentIndex < currentUnit.length) {
    questionEl.textContent = `「${currentUnit[currentIndex].jp}」の英語は？`;
    answerInput.value = "";
    resultEl.textContent = "";
    answerInput.focus();
    nextBtn.style.display = "none";
    answerBtn.style.display = "inline-block";
    endBtn.style.display = "inline-block";
  } else {
    endTest();
  }
}

function checkAnswer() {
  const userAnswer = answerInput.value.trim().toLowerCase();
  const correct = currentUnit[currentIndex].en.toLowerCase();

  if (userAnswer === correct) {
    resultEl.textContent = "⭕ 正解！";
    score++;
  } else {
    resultEl.textContent = `❌ 不正解。正解は「${correct}」`;
    mistakes.push(currentUnit[currentIndex]);
  }

  answerBtn.style.display = "none";
  nextBtn.style.display = "inline-block";
}

function nextQuestion() {
  currentIndex++;
  showQuestion();
}

function endTest() {
  quizContainer.style.display = "none";
  scoreContainer.style.display = "block";
  scoreText.textContent = `スコア: ${score} / ${currentUnit.length}`;

  if (mistakes.length > 0) {
    mistakeList.innerHTML = "<h3>間違えた問題:</h3>" +
      mistakes.map(m => `「${m.jp}」 → ${m.en}`).join("<br>");
    reviewBtn.style.display = "inline-block";
  } else {
    mistakeList.innerHTML = "<p>全問正解です！</p>";
    reviewBtn.style.display = "none";
  }
}

function startReview() {
  if (mistakes.length === 0) return;
  currentUnit = [...mistakes];
  mistakes = [];
  currentIndex = 0;
  score = 0;
  scoreContainer.style.display = "none";
  quizContainer.style.display = "block";
  showQuestion();
}

answerBtn.addEventListener("click", checkAnswer);
nextBtn.addEventListener("click", nextQuestion);
endBtn.addEventListener("click", endTest);
reviewBtn.addEventListener("click", startReview);
startBtn.addEventListener("click", startTest);
answerInput.addEventListener("keypress", e => {
  if (e.key === "Enter") {
    if (answerBtn.style.display !== "none") checkAnswer();
    else nextQuestion();
  }
});

updateUnitSelect();