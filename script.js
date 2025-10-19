// Quiz Game JavaScript
class QuizGame {
    constructor() {
        this.questions = [
            {
                "question": "1. What does CPU stand for?",
                "options": ["A. Central Processing Unit", "B. Central Programming Unit", "C. Computer Processing Unit", "D. Control Processing Unit"],
                "answer": "A"
            },
            {
                "question": "2. Which of the following is an output device?",
                "options": ["A. Keyboard", "B. Mouse", "C. Monitor", "D. Scanner"],
                "answer": "C"
            },
            {
                "question": "3. What is the brain of the computer?",
                "options": ["A. CPU", "B. Hard Disk", "C. RAM", "D. Mouse"],
                "answer": "A"
            },
            {
                "question": "4. Which memory is volatile in nature?",
                "options": ["A. ROM", "B. RAM", "C. Hard Disk", "D. CD-ROM"],
                "answer": "B"
            },
            {
                "question": "5. What type of software is an operating system?",
                "options": ["A. Application Software", "B. Utility Software", "C. System Software", "D. Firmware"],
                "answer": "C"
            },
            {
                "question": "6. What does 'www' stand for in a website browser?",
                "options": ["A. World Wide Web", "B. World Wide Window", "C. Wide World Web", "D. Web World Wide"],
                "answer": "A"
            },
            {
                "question": "7. Which key is used to delete text to the right of the cursor?",
                "options": ["A. Backspace", "B. Delete", "C. Shift", "D. Insert"],
                "answer": "B"
            },
            {
                "question": "8. Which of the following is not a computer language?",
                "options": ["A. Python", "B. HTML", "C. Java", "D. Microsoft"],
                "answer": "D"
            },
            {
                "question": "9. What is the full form of 'IP' in IP address?",
                "options": ["A. Internet Protocol", "B. Internal Program", "C. Internet Procedure", "D. Internal Process"],
                "answer": "A"
            },
            {
                "question": "10. What is the permanent memory built into your computer called?",
                "options": ["A. RAM", "B. ROM", "C. Hard Disk", "D. Cache"],
                "answer": "B"
            }
        ];
        
        this.currentQuestion = 0;
        this.score = 0;
        this.correctAnswers = 0;
        this.wrongAnswers = 0;
        this.timeLeft = 15;
        this.timer = null;
        this.selectedAnswer = null;
        this.isAnswered = false;
        
        this.initializeElements();
        this.bindEvents();
    }
    
    initializeElements() {
        // Screens
        this.startScreen = document.getElementById('start-screen');
        this.quizScreen = document.getElementById('quiz-screen');
        this.resultsScreen = document.getElementById('results-screen');
        
        // Buttons
        this.startBtn = document.getElementById('start-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.playAgainBtn = document.getElementById('play-again-btn');
        
        // Quiz elements
        this.questionText = document.getElementById('question-text');
        this.optionsContainer = document.getElementById('options-container');
        this.feedback = document.getElementById('feedback');
        this.timerElement = document.getElementById('timer');
        this.progressFill = document.getElementById('progress');
        this.questionCounter = document.getElementById('question-counter');
        
        // Results elements
        this.finalScore = document.getElementById('final-score');
        this.scoreMessage = document.getElementById('score-message');
        this.correctCount = document.getElementById('correct-count');
        this.wrongCount = document.getElementById('wrong-count');
        this.accuracy = document.getElementById('accuracy');
    }
    
    bindEvents() {
        this.startBtn.addEventListener('click', () => this.startQuiz());
        this.nextBtn.addEventListener('click', () => this.nextQuestion());
        this.playAgainBtn.addEventListener('click', () => this.resetQuiz());
        
        // Keyboard support
        document.addEventListener('keydown', (e) => {
            if (this.quizScreen.classList.contains('active')) {
                const key = e.key.toUpperCase();
                if (['A', 'B', 'C', 'D'].includes(key) && !this.isAnswered) {
                    this.selectAnswer(key);
                } else if (e.key === 'Enter' && this.isAnswered) {
                    this.nextQuestion();
                }
            }
        });
    }
    
    startQuiz() {
        this.resetQuiz();
        this.showScreen('quiz-screen');
        this.displayQuestion();
        this.startTimer();
    }
    
    resetQuiz() {
        this.currentQuestion = 0;
        this.score = 0;
        this.correctAnswers = 0;
        this.wrongAnswers = 0;
        this.timeLeft = 15;
        this.selectedAnswer = null;
        this.isAnswered = false;
        
        if (this.timer) {
            clearInterval(this.timer);
        }
        
        this.showScreen('start-screen');
    }
    
    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }
    
