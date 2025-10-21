/**
 * Storage Manager - Handles localStorage operations
 * Note: In-memory fallback for Claude.ai environment
 */

const StorageManager = (function() {
    // In-memory storage as fallback
    const memoryStorage = {
        playerScore: 0,
        computerScore: 0
    };

    // Check if localStorage is available
    const isLocalStorageAvailable = () => {
        try {
            const test = '__storage_test__';
            localStorage.setItem(test, test);
            localStorage.removeItem(test);
            return true;
        } catch (e) {
            return false;
        }
    };

    const useLocalStorage = isLocalStorageAvailable();

    return {
        // Get scores from storage
        getScores: function() {
            if (useLocalStorage) {
                return {
                    playerScore: parseInt(localStorage.getItem('playerScore')) || 0,
                    computerScore: parseInt(localStorage.getItem('computerScore')) || 0
                };
            }
            return { ...memoryStorage };
        },

        // Save scores to storage
        saveScores: function(playerScore, computerScore) {
            if (useLocalStorage) {
                localStorage.setItem('playerScore', playerScore.toString());
                localStorage.setItem('computerScore', computerScore.toString());
            } else {
                memoryStorage.playerScore = playerScore;
                memoryStorage.computerScore = computerScore;
            }
        },

        // Reset scores
        resetScores: function() {
            if (useLocalStorage) {
                localStorage.setItem('playerScore', '0');
                localStorage.setItem('computerScore', '0');
            } else {
                memoryStorage.playerScore = 0;
                memoryStorage.computerScore = 0;
            }
        }
    };
})();