document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const header = document.querySelector('.header');
    const navLinks = document.querySelector('.nav-links');

    // Create toggle button
    const toggleBtn = document.createElement('button');
    toggleBtn.innerHTML = '☰';
    toggleBtn.className = 'mobile-toggle';
    toggleBtn.style.fontSize = '1.5rem';
    toggleBtn.style.background = 'none';
    toggleBtn.style.border = 'none';
    toggleBtn.style.cursor = 'pointer';
    toggleBtn.style.display = 'none'; // Hidden by default

    // Add button to header
    const logo = document.querySelector('.logo');
    header.insertBefore(toggleBtn, navLinks);

    // Media query check
    const checkScreen = () => {
        if (window.innerWidth <= 768) {
            toggleBtn.style.display = 'block';
            navLinks.style.display = 'none';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '70px';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.backgroundColor = 'white';
            navLinks.style.padding = '20px';
            navLinks.style.boxShadow = '0 5px 10px rgba(0,0,0,0.1)';
            navLinks.style.zIndex = '1000';
        } else {
            toggleBtn.style.display = 'none';
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'row';
            navLinks.style.position = 'static';
            navLinks.style.boxShadow = 'none';
        }
    };

    window.addEventListener('resize', checkScreen);
    checkScreen(); // Initial check

    toggleBtn.addEventListener('click', () => {
        if (navLinks.style.display === 'none') {
            navLinks.style.display = 'flex';
        } else {
            navLinks.style.display = 'none';
        }
    });

    // Lenis Smooth Scroll Initialization
    const lenis = new Lenis({
        duration: 2, // Slower duration for more "fluid" feel
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // standard easing
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Anchor Links with Lenis
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                lenis.scrollTo(targetElement);

                // Close mobile menu if open
                if (window.innerWidth <= 768) {
                    navLinks.style.display = 'none';
                }
            } else {
                console.warn(`Target element ${targetId} not found`);
            }
        });
    });
});

// Form Submit Handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const submitBtn = this.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerText;
        submitBtn.innerText = 'Invio in corso...';
        submitBtn.disabled = true;

        const formData = new FormData(this);

        fetch(this.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
            .then(response => {
                if (response.ok) {
                    // Show success alert
                    const alertBox = document.getElementById('success-alert');
                    alertBox.style.display = 'block';
                    this.reset();
                    submitBtn.innerText = 'Inviato!';

                    // Redirect after 2 seconds
                    setTimeout(() => {
                        window.location.href = 'thankyou.html';
                    }, 2000);
                } else {
                    alert('Si è verificato un errore. Riprova più tardi.');
                    submitBtn.innerText = originalBtnText;
                    submitBtn.disabled = false;
                });
    });
}

// Cookie Banner Logic
const cookieBanner = document.getElementById('cookie-banner');
const acceptBtn = document.getElementById('accept-cookies');
const rejectBtn = document.getElementById('reject-cookies');

// Check if user has already made a choice
if (!localStorage.getItem('cookieConsent')) {
    // Show banner after a short delay
    setTimeout(() => {
        cookieBanner.style.bottom = '0';
    }, 1000);
}

if (acceptBtn) {
    acceptBtn.addEventListener('click', () => {
        localStorage.setItem('cookieConsent', 'accepted');
        cookieBanner.style.bottom = '-100%';
        // Here you would trigger analytics scripts if you had them
    });
}

if (rejectBtn) {
    rejectBtn.addEventListener('click', () => {
        localStorage.setItem('cookieConsent', 'rejected');
        cookieBanner.style.bottom = '-100%';
    });
}
});
