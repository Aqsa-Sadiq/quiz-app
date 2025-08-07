// elements
const signupSection = document.getElementById('signup-section');
const loginSection = document.getElementById('login-section');
const quizSection = document.getElementById('quiz-section');
const resultSection = document.getElementById('result-section');

const signupForm = document.getElementById('signup-form');
const loginForm = document.getElementById('login-form');

const showLoginBtn = document.getElementById('show-login');
const showSignupBtn = document.getElementById('show-signup');

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('next-btn');
const finalMessageEl = document.getElementById('final-message');
const finalScoreEl = document.getElementById('final-score');
const restartBtn = document.getElementById('restart-btn');
const timerEl = document.getElementById('timer');

// Quiz svariables
let currentQuestionIndex = 0;
let score = 0;
let timer;
const TIME_PER_QUESTION = 300;

// Quiz questions
const questions = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Tech Multi Language", "Hyperlink Text Markup Language", "Home Tool Markup Language"],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "What is CSS used for?",
        options: ["To add functionality to a website", "To structure the content of a website", "To style the visual appearance of a website", "To manage server-side logic"],
        answer: "To style the visual appearance of a website"
    },
    {
        question: "How do you declare a variable in JavaScript?",
        options: ["variable myVar;", "v myVar;", "var myVar;", "declare myVar;"],
        answer: "var myVar;"
    },
    {
        question: "Which HTML tag is used to create the largest heading?",
        options: ["<h3>", "<head>", "<h1>", "<h6 >"],
        answer: "<h1>"
    },
    {
        question: "In CSS, what is the selector for an element with the class 'container'?",
        options: ["#container", ".container", "container", "<container>"],
        answer: ".container"
    },
    {
        question: "What is the correct syntax for an `if` statement in JavaScript?",
        options: ["if i = 5 then", "if (i == 5)", "if i == 5", "if i = 5"],
        answer: "if (i == 5)"
    },
    {
        question: "How do you link an external CSS file to an HTML document?",
        options: ["<style href='style.css'>", "<link rel='stylesheet' href='style.css'>", "<css src='style.css'>", "<href style='style.css'>"],
        answer: "<link rel='stylesheet' href='style.css'>"
    },
    {
        question: "Which CSS property is used to change the background color of an element?",
        options: ["color", "bgcolor", "background-color", "background"],
        answer: "background-color"
    },
    {
        question: "What is the primary purpose of JavaScript?",
        options: ["Database management", "Server configuration", "Client-side scripting to add interactivity", "Website styling"],
        answer: "Client-side scripting to add interactivity"
    },
    {
        question: "What keyword is used to create a function in JavaScript?",
        options: ["function", "createFunction", "def", "func"],
        answer: "function"
    }
];

// Functions
function showSection(section) {
    signupSection.classList.add('hidden');
    loginSection.classList.add('hidden');
    quizSection.classList.add('hidden');
    resultSection.classList.add('hidden');
    section.classList.remove('hidden');
}

//  Signup and Login 
showLoginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showSection(loginSection);
});

showSignupBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showSection(signupSection);
});

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = signupForm['signup-username'].value;
    const password = signupForm['signup-password'].value;

    // Save user to Local Storage
    localStorage.setItem('user', JSON.stringify({ username, password }));
    alert('Account created successfully! Please log in.');
    showSection(loginSection);
});

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = loginForm['login-username'].value;
    const password = loginForm['login-password'].value;

    const storedUser = JSON.parse(localStorage.getItem('user'));

    if (storedUser && storedUser.username === username && storedUser.password === password) {
        alert('Login successful!');
        startQuiz();
    } else {
        alert('Incorrect username or password.');
    }
});

// Quiz Functions
function startQuiz() {
    showSection(quizSection);
    currentQuestionIndex = 0;
    score = 0;
    displayQuestion();
}

function displayQuestion() {
    optionsEl.innerHTML = '';
    clearInterval(timer);

    const currentQuestion = questions[currentQuestionIndex];
    questionEl.textContent = currentQuestion.question;

    currentQuestion.options.forEach(option => {
        const optionBtn = document.createElement('div');
        optionBtn.textContent = option;
        optionBtn.classList.add('option');
        optionBtn.addEventListener('click', () => selectOption(optionBtn, option));
        optionsEl.appendChild(optionBtn);
    });

    startTimer();
}

function startTimer() {
    let timeLeft = TIME_PER_QUESTION;
    timerEl.textContent = `Time: ${timeLeft} seconds`;

    timer = setInterval(() => {
        timeLeft--;
        timerEl.textContent = `Time: ${timeLeft} seconds`;
        if (timeLeft <= 0) {
            clearInterval(timer);
            alert('Time is up!');
            currentQuestionIndex++;
            if (currentQuestionIndex < questions.length) {
                displayQuestion();
            } else {
                showResult();
            }
        }
    }, 1000);
}

function selectOption(selectedOptionBtn, selectedAnswer) {
    const currentQuestion = questions[currentQuestionIndex];

    // Disable 
    Array.from(optionsEl.children).forEach(option => {
        option.style.pointerEvents = 'none';
    });

    if (selectedAnswer === currentQuestion.answer) {
        selectedOptionBtn.classList.add('correct');
        score++;
    } else {
        selectedOptionBtn.classList.add('incorrect');
        // Highlight  answer
        Array.from(optionsEl.children).find(btn => btn.textContent === currentQuestion.answer).classList.add('correct');
    }

    clearInterval(timer);
}

nextBtn.addEventListener('click', () => {
    const selectedOption = optionsEl.querySelector('.option.correct, .option.incorrect');
    if (!selectedOption) {
        alert('Please select an option first.');
        return;
    }

    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        displayQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    showSection(resultSection);
    finalScoreEl.textContent = score;

    if (score >= questions.length / 2) {
        finalMessageEl.textContent = "Congratulations! You passed.";
        finalMessageEl.style.color = "green";
    } else {
        finalMessageEl.textContent = "Sorry, please try again.";
        finalMessageEl.style.color = "red";
    }

    // result to Local Storage
    localStorage.setItem('lastScore', score);
}
restartBtn.addEventListener('click', () => {
    currentQuestionIndex = 0;
    score = 0;
    showSection(loginSection);
});