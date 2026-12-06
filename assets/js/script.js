/* Custom JavaScript for The Simpsons Ultimate Quiz - Written by Michael J. */

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizContainer = document.getElementById('quiz-container');
const endScreen = document.getElementById('end-screen');
const startQuizBtn = document.getElementById('start-btn');

const questionCounter = document.getElementById('question-counter');
const timerDisplay = document.getElementById('timer-display');
const scoreAmount = document.getElementById('actualScore');
const questionElement = document.getElementById('question');
const optionButtons = document.querySelectorAll('.option-btn');
const resultElement = document.getElementById('result');

const finalMessage = document.getElementById('final-message');
const finalScoreText = document.getElementById('final-score-text');
const scoreForm = document.getElementById('score-form');
const playerNameInput = document.getElementById('player-name');
const highScoresList = document.getElementById('high-scores-list');

const playAgainYes = document.getElementById('playAgainYes');
const playAgainNo = document.getElementById('playAgainNo');
const comicGuyReply = document.getElementById('comic-guy-reply');

const feedbackForm = document.getElementById('feedback-form');
const feedbackConfirmation = document.getElementById('feedback-confirmation');

// Quiz Questions Bank
const quizData = [
    {
        question: "What is the name of the bartender in Moe's Tavern?",
        options: ["Barney", "Moe", "Lenny", "Carl"],
        correctAnswer: 1
    },
    {
        question: "What is the home address of the Simpson family?",
        options: ["742 Evergreen Terrace", "123 Fake Street", "31 Spooner Street", "99 Maple Avenue"],
        correctAnswer: 0
    },
    {
        question: "Which character is known for the catchphrase 'D'oh!'?",
        options: ["Bart Simpson", "Homer Simpson", "Ned Flanders", "Mr. Burns"],
        correctAnswer: 1
    },
    {
        question: "What is the name of Bart Simpson's best friend?",
        options: ["Milhouse Van Houten", "Nelson Muntz", "Ralph Wiggum", "Martin Prince"],
        correctAnswer: 0
    },
    {
        question: "Who is the owner of the Springfield Nuclear Power Plant?",
        options: ["Homer Simpson", "Mr. Burns", "Waylon Smithers", "Lenny Leonard"],
        correctAnswer: 1
    },
    {
        question: "What is the name of Lisa Simpson's favorite jazz musician?",
        options: ["Bleeding Gums Murphy", "Duke Ellington", "Miles Davis", "John Coltrane"],
        correctAnswer: 0
    },
    {
        question: "Which character is a devout Christian and often says 'Okily Dokily'?",
        options: ["Ned Flanders", "Reverend Lovejoy", "Apu Nahasapeemapetilon", "Chief Wiggum"],
        correctAnswer: 0    
    },
    {
        question: "What is the name of the Simpson family's pet dog?",
        options: ["Santa's Little Helper", "Snowball II", "Laddie", "Fido"],
        correctAnswer: 0
    },
    {
        question: "Who is the principal of Springfield Elementary School?",
        options: ["Seymour Skinner", "Edna Krabappel", "Superintendent Chalmers", "Dewey Largo"],
        correctAnswer: 0
    },
    {
        question: "What is the name of the comic book store owner in Springfield?",
        options: ["Comic Book Guy", "Milhouse Van Houten", "Ned Flanders", "Apu Nahasapeemapetilon"],
        correctAnswer: 0
    },
    {
        question: "Which character is known for his love of donuts?",
        options: ["Homer Simpson", "Barney Gumble", "Chief Wiggum", "Ned Flanders"],
        correctAnswer: 0
    }
];

// Game State Variables
let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timerInterval = null;
let timeLeft = 15;

/**
 * Shuffles an array using the Fisher-Yates algorithm.
 */
