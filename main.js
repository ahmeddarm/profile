document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initTypingEffect();
});

function initThemeToggle() {
    const body = document.body;
    const savedTheme = localStorage.getItem('theme');

    // Apply saved theme
    if (savedTheme === 'light') {
        body.classList.add('light-theme');
    }

    // Listen for Spacebar
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space') {
            e.preventDefault(); // Prevent scrolling
            body.classList.toggle('light-theme');

            // Save preference
            const isLight = body.classList.contains('light-theme');
            localStorage.setItem('theme', isLight ? 'light' : 'dark');
        }
    });
}

function initTypingEffect() {
    const textElement = document.querySelector('.typing-text');
    if (!textElement) return;

    const phrases = [
        "LOGIC DEFIED: 1+1=11",
        "CREWS DON’T FALL TO ME. THEY GET ERASED.",
        "PORTAL FRUIT MASTER.",
        "BOUNTY: 60,000,000"
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            textElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            textElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 500; // Pause before next
        }

        setTimeout(type, typeSpeed);
    }

    type();
}
