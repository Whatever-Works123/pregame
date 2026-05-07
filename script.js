/**
 * Global App State
 */
let gameState = {
    score: 0,
    username: 'User123'
};

/**
 * Navigation Logic
 */
function navigate(targetId) {
    const mainContainer = document.getElementById('main');
    const secretContainer = document.getElementById('secret');
    const allPages = document.querySelectorAll('.page');

    // 1. Determine if we are switching "Worlds"
    const currentlyInSecret = (secretContainer.style.display === 'flex');
    const movingToSecret = targetId.startsWith('secret');

    // Logic: If we are swapping from Main to Secret, or Secret to Main,
    // force the targetId to be the respective "Home" page.
    if (movingToSecret && !currentlyInSecret) {
        targetId = 'secrethome'; 
    } else if (!movingToSecret && currentlyInSecret) {
        targetId = 'home';
    }

    // Save the finalized page to localStorage
    localStorage.setItem('lastPage', targetId);

    // 2. Hide every single page first
    allPages.forEach(page => {
        page.style.display = 'none';
        page.classList.remove('page-active');
    });

    // 3. Show the correct Container and Page
    if (targetId.startsWith('secret')) {
        if (mainContainer) mainContainer.style.display = 'none';
        if (secretContainer) secretContainer.style.display = 'flex';

        const targetPage = document.getElementById(targetId);
        if (targetPage) {
            targetPage.style.display = 'block';
            targetPage.classList.add('page-active');
        }

        if (targetId === 'secretgames') startGame();
    } else {
        if (secretContainer) secretContainer.style.display = 'none';
        if (mainContainer) mainContainer.style.display = 'flex';

        const targetPage = document.getElementById(targetId) || document.getElementById('home');
        if (targetPage) {
            targetPage.style.display = 'block';
            targetPage.classList.add('page-active');
        }
    }
}

/**
 * Theme & Initialization
 */
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('darkmode');
    }

    const themeButtons = document.querySelectorAll('.theme-toggle');
    themeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            document.body.classList.toggle('darkmode');
            const isDark = document.body.classList.contains('darkmode');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
    });

    const savedData = localStorage.getItem('myAppState');
    if (savedData) {
        gameState = JSON.parse(savedData);
    }

    // Initial load: Just navigate to whatever was saved
    const lastPage = localStorage.getItem('lastPage') || 'home';
    navigate(lastPage);
});

window.addEventListener('beforeunload', () => {
    localStorage.setItem('myAppState', JSON.stringify(gameState));
});

function startGame() {
    const canvas = document.getElementById('asteroid');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'green';
    ctx.fillRect(10, 10, 150, 100);
    ctx.fillStyle = 'white';
    ctx.font = '20px Arial';
    ctx.fillText("Game Loaded!", 20, 50);
}
