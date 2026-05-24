const words = [
  { en: "important", ja: "重要な" },
  { en: "environment", ja: "環境" },
  { en: "increase", ja: "増加する" },
  { en: "decrease", ja: "減少する" },
  { en: "solve", ja: "解決する" },
  { en: "provide", ja: "提供する" },
  { en: "develop", ja: "発展する" },
  { en: "culture", ja: "文化" },
  { en: "society", ja: "社会" },
  { en: "education", ja: "教育" }
];

let quizWords = [];
let currentIndex = 0;
let score = 0;
let wrongAnswers = [];
let answered = false;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const progress = document.getElementById("progress");
const wordEl = document.getElementById("word");
const choicesEl = document.getElementById("choices");
const feedback = document.getElementById("feedback");
const scoreEl = document.getElementById("score");
const wrongList = document.getElementById("wrong-list");

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);

function startQuiz() {
  quizWords = shuffle([...words]);
  currentIndex = 0;
  score = 0;
  wrongAnswers = [];

  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  showQuestion();
}

function showQuestion() {
  answered = false;
  feedback.textContent = "";
  nextBtn.classList.add("hidden");
  choicesEl.innerHTML = "";

  const currentWord = quizWords[currentIndex];

  progress.textContent = `${currentIndex + 1} / ${quizWords.length} 問`;
  wordEl.textContent = currentWord.en;

  const choices = makeChoices(currentWord);

  choices.forEach(choice => {
    const button = document.createElement("button");
    button.textContent = choice;
    button.classList.add("choice-btn");

    button.addEventListener("click", () => {
      checkAnswer(button, choice, currentWord);
    });

    choicesEl.appendChild(button);
  });
}

function makeChoices(correctWord) {
  const wrongChoices = words
    .filter(word => word.ja !== correctWord.ja)
    .map(word => word.ja);

  const selectedWrongChoices = shuffle(wrongChoices).slice(0, 3);

  return shuffle([correctWord.ja, ...selectedWrongChoices]);
}

function checkAnswer(button, selectedAnswer, currentWord) {
  if (answered) return;
  answered = true;

  const buttons = document.querySelectorAll(".choice-btn");

  buttons.forEach(btn => {
    if (btn.textContent === currentWord.ja) {
      btn.classList.add("correct");
    }
  });

  if (selectedAnswer === currentWord.ja) {
    score++;
    feedback.textContent = "正解！";
  } else {
    button.classList.add("wrong");
    feedback.textContent = `不正解。正解は「${currentWord.ja}」`;
    wrongAnswers.push(currentWord);
  }

  nextBtn.classList.remove("hidden");
}

function nextQuestion() {
  currentIndex++;

  if (currentIndex < quizWords.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  scoreEl.textContent = `${quizWords.length}問中 ${score}問正解`;

  if (wrongAnswers.length === 0) {
    wrongList.innerHTML = "<p>全問正解！すごい！</p>";
  } else {
    let html = "<h3>間違えた単語</h3><ul>";

    wrongAnswers.forEach(word => {
      html += `<li>${word.en}：${word.ja}</li>`;
    });

    html += "</ul>";
    wrongList.innerHTML = html;
  }
}

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}