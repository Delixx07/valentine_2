// ========================================
// Valentine Website - Interactive Script
// ========================================

// Initialize variables
let loveLevel = 0;
const maxLoveLevel = 100;
let noButtonClickCount = 0;

// ========================================
// Floating Hearts Animation
// ========================================
function createFloatingHeart() {
    const heartsContainer = document.getElementById('hearts-container');
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = ['❤️', '💕', '💖', '💗', '💝'][Math.floor(Math.random() * 5)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
    heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
    
    heartsContainer.appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, 8000);
}

// Create hearts periodically
setInterval(createFloatingHeart, 800);

// ========================================
// Screen Transitions
// ========================================
const openingScreen = document.getElementById('opening-screen');
const messageScreen = document.getElementById('message-screen');
const startButton = document.getElementById('start-button');

startButton.addEventListener('click', () => {
    // Add click animation
    startButton.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        openingScreen.classList.remove('active');
        messageScreen.classList.add('active');
        
        // Show music player
        const musicPlayer = document.getElementById('music-player');
        musicPlayer.classList.add('show');
        
        // Try to auto-play music (may be blocked by browser)
        const bgMusic = document.getElementById('bg-music');
        const playPromise = bgMusic.play();
        
        if (playPromise !== undefined) {
            playPromise.then(() => {
                // Music started playing
                document.getElementById('music-toggle').classList.add('playing');
            }).catch(() => {
                // Auto-play was prevented
                console.log('Auto-play prevented. User can click music button to play.');
            });
        }
        
        // Start initial animations
        setTimeout(() => {
            animateLetter();
        }, 500);
    }, 300);
});

// ========================================
// Music Player Controls
// ========================================
const bgMusic = document.getElementById('bg-music');
const musicToggle = document.getElementById('music-toggle');
let isPlaying = false;

musicToggle.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        musicToggle.classList.remove('playing');
        isPlaying = false;
    } else {
        bgMusic.play();
        musicToggle.classList.add('playing');
        isPlaying = true;
    }
});

