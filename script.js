// ============================================
// EXAM PORTAL - JavaScript Logic
// ============================================

const quizData = [
    { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"], correct: 0 },
    { question: "Which language runs natively in web browsers?", options: ["Python", "Java", "JavaScript", "C#"], correct: 2 },
    { question: "What does CSS stand for?", options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Colorful Style Sheets"], correct: 1 },
    { question: "Which array method adds an element to the end?", options: [".push()", ".pop()", ".shift()", ".unshift()"], correct: 0 },
    { question: "What is the result of: 3 + '3' in JavaScript?", options: ["6", "33", "NaN", "Error"], correct: 1 },
    { question: "Which CSS property enables flexbox?", options: ["display: flex", "position: flex", "layout: flex", "flex: true"], correct: 0 },
    { question: "What keyword declares a constant?", options: ["var", "let", "const", "static"], correct: 2 },
    { question: "Which HTML tag is for navigation?", options: ["<div>", "<nav>", "<header>", "<section>"], correct: 1 },
    { question: "What does API stand for?", options: ["Application Programming Interface", "Advanced Program Integration", "Automated Process Interface", "Application Process Integration"], correct: 0 },
    { question: "Which method selects by ID?", options: ["querySelector()", "getElementById()", "getElementsByClass()", "selectElement()"], correct: 1 }
];

let currentIndex = 0;
let score = 0;
let answeredQuestions = new Array(quizData.length).fill(false);
let selectedAnswers = new Array(quizData.length).fill(null);

// DOM Elements
const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const endScreen = document.getElementById('endScreen');
const startBtn = document.getElementById('startBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const submitExamBtn = document.getElementById('submitExamBtn');
const restartBtn = document.getElementById('restartBtn');
const questionEl = document.getElementById('question');
const questionNumberEl = document.getElementById('questionNumber');
const optionsEl = document.getElementById('options');
const feedbackEl = document.getElementById('feedback');
const feedbackText = document.getElementById('feedbackText');
const progressBadge = document.getElementById('progressBadge');
const progressFill = document.getElementById('progressFill');
const questionGrid = document.getElementById('questionGrid');
const sidebarScore = document.getElementById('sidebarScore');
const finalScore = document.getElementById('finalScore');
const correctCountEl = document.getElementById('correctCount');
const wrongCountEl = document.getElementById('wrongCount');
const accuracyEl = document.getElementById('accuracy');
const resultIcon = document.getElementById('resultIcon');
const resultTitle = document.getElementById('resultTitle');
const resultMessage = document.getElementById('resultMessage');
const scoreRingFill = document.getElementById('scoreRingFill');

function startExam() {
    currentIndex = 0;
    score = 0;
    answeredQuestions = new Array(quizData.length).fill(false);
    selectedAnswers = new Array(quizData.length).fill(null);
    showScreen('quizScreen');
    buildQuestionGrid();
    loadQuestion();
    updateSidebar();
}

function loadQuestion() {
    // Reset UI
    feedbackEl.classList.add('hidden');
    optionsEl.innerHTML = '';
    
    // Get current question data
    const qData = quizData[currentIndex];
    
    // Update question display
    questionEl.textContent = qData.question;
    questionNumberEl.textContent = 'Question ' + (currentIndex + 1);
    progressBadge.textContent = 'Question ' + (currentIndex + 1) + ' of ' + quizData.length;
    progressFill.style.width = ((currentIndex + 1) / quizData.length * 100) + '%';
    
    // Option letters
    const letters = ['A', 'B', 'C', 'D'];
    
    // Create option buttons using a FOR loop
    for (let i = 0; i < qData.options.length; i++) {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        
        // Create letter span
        const letterSpan = document.createElement('span');
        letterSpan.className = 'option-letter';
        letterSpan.textContent = letters[i];
        
        // Create text span
        const textSpan = document.createElement('span');
        textSpan.textContent = qData.options[i];
        
        // Append to button
        btn.appendChild(letterSpan);
        btn.appendChild(textSpan);
        
        // If this question was already answered, show correct/wrong states
        if (answeredQuestions[currentIndex]) {
            btn.classList.add('disabled');
            if (i === qData.correct) {
                btn.classList.add('correct');
            }
            if (i === selectedAnswers[currentIndex] && i !== qData.correct) {
                btn.classList.add('wrong');
            }
        }
        
        // Add click event
        btn.addEventListener('click', function() {
            checkAnswer(i);
        });
        
        // Add to options container
        optionsEl.appendChild(btn);
    }
    
    // Update navigation buttons
    updateNavButtons();
    updateGridHighlight();
}

function checkAnswer(selectedIndex) {
    // Prevent answering twice
    if (answeredQuestions[currentIndex]) return;
    
    const qData = quizData[currentIndex];
    const isCorrect = selectedIndex === qData.correct;
    
    // Mark as answered
    answeredQuestions[currentIndex] = true;
    selectedAnswers[currentIndex] = selectedIndex;
    
    // Update score
    if (isCorrect) {
        score += 10;
    }
    
    // Update all option buttons to show correct/wrong
    const allOptions = document.querySelectorAll('#options .option-btn');
    for (let i = 0; i < allOptions.length; i++) {
        allOptions[i].classList.add('disabled');
        if (i === qData.correct) {
            allOptions[i].classList.add('correct');
        }
        if (i === selectedIndex && !isCorrect) {
            allOptions[i].classList.add('wrong');
        }
    }
    
    // Show feedback
    feedbackEl.classList.remove('hidden');
    if (isCorrect) {
        feedbackEl.className = 'feedback-box correct-fb';
        feedbackText.textContent = 'Correct answer!';
    } else {
        feedbackEl.className = 'feedback-box wrong-fb';
        feedbackText.textContent = 'Incorrect. The answer is: ' + qData.options[qData.correct];
    }
    
    // Update sidebar
    updateSidebar();
    updateNavButtons();
}

function nextQuestion() {
    if (currentIndex < quizData.length - 1) {
        currentIndex++;
        loadQuestion();
    }
}

function prevQuestion() {
    if (currentIndex > 0) {
        currentIndex--;
        loadQuestion();
    }
}

function goToQuestion(index) {
    currentIndex = index;
    loadQuestion();
}

function updateNavButtons() {
    if (currentIndex === 0) {
        prevBtn.classList.add('hidden');
    } else {
        prevBtn.classList.remove('hidden');
    }
    
    if (currentIndex >= quizData.length - 1) {
        nextBtn.classList.add('hidden');
    } else {
        nextBtn.classList.remove('hidden');
    }
}

function updateSidebar() {
    sidebarScore.textContent = 'Score: ' + score;
    buildQuestionGrid();
    
    // Show submit button only when ALL questions are answered
    const allAnswered = answeredQuestions.every(function(a) { return a === true; });
    if (allAnswered) {
        submitExamBtn.classList.remove('hidden');
    } else {
        submitExamBtn.classList.add('hidden');
    }
}

function buildQuestionGrid() {
    questionGrid.innerHTML = '';
    
    for (let i = 0; i < quizData.length; i++) {
        const btn = document.createElement('button');
        btn.className = 'grid-btn';
        btn.textContent = i + 1;
        
        if (i === currentIndex) {
            btn.classList.add('current');
        }
        if (answeredQuestions[i]) {
            btn.classList.add('answered');
        }
        
        btn.addEventListener('click', function() {
            goToQuestion(i);
        });
        
        questionGrid.appendChild(btn);
    }
}

function updateGridHighlight() {
    const gridBtns = document.querySelectorAll('.grid-btn');
    for (let i = 0; i < gridBtns.length; i++) {
        gridBtns[i].classList.remove('current');
        if (i === currentIndex) {
            gridBtns[i].classList.add('current');
        }
    }
}

function submitExam() {
    endExam();
}

function endExam() {
    showScreen('endScreen');
    
    const total = quizData.length;
    
    // Calculate correct answers
    let correctCount = 0;
    for (let i = 0; i < quizData.length; i++) {
        if (answeredQuestions[i] && selectedAnswers[i] === quizData[i].correct) {
            correctCount++;
        }
    }
    
    // Calculate wrong answers
    let answeredCount = 0;
    for (let i = 0; i < answeredQuestions.length; i++) {
        if (answeredQuestions[i]) answeredCount++;
    }
    const wrongCount = answeredCount - correctCount;
    const accuracy = Math.round((correctCount / total) * 100);
    
    // Update display
    finalScore.textContent = score;
    correctCountEl.textContent = correctCount;
    wrongCountEl.textContent = wrongCount;
    accuracyEl.textContent = accuracy + '%';
    
    // Animate score ring
    const circumference = 2 * Math.PI * 42;
    const offset = circumference - (accuracy / 100) * circumference;
    scoreRingFill.style.strokeDasharray = circumference;
    scoreRingFill.style.strokeDashoffset = offset;
    
    // Set grade
    let grade, title, msg;
    if (accuracy === 100) {
        grade = 'S'; title = 'Perfect Score'; msg = 'Flawless performance. Mastery demonstrated.';
    } else if (accuracy >= 80) {
        grade = 'A'; title = 'Excellent'; msg = 'Outstanding knowledge and understanding.';
    } else if (accuracy >= 60) {
        grade = 'B'; title = 'Good'; msg = 'Solid performance. Room for improvement.';
    } else if (accuracy >= 40) {
        grade = 'C'; title = 'Average'; msg = 'Basic understanding. Keep studying.';
    } else {
        grade = 'D'; title = 'Needs Work'; msg = 'Review the material and try again.';
    }
    
    resultIcon.textContent = grade;
    resultTitle.textContent = title;
    resultMessage.textContent = msg;
}

function showScreen(screenId) {
    startScreen.classList.add('hidden');
    quizScreen.classList.add('hidden');
    endScreen.classList.add('hidden');
    
    if (screenId === 'startScreen') startScreen.classList.remove('hidden');
    if (screenId === 'quizScreen') quizScreen.classList.remove('hidden');
    if (screenId === 'endScreen') endScreen.classList.remove('hidden');
}

// Event Listeners
startBtn.addEventListener('click', startExam);
prevBtn.addEventListener('click', prevQuestion);
nextBtn.addEventListener('click', nextQuestion);
submitExamBtn.addEventListener('click', submitExam);
restartBtn.addEventListener('click', startExam);

// Initialize
showScreen('startScreen');