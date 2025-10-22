// Quiz functionality
class QuizManager {
    constructor() {
        this.questions = [];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.userAnswers = [];
        this.quizStarted = false;
        this.loadQuestions();
    }

    loadQuestions() {
        // Sample quiz questions
        this.questions = [
            {
                question: "What does HTML stand for?",
                options: [
                    "Hyper Text Markup Language",
                    "High Tech Modern Language",
                    "Hyper Transfer Markup Language",
                    "Home Tool Markup Language"
                ],
                correctAnswer: 0
            },
            {
                question: "Which language is used for styling web pages?",
                options: ["HTML", "JavaScript", "CSS", "Python"],
                correctAnswer: 2
            },
            {
                question: "What is JavaScript primarily used for?",
                options: [
                    "Styling web pages",
                    "Server-side programming",
                    "Adding interactivity to web pages",
                    "Database management"
                ],
                correctAnswer: 2
            },
            {
                question: "Which of the following is a JavaScript framework?",
                options: ["Django", "Laravel", "React", "Flask"],
                correctAnswer: 2
            },
            {
                question: "What does CSS stand for?",
                options: [
                    "Computer Style Sheets",
                    "Creative Style System",
                    "Cascading Style Sheets",
                    "Colorful Style Sheets"
                ],
                correctAnswer: 2
            }
        ];
    }

    startQuiz() {
        this.quizStarted = true;
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.userAnswers = [];
        this.showQuestion();
        this.updateQuizUI();
    }

    showQuestion() {
        if (this.currentQuestionIndex >= this.questions.length) {
            this.endQuiz();
            return;
        }

        const question = this.questions[this.currentQuestionIndex];
        const questionContainer = document.getElementById('questionContainer');
        
        questionContainer.innerHTML = `
            <h3>${question.question}</h3>
            <div class="options-container">
                ${question.options.map((option, index) => `
                    <div class="option" onclick="quizManager.selectAnswer(${index})">
                        ${option}
                    </div>
                `).join('')}
            </div>
        `;

        this.updateNavigation();
    }

    selectAnswer(optionIndex) {
        // Remove previous selection
        document.querySelectorAll('.option').forEach(option => {
            option.classList.remove('selected');
        });

        // Add selection to current option
        event.target.classList.add('selected');
        
        this.userAnswers[this.currentQuestionIndex] = optionIndex;
        
        // Auto-advance after short delay
        setTimeout(() => {
            if (this.currentQuestionIndex < this.questions.length - 1) {
                this.nextQuestion();
            } else {
                this.endQuiz();
            }
        }, 1000);
    }

    nextQuestion() {
        if (this.currentQuestionIndex < this.questions.length - 1) {
            this.currentQuestionIndex++;
            this.showQuestion();
        }
    }

    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.showQuestion();
        }
    }

    updateNavigation() {
        document.getElementById('questionNumber').textContent = 
            `Question ${this.currentQuestionIndex + 1} of ${this.questions.length}`;
        document.getElementById('score').textContent = `Score: ${this.score}`;
        
        document.getElementById('prevBtn').disabled = this.currentQuestionIndex === 0;
        document.getElementById('nextBtn').style.display = 
            this.currentQuestionIndex === this.questions.length - 1 ? 'none' : 'block';
    }

    endQuiz() {
        this.calculateScore();
        
        const questionContainer = document.getElementById('questionContainer');
        questionContainer.innerHTML = `
            <div class="quiz-results">
                <h3>Quiz Completed!</h3>
                <p>Your score: ${this.score} out of ${this.questions.length}</p>
                <p>Percentage: ${((this.score / this.questions.length) * 100).toFixed(1)}%</p>
                <button class="quiz-button" onclick="quizManager.restartQuiz()">Take Quiz Again</button>
            </div>
        `;

        // Update global progress
        window.learningPlatform.userProgress.quizzesTaken++;
        window.learningPlatform.userProgress.quizScores.push(this.score);
        window.learningPlatform.saveProgress();
        window.learningPlatform.updateProgressDisplay();
    }

    calculateScore() {
        this.score = 0;
        this.questions.forEach((question, index) => {
            if (this.userAnswers[index] === question.correctAnswer) {
                this.score++;
            }
        });
    }

    restartQuiz() {
        this.quizStarted = false;
        document.getElementById('quizStart').style.display = 'block';
        document.getElementById('quizArea').style.display = 'none';
    }

    updateQuizUI() {
        document.getElementById('quizStart').style.display = 'none';
        document.getElementById('quizArea').style.display = 'block';
    }
}

// Global quiz functions
function startQuiz() {
    if (!window.quizManager) {
        window.quizManager = new QuizManager();
    }
    window.quizManager.startQuiz();
}

function nextQuestion() {
    window.quizManager.nextQuestion();
}

function previousQuestion() {
    window.quizManager.previousQuestion();
}

// Initialize quiz when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.quizManager = new QuizManager();
});