// ========================================
// Interactive Letter Animation
// ========================================
function animateLetter() {
    const letter = document.getElementById('interactive-letter');
    
    // Add subtle tilt effect on mouse move
    letter.addEventListener('mousemove', (e) => {
        const rect = letter.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        letter.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    
    letter.addEventListener('mouseleave', () => {
        letter.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
}

// ========================================
// Love Counter
// ========================================
const loveFill = document.getElementById('love-progress');
const lovePercentage = document.getElementById('love-percentage');
const increaseLoveBtn = document.getElementById('increase-love');

increaseLoveBtn.addEventListener('click', () => {
    if (loveLevel < maxLoveLevel) {
        loveLevel += Math.floor(Math.random() * 10) + 5;
        
        if (loveLevel > maxLoveLevel) {
            loveLevel = maxLoveLevel;
        }
        
        updateLoveProgress();
        
        // Create hearts animation
        for (let i = 0; i < 5; i++) {
            setTimeout(() => createFloatingHeart(), i * 100);
        }
        
        // Button animation
        increaseLoveBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            increaseLoveBtn.style.transform = 'scale(1)';
        }, 100);
        
        // Change button text when maxed
        if (loveLevel >= maxLoveLevel) {
            increaseLoveBtn.textContent = 'YEY i know u love me 💯';
            increaseLoveBtn.style.background = 'linear-gradient(135deg, #4cd964 0%, #5ac8fa 100%)';
            createConfetti();
        }
    }
});

function updateLoveProgress() {
    loveFill.style.width = loveLevel + '%';
    lovePercentage.textContent = loveLevel + '%';
    
    // Add glow effect
    loveFill.style.boxShadow = `0 0 ${loveLevel / 2}px rgba(255, 107, 157, 0.8)`;
}

// ========================================
// Reason Cards Interaction
// ========================================
const reasonCards = document.querySelectorAll('.reason-card');

reasonCards.forEach((card, index) => {
    card.addEventListener('click', () => {
        // Add clicked animation
        card.style.transform = 'scale(1.1)';
        
        // Create hearts
        for (let i = 0; i < 3; i++) {
            setTimeout(() => createFloatingHeart(), i * 80);
        }
        
        // Reset animation
        setTimeout(() => {
            card.style.transform = 'translateY(-10px) scale(1.05)';
        }, 200);
    });
    
    // Add shimmer effect on hover
    card.addEventListener('mouseenter', () => {
        card.style.background = 'rgba(255, 255, 255, 0.15)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.background = 'rgba(255, 255, 255, 0.05)';
    });
});

// ========================================
// Interactive Question
// ========================================
const btnYes = document.getElementById('btn-yes');
const btnNo = document.getElementById('btn-no');
const responseMessage = document.getElementById('response-message');

btnYes.addEventListener('click', () => {
    responseMessage.textContent = '🎉 hehey, aku tau itu. Dan aku lebih lovee youu moreeee 💖';
    responseMessage.className = 'response-message success show';
    
    // Hide no button
    btnNo.style.display = 'none';
    btnYes.textContent = 'YEYYY';
    
    // Create massive confetti
    createConfetti(100);
    
    // Create lots of hearts
    for (let i = 0; i < 20; i++) {
        setTimeout(() => createFloatingHeart(), i * 100);
    }
});

// Function to move button away from cursor
function moveButtonAway(e) {
    const btn = btnNo; // Target the specific button
    
    // Create a spacer to keep layout stable when button moves (becomes absolute)
    if (btn.style.position !== 'absolute') {
        const spacer = document.createElement('div');
        spacer.style.width = btn.offsetWidth + 'px';
        spacer.style.height = btn.offsetHeight + 'px';
        spacer.style.display = 'inline-block';
        spacer.style.flex = '0 0 auto'; // Prevent resizing in flex
        // Insert spacer before the button to hold its place
        btn.parentNode.insertBefore(spacer, btn);
    }
    
    // Get button dimensions
    const btnRect = btn.getBoundingClientRect();
    const btnWidth = btnRect.width;
    const btnHeight = btnRect.height;
    
    // Calculate center of button
    const centerX = btnRect.left + btnWidth / 2;
    const centerY = btnRect.top + btnHeight / 2;
    
    // Calculate direction vector from cursor to button center
    const deltaX = centerX - e.clientX;
    const deltaY = centerY - e.clientY;
    
    // Calculate angle
    let angle = Math.atan2(deltaY, deltaX);
    if (Math.abs(deltaX) < 1 && Math.abs(deltaY) < 1) {
        angle = Math.random() * Math.PI * 2;
    }
    
    // Move a small distance
    const distance = 80 + Math.random() * 70;
    
    // Get container dimensions
    const container = document.querySelector('.question-container');
    const containerRect = container.getBoundingClientRect();
    
    // Current button center relative to container
    const currentBtnLeft = btnRect.left - containerRect.left;
    const currentBtnTop = btnRect.top - containerRect.top;
    
    // Calculate new potential position
    let newLeft = currentBtnLeft + Math.cos(angle) * distance;
    let newTop = currentBtnTop + Math.sin(angle) * distance;
    
    // Calculate safe boundaries
    const padding = 20;
    const maxX = container.offsetWidth - btnWidth - padding;
    const maxY = container.offsetHeight - btnHeight - padding;
    const minX = padding;
    const minY = padding;
    
    // Clamp values
    if (newLeft < minX) newLeft = minX + 20;
    if (newLeft > maxX) newLeft = maxX - 20;
    if (newTop < minY) newTop = minY + 20;
    if (newTop > maxY) newTop = maxY - 20;
    
    // Apply new position
    btn.style.position = 'absolute';
    btn.style.left = newLeft + 'px';
    btn.style.top = newTop + 'px';
    
    // Faster transition for snappier feel, but add a small delay to prevent glitching
    // If it's already moving, we want it to move again instantly
    btn.style.transition = 'all 0.35s cubic-bezier(0.25, 1, 0.5, 1)';
}

// Add throttling to prevent excessive calculations during rapid mouse movements
let isMoving = false;
btnNo.addEventListener('mouseover', (e) => {
    if (!isMoving) {
        isMoving = true;
        moveButtonAway(e);
        
        // Reset flag after a short delay
        setTimeout(() => {
            isMoving = false;
        }, 150);
    }
});

// Keep click event just in case (e.g. mobile tap)
btnNo.addEventListener('click', (e) => {
    noButtonClickCount++;
    moveButtonAway(e);
});

// ========================================
// Confetti Animation
// ========================================
function createConfetti(amount = 50) {
    const confettiContainer = document.getElementById('confetti-container');
    const colors = ['#ff6b9d', '#c94b8b', '#ffc1e3', '#764ba2', '#667eea', '#f093fb'];
    
    for (let i = 0; i < amount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = (Math.random() * 10 + 5) + 'px';
            confetti.style.height = (Math.random() * 10 + 5) + 'px';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            confetti.style.animationDelay = (Math.random() * 0.5) + 's';
            
            confettiContainer.appendChild(confetti);
            
            // Remove after animation
            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }, i * 30);
    }
}

