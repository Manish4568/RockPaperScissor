/**
 * Animation Manager - Handles all animations and visual effects
 */

const AnimationManager = {
    // Create confetti effect
    createConfetti: function(container) {
        const colors = ['#FFA943', '#0074B6', '#2DD881', '#FF6B6B', '#4ECDC4', '#FFE66D'];
        const confettiCount = 50;

        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'absolute';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.opacity = '1';
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            
            container.appendChild(confetti);

            // Animate confetti falling
            this.animateConfetti(confetti);
        }
    },

    animateConfetti: function(element) {
        const duration = Math.random() * 3 + 2; // 2-5 seconds
        const endPosition = window.innerHeight + 10;
        const horizontalMovement = (Math.random() - 0.5) * 200;

        element.animate([
            {
                transform: `translateY(0) translateX(0) rotate(0deg)`,
                opacity: 1
            },
            {
                transform: `translateY(${endPosition}px) translateX(${horizontalMovement}px) rotate(${Math.random() * 720}deg)`,
                opacity: 0
            }
        ], {
            duration: duration * 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });

        // Remove element after animation
        setTimeout(() => {
            element.remove();
        }, duration * 1000);
    },

    // Show celebration modal with animation
    showCelebration: function(modalElement, confettiContainer) {
        modalElement.classList.remove('hidden');
        confettiContainer.innerHTML = ''; // Clear previous confetti
        this.createConfetti(confettiContainer);
    },

    // Fade in element
    fadeIn: function(element, duration = 300) {
        element.style.opacity = '0';
        element.classList.remove('hidden');
        
        let start = null;
        const animate = (timestamp) => {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            const opacity = Math.min(progress / duration, 1);
            
            element.style.opacity = opacity.toString();
            
            if (progress < duration) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    },

    // Fade out element
    fadeOut: function(element, duration = 300) {
        let start = null;
        const animate = (timestamp) => {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            const opacity = Math.max(1 - (progress / duration), 0);
            
            element.style.opacity = opacity.toString();
            
            if (progress < duration) {
                requestAnimationFrame(animate);
            } else {
                element.classList.add('hidden');
            }
        };
        
        requestAnimationFrame(animate);
    }
};