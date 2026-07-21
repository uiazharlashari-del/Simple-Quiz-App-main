// Quiz Questions Data Structure
const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Trainer Marking Language",
            "Hyper Text Markup Language",
            "Hyper Text Multiple Language",
            "Hyper Tool Multi Language"
        ],
        correct: 1
    },
    {
        question: "Which CSS property is used to change text color?",
        options: [
            "text-color",
            "font-color",
            "color",
            "background-color"
        ],
        correct: 2
    },
    {
        question: "How do you write 'Hello World' in an alert box in JavaScript?",
        options: [
            "msg('Hello World');",
            "alertBox('Hello World');",
            "msgBox('Hello World');",
            "alert('Hello World');"
        ],
        correct: 3
    },
    {
        question: "Which HTML tag is used to define an internal style sheet?",
        options: [
            "<script>",
            "<css>",
            "<style>",
            "<link>"
        ],
        correct: 2
    },
    {
        question: "Which sign is used for single-line comments in JavaScript?",
        options: [
            "//",
            "<!-- -->",
            "/* */",
            "#"
        ],
        correct: 0
    }
];

// State Variables
let currentQuestionIndex = 0;
let score = 0;

// DOM Elements
const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressText = document.getElementById('progress-text');
const progressBar = document.getElementById('progress-bar');
const currentScoreElement = document.getElementById('current-score');

const scoreText = document.getElementById('score-text');
const feedbackMsg = document.getElementById('feedback-msg');

// Event Listeners
startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', restartQuiz);

// Initialize Quiz
function startQuiz() {
    score = 0;
    currentQuestionIndex = 0;
    currentScoreElement.textContent = score;
    
    startScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    questionScreen.classList.remove('hidden');

    Swal.fire({
        title: 'Ready?',
        text: 'The quiz starts now. Good luck!',
        icon: 'info',
        timer: 1500,
        showConfirmButton: false
    });

    loadQuestion();
}

// Display Question
function loadQuestion() {
    const currentQuiz = quizData[currentQuestionIndex];

    // Update Progress Indicator & Progress Bar
    progressText.textContent = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
    const progressPercent = ((currentQuestionIndex + 1) / quizData.length) * 100;
    progressBar.style.width = `${progressPercent}%`;

    // Render Question
    questionText.textContent = currentQuiz.question;
    optionsContainer.innerHTML = '';

    // Render Options safely using textContent
    currentQuiz.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.classList.add('option-btn');

        const textSpan = document.createElement('span');
        textSpan.textContent = option; // Safely escape HTML tags like <style> or <script>

        const iconContainer = document.createElement('span');
        iconContainer.classList.add('icon-container');

        button.appendChild(textSpan);
        button.appendChild(iconContainer);

        button.addEventListener('click', () => selectAnswer(index, button));
        optionsContainer.appendChild(button);
    });
}

// Handle Answer Selection
function selectAnswer(selectedIndex, selectedButton) {
    const currentQuiz = quizData[currentQuestionIndex];
    const optionButtons = optionsContainer.querySelectorAll('.option-btn');

    // Disable all options immediately
    optionButtons.forEach(btn => btn.disabled = true);

    if (selectedIndex === currentQuiz.correct) {
        selectedButton.classList.add('correct');
        selectedButton.querySelector('.icon-container').innerHTML = `<i class="fa-solid fa-circle-check"></i>`;
        score++;
        currentScoreElement.textContent = score;
    } else {
        selectedButton.classList.add('wrong');
        selectedButton.querySelector('.icon-container').innerHTML = `<i class="fa-solid fa-circle-xmark"></i>`;
        
        // Highlight correct answer
        const correctButton = optionButtons[currentQuiz.correct];
        correctButton.classList.add('correct');
        correctButton.querySelector('.icon-container').innerHTML = `<i class="fa-solid fa-circle-check"></i>`;
    }

    // Delay before next question
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizData.length) {
            loadQuestion();
        } else {
            showResult();
        }
    }, 1500);
}

// Show Final Results
function showResult() {
    questionScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');

    const totalQuestions = quizData.length;
    scoreText.textContent = `You scored ${score} out of ${totalQuestions}`;

    let performanceText = '';
    let swalIcon = 'success';

    if (score === totalQuestions) {
        performanceText = "Perfect score! Outstanding performance!";
        swalIcon = 'success';
    } else if (score >= totalQuestions / 2) {
        performanceText = "Good job! You passed the quiz!";
        swalIcon = 'info';
    } else {
        performanceText = "Keep practicing! You can do better next time.";
        swalIcon = 'warning';
    }

    feedbackMsg.textContent = performanceText;

    Swal.fire({
        title: 'Quiz Finished!',
        text: `Your Score: ${score}/${totalQuestions}`,
        icon: swalIcon,
        confirmButtonText: 'View Summary',
        confirmButtonColor: '#4f46e5'
    });
}

// Reset Quiz
function restartQuiz() {
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
}