// ========================================
// Easter Egg: Secret Love Message
// ========================================
let secretClickCount = 0;
const letterSeal = document.querySelector('.letter-seal');

letterSeal.addEventListener('click', () => {
    secretClickCount++;
    
    if (secretClickCount === 3) {
        alert('💕 Secret Message: Kamu adalah hal terbaik yang pernah terjadi dalam hidupku! 💕');
        createConfetti(30);
        secretClickCount = 0;
    }
});

// ========================================
// Interactive Cursor Effect (Optional)
// ========================================
document.addEventListener('mousemove', (e) => {
    // Create subtle sparkle effect on cursor
    if (Math.random() > 0.95) {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'fixed';
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';
        sparkle.style.width = '4px';
        sparkle.style.height = '4px';
        sparkle.style.background = '#ffc1e3';
        sparkle.style.borderRadius = '50%';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '9999';
        sparkle.style.animation = 'sparkle 0.8s ease-out forwards';
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 800);
    }
});

// ========================================
// Initialize
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('💖 Valentine Website Loaded! 💖');
    
    // Start with some initial floating hearts
    for (let i = 0; i < 5; i++) {
        setTimeout(() => createFloatingHeart(), i * 300);
    }

    // Adjust moving text boundaries dynamically
    adjustMovingTextBoundaries();
});

// ========================================
// Moving Text Boundaries
// ========================================
function adjustMovingTextBoundaries() {
    const movingText = document.getElementById('moving-text');
    if (movingText) {
        // Calculate text width dynamically
        const textWidth = movingText.offsetWidth;
        
        // Update CSS custom property for animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes moveHorizontal {
                0% { left: 0; }
                50% { left: calc(100% - ${textWidth + 20}px); }
                100% { left: 0; }
            }
        `;
        document.head.appendChild(style);
    }
}

// Adjust on window resize
window.addEventListener('resize', adjustMovingTextBoundaries);


// ========================================
// Keyboard Shortcuts (Easter Egg)
// ========================================
document.addEventListener('keydown', (e) => {
    // Press 'L' for Love
    if (e.key.toLowerCase() === 'l') {
        createFloatingHeart();
    }
    
    // Press 'C' for Confetti
    if (e.key.toLowerCase() === 'c') {
        createConfetti(20);
    }
    
    // Press 'H' for Hearts explosion
    if (e.key.toLowerCase() === 'h') {
        for (let i = 0; i < 10; i++) {
            setTimeout(() => createFloatingHeart(), i * 100);
        }
    }
});
