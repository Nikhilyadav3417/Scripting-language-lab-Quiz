// Quiz Data Source
const quizData = [
    {
        question: "Which of the following is NOT a valid JavaScript variable name?",
        options: ["2names", "_first_and_last_names", "FirstAndLast", "None of the above"],
        correct: 0
    },
    {
        question: "In Python, which built-in function is used to get the length of a list?",
        options: ["length()", "size()", "len()", "count()"],
        correct: 2
    },
    {
        question: "What does the 'pwd' command do in a Bash script?",
        options: ["Prints the working directory", "Changes the password", "Lists all files", "Creates a new directory"],
        correct: 0
    },
    {
        question: "Which symbol is used for comments in Ruby?",
        options: ["//", "/* ... */", "#", "<!-- ... -->"],
        correct: 2
    },
    {
        question: "How do you declare a variable in PHP?",
        options: ["var name;", "let name;", "$name;", "name = \"\";"],
        correct: 2
    },
    {
        question: "Which of these is used to define a function in Python?",
        options: ["function myFunc()", "def myFunc():", "func myFunc()", "define myFunc()"],
        correct: 1
    },
    {
        question: "What will `typeof null` return in JavaScript?",
        options: ["'null'", "'undefined'", "'object'", "'boolean'"],
        correct: 2
    },
    {
        question: "Which command makes a bash script executable?",
        options: ["chmod +x script.sh", "chown script.sh", "exec script.sh", "make script.sh"],
        correct: 0
    },
    {
        question: "In Node.js, how do you import a module using CommonJS?",
        options: ["import module from 'module'", "include 'module'", "require('module')", "load('module')"],
        correct: 2
    },
    {
        question: "Which of these is an interpreted, high-level, general-purpose programming language?",
        options: ["C", "C++", "Rust", "Python"],
        correct: 3
    }
];

// DOM Elements
const questionsContainer = document.getElementById('questions-container');
const submitBtn = document.getElementById('submit-btn');
const nextBtn = document.getElementById('next-btn');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const finalScoreEl = document.getElementById('final-score');
const scoreMessageEl = document.getElementById('score-message');
const restartBtn = document.getElementById('restart-btn');

// State Variables
let userAnswers = [];
let score = 0;
let currentQuestionIndex = 0;

// Initialize Quiz
function startQuiz() {
    score = 0;
    userAnswers = new Array(quizData.length).fill(null);
    currentQuestionIndex = 0;

    quizScreen.classList.remove('hidden');
    resultScreen.classList.add('hidden');
    submitBtn.disabled = false;

    loadQuestion();
}

function loadQuestion() {
    questionsContainer.innerHTML = '';
    nextBtn.classList.add('hidden');
    submitBtn.classList.add('hidden');

    const qIndex = currentQuestionIndex;
    const q = quizData[qIndex];

    const qBlock = document.createElement('div');
    qBlock.className = 'question-block';

    const qTitle = document.createElement('h3');
    qTitle.textContent = `${qIndex + 1} of ${quizData.length}. ${q.question}`;
    qBlock.appendChild(qTitle);

    const optionsDiv = document.createElement('div');
    optionsDiv.className = 'options-grid';

    q.options.forEach((option, oIndex) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'option-btn';
        
        const textSpan = document.createElement('span');
        textSpan.textContent = option;
        button.appendChild(textSpan);
        
        const iconSpan = document.createElement('span');
        iconSpan.className = 'icon';
        button.appendChild(iconSpan);
        if (userAnswers[qIndex] !== null) {
            button.disabled = true;
            if (oIndex === q.correct) {
                button.classList.add('correct');
                button.querySelector('.icon').innerHTML = '✓';
            } else if (oIndex === userAnswers[qIndex] && oIndex !== q.correct) {
                button.classList.add('wrong');
                button.querySelector('.icon').innerHTML = '✗';
            }
        }
        button.addEventListener('click', () => selectOption(qIndex, oIndex, optionsDiv));
        optionsDiv.appendChild(button);
    });

    qBlock.appendChild(optionsDiv);

    const feedbackDiv = document.createElement('div');
    if (userAnswers[qIndex] !== null) {
        feedbackDiv.className = 'question-feedback';
        if (userAnswers[qIndex] === q.correct) {
            feedbackDiv.textContent = 'Correct!';
            feedbackDiv.classList.add('correct-text');
        } else {
            feedbackDiv.textContent = 'Incorrect.';
            feedbackDiv.classList.add('wrong-text');
        }
    } else {
        feedbackDiv.className = 'question-feedback hidden';
    }
    
    qBlock.appendChild(feedbackDiv);
    questionsContainer.appendChild(qBlock);

    if (userAnswers[qIndex] !== null) {
        showNextOrSubmit();
    }
}

// Select an option
function selectOption(qIndex, oIndex, optionsDiv) {
    if (userAnswers[qIndex] !== null) return; // Prevent changing answer

    userAnswers[qIndex] = oIndex;
    const correctAns = quizData[qIndex].correct;

    const allButtons = optionsDiv.querySelectorAll('.option-btn');
    allButtons.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === correctAns) {
            btn.classList.add('correct');
            btn.querySelector('.icon').innerHTML = '✓';
        } else if (idx === oIndex && oIndex !== correctAns) {
            btn.classList.add('wrong');
            btn.querySelector('.icon').innerHTML = '✗';
        }
    });

    const qBlock = optionsDiv.closest('.question-block');
    const feedbackDiv = qBlock.querySelector('.question-feedback');
    feedbackDiv.classList.remove('hidden');
    if (oIndex === correctAns) {
        score++;
        feedbackDiv.textContent = 'Correct!';
        feedbackDiv.className = 'question-feedback correct-text';
    } else {
        feedbackDiv.textContent = 'Incorrect.';
        feedbackDiv.className = 'question-feedback wrong-text';
    }

    showNextOrSubmit();
}

function showNextOrSubmit() {
    if (currentQuestionIndex < quizData.length - 1) {
        nextBtn.classList.remove('hidden');
    } else {
        submitBtn.classList.remove('hidden');
    }
}

function nextQuestion() {
    if (currentQuestionIndex < quizData.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    }
}

function submitQuiz() {
    if (userAnswers.includes(null)) {
        alert('Please answer all questions before submitting.');
        return;
    }

    submitBtn.disabled = true;

    // Short delay before showing result screen
    setTimeout(() => {
        showResult();
    }, 1000);
}

function showResult() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');

    finalScoreEl.textContent = score;

    const percentage = (score / quizData.length) * 100;
    if (percentage === 100) {
        scoreMessageEl.textContent = "Perfect Score! You're a Scripting Master! 🏆";
    } else if (percentage >= 80) {
        scoreMessageEl.textContent = "Excellent Work! 🌟";
    } else if (percentage >= 50) {
        scoreMessageEl.textContent = "Good job! Keep practicing! 👍";
    } else {
        scoreMessageEl.textContent = "Don't give up! Study and try again! 📚";
    }
}

// Event Listeners
submitBtn.addEventListener('click', submitQuiz);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', startQuiz);

// Start
document.addEventListener('DOMContentLoaded', startQuiz);
