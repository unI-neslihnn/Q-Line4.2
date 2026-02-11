/* ===============================
   Q-LINE HR QUIZ ENGINE
   Sorular Array of Objects yapısında
================================= */

const questions = [
  {
    question: "HTML ne için kullanılır?",
    answers: ["Stil vermek", "Veritabanı", "Sayfa yapısı oluşturmak", "Sunucu yönetmek"],
    correct: 2
  },
  {
    question: "CSS'in görevi nedir?",
    answers: ["Mantık yazmak", "Görsel tasarım yapmak", "Sunucu başlatmak", "API yazmak"],
    correct: 1
  },
  {
    question: "JavaScript hangi tarafta çalışır?",
    answers: ["Sadece backend", "Sadece frontend", "Her ikisi", "Hiçbiri"],
    correct: 2
  },
  {
    question: "Array hangi veri yapısıdır?",
    answers: ["Tek değer", "Liste", "Fonksiyon", "Class"],
    correct: 1
  }
];

/* DOM elemanları */
const startBtn = document.getElementById("startBtn");
const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const questionText = document.getElementById("questionText");
const answersDiv = document.getElementById("answers");
const currentQ = document.getElementById("currentQ");
const totalQ = document.getElementById("totalQ");
const scoreText = document.getElementById("scoreText");

/* state değişkenleri */
let questionIndex = 0;
let totalScore = 0;

/* sınav başlat */
startBtn.addEventListener("click", () => {
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  totalQ.textContent = questions.length;
  loadQuestion();
});

/* soruyu yükle */
function loadQuestion(){
  const q = questions[questionIndex];

  questionText.textContent = q.question;
  currentQ.textContent = questionIndex + 1;

  answersDiv.innerHTML = "";

  q.answers.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.textContent = answer;
    btn.classList.add("answerBtn");

    btn.addEventListener("click", () => checkAnswer(index));

    answersDiv.appendChild(btn);
  });
}

/* cevap kontrol */
function checkAnswer(selectedIndex){

  if(selectedIndex === questions[questionIndex].correct){
    totalScore += 25; // her soru 25 puan
  }

  questionIndex++;

  if(questionIndex < questions.length){
    loadQuestion();
  }else{
    showResult();
  }
}

/* sonuç ekranı */
function showResult(){
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  scoreText.textContent =
    "Toplam Puanınız: " + totalScore + " / 100";
}