    displayQuestion() {
        const question = this.questions[this.currentQuestion];
        this.questionText.textContent = question.question;
        
        // Update progress
        const progress = ((this.currentQuestion + 1) / this.questions.length) * 100;
        this.progressFill.style.width = `${progress}%`;
        this.questionCounter.textContent = `Question ${this.currentQuestion + 1} of ${this.questions.length}`;
        
        // Clear previous options
        this.optionsContainer.innerHTML = '';
        this.feedback.classList.remove('show', 'correct', 'wrong');
        this.nextBtn.style.display = 'none';
        this.isAnswered = false;
        this.selectedAnswer = null;
        
        // Create option buttons
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            optionElement.textContent = option;
            optionElement.dataset.answer = String.fromCharCode(65 + index); // A, B, C, D
            
            optionElement.addEventListener('click', () => {
                if (!this.isAnswered) {
                    this.selectAnswer(optionElement.dataset.answer);
                }
            });
            
            this.optionsContainer.appendChild(optionElement);
        });
    }
    
    selectAnswer(selectedAnswer) {
        if (this.isAnswered) return;
        
        this.selectedAnswer = selectedAnswer;
        this.isAnswered = true;
        
        // Clear timer
        if (this.timer) {
            clearInterval(this.timer);
        }
        
        // Highlight selected option
        document.querySelectorAll('.option').forEach(option => {
            option.classList.remove('selected');
            if (option.dataset.answer === selectedAnswer) {
                option.classList.add('selected');
            }
        });
        
        // Check answer
        const question = this.questions[this.currentQuestion];
        const isCorrect = selectedAnswer === question.answer;
        
        if (isCorrect) {
            this.score++;
            this.correctAnswers++;
            this.showFeedback('Correct! ✅', 'correct');
        } else {
            this.wrongAnswers++;
            this.showFeedback(`Wrong! ❌ The correct answer is ${question.answer}`, 'wrong');
        }
        
        // Highlight correct answer
        document.querySelectorAll('.option').forEach(option => {
            option.classList.add('disabled');
            if (option.dataset.answer === question.answer) {
                option.classList.add('correct');
            } else if (option.dataset.answer === selectedAnswer && !isCorrect) {
                option.classList.add('wrong');
            }
        });
        
        // Show next button
        this.nextBtn.style.display = 'block';
    }
    
    showFeedback(message, type) {
        this.feedback.textContent = message;
        this.feedback.className = `feedback show ${type}`;
    }
    
    nextQuestion() {
        this.currentQuestion++;
        
        if (this.currentQuestion < this.questions.length) {
            this.timeLeft = 15;
            this.displayQuestion();
            this.startTimer();
        } else {
            this.showResults();
        }
    }
    
    startTimer() {
        this.timeLeft = 15;
        this.timerElement.textContent = this.timeLeft;
        this.timerElement.classList.remove('warning');
        
        this.timer = setInterval(() => {
            this.timeLeft--;
            this.timerElement.textContent = this.timeLeft;
            
            if (this.timeLeft <= 5) {
                this.timerElement.classList.add('warning');
            }
            
            if (this.timeLeft <= 0) {
                clearInterval(this.timer);
                if (!this.isAnswered) {
                    this.handleTimeUp();
                }
            }
        }, 1000);
    }
    
    handleTimeUp() {
        this.isAnswered = true;
        this.wrongAnswers++;
        
        // Highlight correct answer
        const question = this.questions[this.currentQuestion];
        document.querySelectorAll('.option').forEach(option => {
            option.classList.add('disabled');
            if (option.dataset.answer === question.answer) {
                option.classList.add('correct');
            }
        });
        
        this.showFeedback(`Time's up! ❌ The correct answer is ${question.answer}`, 'wrong');
        this.nextBtn.style.display = 'block';
    }
    
    showResults() {
        this.showScreen('results-screen');
        
        // Update score display
        this.finalScore.textContent = this.score;
        this.correctCount.textContent = this.correctAnswers;
        this.wrongCount.textContent = this.wrongAnswers;
        
        const accuracy = Math.round((this.correctAnswers / this.questions.length) * 100);
        this.accuracy.textContent = `${accuracy}%`;
        
        // Set score message
        let message = '';
        if (this.score >= 9) {
            message = 'Outstanding! 🌟 You\'re a computer expert!';
        } else if (this.score >= 7) {
            message = 'Excellent! 🎉 Great job on the quiz!';
        } else if (this.score >= 5) {
            message = 'Good try! 👍 Keep learning and improving!';
        } else {
            message = 'Keep learning! 📚 Practice makes perfect!';
        }
        
        this.scoreMessage.textContent = message;
    }
}

// Initialize the quiz game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new QuizGame();
});

// Add some fun animations and effects
document.addEventListener('DOMContentLoaded', () => {
    // Add hover effects to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add click animation to options
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('option')) {
            e.target.style.transform = 'scale(0.95)';
            setTimeout(() => {
                e.target.style.transform = '';
            }, 150);
        }
    });
});
