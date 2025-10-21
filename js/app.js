/**
 * Main Application Controller
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize game
    GameManager.init();

    // DOM Elements
    const gameContainer = document.getElementById('gameContainer');
    const resultSection = document.getElementById('resultSection');
    const playerChoiceDisplay = document.getElementById('playerChoiceDisplay');
    const computerChoiceDisplay = document.getElementById('computerChoiceDisplay');
    const resultText = document.getElementById('resultText');
    const playAgainBtn = document.getElementById('playAgainBtn');
    const celebrationModal = document.getElementById('celebrationModal');
    const celebrationPlayAgain = document.getElementById('celebrationPlayAgain');
    const confetti = document.getElementById('confetti');
    const rulesBtn = document.getElementById('rulesBtn');
    const rulesModal = document.getElementById('rulesModal');
    const closeRulesBtn = document.getElementById('closeRulesBtn');

    // Choice buttons
    const choiceBtns = document.querySelectorAll('.choice-btn');

    // Handle player choice
    choiceBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const playerChoice = this.getAttribute('data-choice');
            handleGamePlay(playerChoice);
        });
    });

    // Handle gameplay
    function handleGamePlay(playerChoice) {
        // Validate input
        if (!playerChoice || !GameManager.choices.includes(playerChoice)) {
            console.error('Invalid choice');
            return;
        }

        const result = GameManager.playRound(playerChoice);
        displayResult(result);
    }

    // Display result
    function displayResult(result) {
        // Hide game container
        gameContainer.classList.add('hidden');

        // Show result section
        resultSection.classList.remove('hidden');

        // Display choices
        displayChoice(playerChoiceDisplay, result.playerChoice);
        displayChoice(computerChoiceDisplay, result.computerChoice);

        // Add winner glow effect
        if (result.winner === 'player') {
            playerChoiceDisplay.classList.add('winner');
            computerChoiceDisplay.classList.remove('winner');
            
            // Show celebration after delay
            setTimeout(() => {
                AnimationManager.showCelebration(celebrationModal, confetti);
            }, 1000);
        } else if (result.winner === 'computer') {
            computerChoiceDisplay.classList.add('winner');
            playerChoiceDisplay.classList.remove('winner');
        } else {
            playerChoiceDisplay.classList.remove('winner');
            computerChoiceDisplay.classList.remove('winner');
        }

        // Display result message
        resultText.textContent = GameManager.getResultMessage(result.winner);
    }

    // Display choice image
    function displayChoice(container, choice) {
        container.innerHTML = `<img src="./assets/images/${choice}.png" alt="${choice}">`;
    }

    // Play again button
    playAgainBtn.addEventListener('click', function() {
        resetGameView();
    });

    // Celebration play again button
    celebrationPlayAgain.addEventListener('click', function() {
        celebrationModal.classList.add('hidden');
        resetGameView();
    });

    // Reset game view
    function resetGameView() {
        resultSection.classList.add('hidden');
        gameContainer.classList.remove('hidden');
        playerChoiceDisplay.classList.remove('winner');
        computerChoiceDisplay.classList.remove('winner');
    }

    // Rules modal
    rulesBtn.addEventListener('click', function() {
        rulesModal.classList.remove('hidden');
    });

    closeRulesBtn.addEventListener('click', function() {
        rulesModal.classList.add('hidden');
    });

    // Close rules modal when clicking outside
    rulesModal.addEventListener('click', function(e) {
        if (e.target === rulesModal) {
            rulesModal.classList.add('hidden');
        }
    });

    // Keyboard accessibility
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            if (!rulesModal.classList.contains('hidden')) {
                rulesModal.classList.add('hidden');
            }
            if (!celebrationModal.classList.contains('hidden')) {
                celebrationModal.classList.add('hidden');
                resetGameView();
            }
        }
    });
});