function shuffleArray(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

/**
 * Starts or restarts the quiz.
 */
function startQuiz() {
    score = 0;
    currentQuestionIndex = 0;
    shuffledQuestions = shuffleArray(quizData);

    startScreen.classList.add('d-none');
    endScreen.classList.add('d-none');
    quizContainer.classList.remove('d-none');
    scoreForm.classList.remove('d-none');
    comicGuyReply.innerText = "";

    updateScoreDisplay();
    loadQuestion();
}

/**
 * Loads the current question and resets button states and timer.
 */
function loadQuestion() {
    clearInterval(timerInterval);
    resultElement.innerText = "";

    if (currentQuestionIndex >= shuffledQuestions.length) {
        endQuiz();
        return;
    }

    const currentQ = shuffledQuestions[currentQuestionIndex];
    questionCounter.innerText = `Question ${currentQuestionIndex + 1} / ${shuffledQuestions.length}`;
    questionElement.innerText = currentQ.question;

    optionButtons.forEach((btn, index) => {
        btn.innerText = currentQ.options[index];
        btn.disabled = false;
        btn.classList.remove('correct', 'incorrect');
    });

    startTimer();
}

/**
 * Starts a 15-second countdown for the active question.
 */
function startTimer() {
    timeLeft = 15;
    timerDisplay.innerHTML = `<i class="fas fa-clock me-1"></i>${timeLeft}s`;

    timerInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.innerHTML = `<i class="fas fa-clock me-1"></i>${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeOut();
        }
    }, 1000);
}

/**
 * Handles when the user runs out of time on a question.
 */
function handleTimeOut() {
    const currentQ = shuffledQuestions[currentQuestionIndex];
    optionButtons.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === currentQ.correctAnswer) {
            btn.classList.add('correct');
        }
    });

    resultElement.innerHTML = `<i class="fas fa-hourglass-end text-warning me-2"></i>Time's up! D'oh!`;
    setTimeout(() => {
        currentQuestionIndex++;
        loadQuestion();
    }, 1400);
}

/**
 * Evaluates the user's selected answer and shows visual feedback.
 */
function checkAnswer(selectedIndex) {
    clearInterval(timerInterval);
    const currentQ = shuffledQuestions[currentQuestionIndex];
    const isCorrect = selectedIndex === currentQ.correctAnswer;

    optionButtons.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === currentQ.correctAnswer) {
            btn.classList.add('correct');
        } else if (idx === selectedIndex && !isCorrect) {
            btn.classList.add('incorrect');
        }
    });

    if (isCorrect) {
        score++;
        updateScoreDisplay();
        resultElement.innerHTML = `<i class="fas fa-check-circle text-success me-2"></i>Woo-hoo! Correct!`;
    } else {
        resultElement.innerHTML = `<i class="fas fa-times-circle text-danger me-2"></i>D'oh! Wrong answer!`;
    }

    setTimeout(() => {
        currentQuestionIndex++;
        loadQuestion();
    }, 1300);
}

function updateScoreDisplay() {
    scoreAmount.innerText = `Score: ${score}`;
}

/**
 * Displays final score and tailored Simpsons rank.
 */
function endQuiz() {
    clearInterval(timerInterval);
    quizContainer.classList.add('d-none');
    endScreen.classList.remove('d-none');

    let rank = "";
    if (score === shuffledQuestions.length) {
        rank = "Lisa Simpson Genius Level!";
    } else if (score >= 7) {
        rank = "Springfield Regular!";
    } else if (score >= 4) {
        rank = "Homer at the Sector 7G Console!";
    } else {
        rank = "Ralph Wiggum ('I'm in danger!')";
    }

    finalMessage.innerText = rank;
    finalScoreText.innerText = `You scored ${score} out of ${shuffledQuestions.length}!`;
}

/**
 * Saves and renders top 5 high scores in localStorage.
 */
function renderHighScores() {
    const highScores = JSON.parse(localStorage.getItem('simpsonsHighScores')) || [];
    if (highScores.length === 0) {
        highScoresList.innerHTML = `<li class="text-secondary">No scores recorded yet. Be the first!</li>`;
        return;
    }

    highScoresList.innerHTML = highScores
        .map((entry, idx) => `<li>#${idx + 1} <strong>${entry.name}</strong> — ${entry.score}/${quizData.length}</li>`)
        .join('');
}

scoreForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = playerNameInput.value.trim();
    if (!name) return;

    const highScores = JSON.parse(localStorage.getItem('simpsonsHighScores')) || [];
    highScores.push({ name, score });
    highScores.sort((a, b) => b.score - a.score);
    const topFive = highScores.slice(0, 5);

    localStorage.setItem('simpsonsHighScores', JSON.stringify(topFive));
    playerNameInput.value = "";
    scoreForm.classList.add('d-none');
    renderHighScores();
});

// Event Listeners
startQuizBtn.addEventListener('click', startQuiz);

optionButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const selectedIndex = Number(btn.getAttribute('data-index'));
        checkAnswer(selectedIndex);
    });
});

playAgainYes.addEventListener('click', startQuiz);

playAgainNo.addEventListener('click', () => {
    comicGuyReply.innerText = '"Worst. Quiz. Ever." — Comic Book Guy (Click Play Again whenever you\'re ready!)';
});

feedbackForm.addEventListener('submit', (e) => {
    e.preventDefault();
    feedbackConfirmation.classList.remove('d-none');
    feedbackForm.reset();
});

// Initialize Leaderboard on Page Load
renderHighScores();