/**
 * Game Logic Manager
 */

const GameManager = {
    choices: ['rock', 'paper', 'scissors'],
    playerScore: 0,
    computerScore: 0,

    // Initialize game
    init: function() {
        const scores = StorageManager.getScores();
        this.playerScore = scores.playerScore;
        this.computerScore = scores.computerScore;
        this.updateScoreDisplay();
    },

    // Get computer's random choice
    getComputerChoice: function() {
        const randomIndex = Math.floor(Math.random() * this.choices.length);
        return this.choices[randomIndex];
    },

    // Determine winner
    determineWinner: function(playerChoice, computerChoice) {
        if (playerChoice === computerChoice) {
            return 'tie';
        }

        const winConditions = {
            rock: 'scissors',
            paper: 'rock',
            scissors: 'paper'
        };

        if (winConditions[playerChoice] === computerChoice) {
            return 'player';
        } else {
            return 'computer';
        }
    },

    // Play round
    playRound: function(playerChoice) {
        const computerChoice = this.getComputerChoice();
        const winner = this.determineWinner(playerChoice, computerChoice);

        // Update scores
        if (winner === 'player') {
            this.playerScore++;
        } else if (winner === 'computer') {
            this.computerScore++;
        }

        // Save scores
        StorageManager.saveScores(this.playerScore, this.computerScore);
        this.updateScoreDisplay();

        return {
            playerChoice,
            computerChoice,
            winner
        };
    },

    // Update score display
    updateScoreDisplay: function() {
        const playerScoreElement = document.getElementById('playerScore');
        const computerScoreElement = document.getElementById('computerScore');

        if (playerScoreElement) {
            playerScoreElement.textContent = this.playerScore;
        }
        if (computerScoreElement) {
            computerScoreElement.textContent = this.computerScore;
        }
    },

    // Reset game
    resetGame: function() {
        this.playerScore = 0;
        this.computerScore = 0;
        StorageManager.resetScores();
        this.updateScoreDisplay();
    },

    // Get result message
    getResultMessage: function(winner) {
        if (winner === 'player') {
            return 'You Win!';
        } else if (winner === 'computer') {
            return 'You Lost!';
        } else {
            return "It's a Tie!";
        }
    }
};