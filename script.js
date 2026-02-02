// Scroll reveal animation
function handleScroll() {
    const reveals = document.querySelectorAll('.reveal');
    const header = document.getElementById('header');
    const scrollY = window.scrollY;

    // Header scroll effect
    if (scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Reveal animations
    reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const revealTop = reveal.getBoundingClientRect().top;
        const revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
            reveal.classList.add('active');
        }
    });
}

// Smooth scroll for navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);

        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Video controls
const video = document.querySelector('.video-container video');
const playBtn = document.getElementById('playBtn');
const muteBtn = document.getElementById('muteBtn');

if (video && playBtn && muteBtn) {
    // Initially muted
    muteBtn.classList.add('muted');

    playBtn.addEventListener('click', function () {
        if (video.paused) {
            video.play();
            this.classList.remove('paused');
        } else {
            video.pause();
            this.classList.add('paused');
        }
    });

    muteBtn.addEventListener('click', function () {
        video.muted = !video.muted;
        this.classList.toggle('muted');
    });
}

// Initialize
window.addEventListener('scroll', handleScroll, { passive: true });
window.addEventListener('load', handleScroll);
