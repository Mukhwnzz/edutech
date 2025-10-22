// Flashcards functionality
class FlashcardManager {
    constructor() {
        this.flashcards = [];
        this.currentCardIndex = 0;
        this.isFlipped = false;
        this.loadFlashcards();
    }

    loadFlashcards() {
        // Sample flashcards data
        this.flashcards = [
            {
                question: "What is the purpose of the 'let' keyword in JavaScript?",
                answer: "The 'let' keyword declares a block-scoped variable that can be reassigned."
            },
            {
                question: "What is a closure in JavaScript?",
                answer: "A closure is a function that has access to variables in its outer scope even after the outer function has returned."
            },
            {
                question: "What is the difference between == and === in JavaScript?",
                answer: "== performs type coercion before comparison, while === checks both value and type without coercion."
            },
            {
                question: "What is the virtual DOM in React?",
                answer: "The virtual DOM is a lightweight copy of the actual DOM that allows React to efficiently update and render components."
            },
            {
                question: "What is responsive web design?",
                answer: "Responsive web design is an approach that makes web pages render well on a variety of devices and window sizes."
            }
        ];
        
        this.showCurrentCard();
    }

    showCurrentCard() {
        if (this.flashcards.length === 0) return;

        const card = this.flashcards[this.currentCardIndex];
        document.getElementById('flashcardQuestion').textContent = card.question;
        document.getElementById('flashcardAnswer').textContent = card.answer;
        document.getElementById('cardCounter').textContent = 
            `Card ${this.currentCardIndex + 1} of ${this.flashcards.length}`;
        
        // Reset card to front
        document.querySelector('.flashcard').classList.remove('flipped');
        this.isFlipped = false;
    }

    nextCard() {
        if (this.currentCardIndex < this.flashcards.length - 1) {
            this.currentCardIndex++;
            this.showCurrentCard();
            this.updateProgress();
        }
    }

    previousCard() {
        if (this.currentCardIndex > 0) {
            this.currentCardIndex--;
            this.showCurrentCard();
        }
    }

    flipCard() {
        const flashcard = document.querySelector('.flashcard');
        flashcard.classList.toggle('flipped');
        this.isFlipped = !this.isFlipped;
    }

    updateProgress() {
        // Update progress after studying multiple cards
        if (this.currentCardIndex % 3 === 0) {
            window.learningPlatform.userProgress.flashcardsStudied++;
            window.learningPlatform.saveProgress();
            window.learningPlatform.updateProgressDisplay();
        }
    }

    addFlashcard(question, answer) {
        this.flashcards.push({ question, answer });
        this.showCurrentCard();
    }
}

// Global flashcard functions
function nextCard() {
    window.flashcardManager.nextCard();
}

function previousCard() {
    window.flashcardManager.previousCard();
}

function flipCard() {
    window.flashcardManager.flipCard();
}

// Initialize flashcards when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.flashcardManager = new FlashcardManager();
});