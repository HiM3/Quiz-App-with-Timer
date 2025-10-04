const quizData = [
    {
        question: "What is the capital of France?",
        options: ["London", "Berlin", "Paris", "Madrid"],
        correct: 2
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correct: 1
    },
    {
        question: "What is 2 + 2?",
        options: ["3", "4", "5", "6"],
        correct: 1
    },
    {
        question: "Who painted the Mona Lisa?",
        options: ["Van Gogh", "Picasso", "Leonardo da Vinci", "Michelangelo"],
        correct: 2
    },
    {
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic", "Indian", "Arctic", "Pacific"],
        correct: 3
    },
];

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15;
let timer;
let answered = false;

let welcomeScreen, quizScreen, resultScreen, startQuizBtn, nextBtn, restartBtn;
let currentQuestionSpan, totalQuestionsSpan, timerSpan, questionText, optionsContainer;
let finalScore, finalTotal;

document.addEventListener('DOMContentLoaded', function () {
    welcomeScreen = document.getElementById('welcomeScreen');
    quizScreen = document.getElementById('quizScreen');
    resultScreen = document.getElementById('resultScreen');
    startQuizBtn = document.getElementById('startQuizBtn');
    nextBtn = document.getElementById('nextBtn');
    restartBtn = document.getElementById('restartBtn');
    currentQuestionSpan = document.getElementById('currentQuestion');
    totalQuestionsSpan = document.getElementById('totalQuestions');
    timerSpan = document.getElementById('timer');
    questionText = document.getElementById('questionText');
    optionsContainer = document.getElementById('optionsContainer');
    finalScore = document.getElementById('finalScore');
    finalTotal = document.getElementById('finalTotal');

    totalQuestionsSpan.textContent = quizData.length;
    finalTotal.textContent = quizData.length;

    startQuizBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', nextQuestion);
    restartBtn.addEventListener('click', restartQuiz);
});

function startQuiz() {
    welcomeScreen.classList.add('d-none');
    quizScreen.classList.remove('d-none');
    currentQuestionIndex = 0;
    score = 0;
    loadQuestion();
}

function loadQuestion() {
    answered = false;
    timeLeft = 15;
    nextBtn.classList.add('d-none');
    const question = quizData[currentQuestionIndex];
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    questionText.textContent = question.question;
    const optionButtons = optionsContainer.querySelectorAll('.option-btn');
    optionButtons.forEach((btn, index) => {
        btn.textContent = question.options[index];
        btn.className = 'btn btn-outline-primary btn-lg text-start option-btn';
        btn.disabled = false;
        btn.onclick = () => selectOption(index);
    });

    startTimer();
}

function startTimer() {
    timerSpan.textContent = timeLeft;
    timer = setInterval(() => {
        timeLeft--;
        timerSpan.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            if (!answered) {
                timeUp();
            }
        }
    }, 1000);
}

function selectOption(selectedIndex) {
    if (answered) return;
    answered = true;
    clearInterval(timer);
    const question = quizData[currentQuestionIndex];
    const optionButtons = optionsContainer.querySelectorAll('.option-btn');
    optionButtons.forEach(btn => btn.disabled = true);
    optionButtons[question.correct].classList.remove('btn-outline-primary');
    optionButtons[question.correct].classList.add('btn-success');
    if (selectedIndex !== question.correct) {
        optionButtons[selectedIndex].classList.remove('btn-outline-primary');
        optionButtons[selectedIndex].classList.add('btn-danger');
    } else {
        score++;
    }
    nextBtn.classList.remove('d-none');
}

function timeUp() {
    answered = true;
    const question = quizData[currentQuestionIndex];
    const optionButtons = optionsContainer.querySelectorAll('.option-btn');
    optionButtons.forEach(btn => btn.disabled = true);
    optionButtons[question.correct].classList.remove('btn-outline-primary');
    optionButtons[question.correct].classList.add('btn-success');
    nextBtn.classList.remove('d-none');
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizScreen.classList.add('d-none');
    resultScreen.classList.remove('d-none');
    finalScore.textContent = score;
}

function restartQuiz() {
    resultScreen.classList.add('d-none');
    welcomeScreen.classList.remove('d-none');
    currentQuestionIndex = 0;
    score = 0;
    clearInterval(timer);
}