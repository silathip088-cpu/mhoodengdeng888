document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Select elements to animate
    const items = document.querySelectorAll('.tech-card, .section-header');

    items.forEach(item => {
        item.style.opacity = "0";
        item.style.transform = "translateY(30px)";
        item.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
        observer.observe(item);
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});

// --- QUIZ LOGIC ---

let currentSet = 0;
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];

function startQuiz(setIndex) {
    currentSet = setIndex;
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = new Array(10).fill(null); // Reset answers

    // UI Updates
    const selector = document.getElementById('quiz-selector');
    const results = document.getElementById('quiz-results');
    const interface = document.getElementById('quiz-interface');

    if (selector) selector.style.display = 'none';
    if (results) results.style.display = 'none';
    if (interface) interface.style.display = 'block';

    updateQuestionDisplay();
}

function updateQuestionDisplay() {
    if (typeof quizData === 'undefined' || !quizData[currentSet]) {
        console.error("Quiz data not loaded or invalid set");
        return;
    }

    const questionData = quizData[currentSet][currentQuestionIndex];

    // Update Counter
    document.getElementById('question-counter').innerText = `ข้อที่ ${currentQuestionIndex + 1}/10`;
    document.getElementById('score-display').innerText = `คะแนน: ${score}`;

    // Update Text
    document.getElementById('question-text').innerText = questionData.question;

    // Generate Options
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = ''; // Clear previous

    questionData.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'btn glass option-btn';
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(index);
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(selectedIndex) {
    const correctIndex = quizData[currentSet][currentQuestionIndex].correct;

    if (selectedIndex === correctIndex) {
        score++;
    }

    userAnswers[currentQuestionIndex] = selectedIndex;
    nextQuestion();
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < 10) {
        updateQuestionDisplay();
    } else {
        showResults();
    }
}

function showResults() {
    document.getElementById('quiz-interface').style.display = 'none';
    document.getElementById('quiz-results').style.display = 'block';

    document.getElementById('final-score').innerText = score;

    let feedback = "";
    if (score >= 8) feedback = "สุดยอด! คุณมีความรู้เรื่องนี้ดีมาก";
    else if (score >= 5) feedback = "ทำได้ดี! เรียนรู้เพิ่มเติมอีกนิดรับรองเก่งแน่";
    else feedback = "ไม่ต้องเสียใจ ลองทบทวนบทเรียนแล้วมาทำใหม่นะ";

    document.getElementById('feedback-text').innerText = feedback;
}

function resetQuiz() {
    document.getElementById('quiz-results').style.display = 'none';
    document.getElementById('quiz-selector').style.display = 'flex';
    score = 0;
    currentQuestionIndex = 0;
}
