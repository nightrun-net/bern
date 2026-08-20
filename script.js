// 1. Force Page to Scroll to Top on Load / Refresh
if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
}

window.addEventListener('load', function() {
    setTimeout(function() {
        window.scrollTo(0, 0);
    }, 15); // Small delay ensures browser actually resets to top
});

// 2. Smooth Scroll to Top on Logo Click (No Reload needed)
const logoLink = document.getElementById('logo-link');
if (logoLink) {
    logoLink.addEventListener('click', function(e) {
        e.preventDefault(); // Stop default jump
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// 3. Language Switcher Logic & FIX for Mobile Scroll Bug
const langBtns = document.querySelectorAll('.lang-toggle-btn');
const langModal = document.getElementById('lang-modal');
const closeLang = document.getElementById('close-lang');
const langOptions = document.querySelectorAll('.lang-option');
const navModal = document.getElementById('nav-modal');

// Open Lang Modal
langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        langModal.classList.add('active');
        // Hide mobile menu if open
        if(navModal.classList.contains('active')) {
            navModal.classList.remove('active');
        }
        // Ensure background doesn't scroll while language modal is open
        document.body.style.overflow = 'hidden'; 
    });
});

// Close Lang Modal
closeLang.addEventListener('click', () => {
    langModal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Re-enable scrolling
});

// Switch Language Logic
langOptions.forEach(btn => {
    btn.addEventListener('click', () => {
        const selectedLang = btn.getAttribute('data-lang');
        document.body.setAttribute('lang', selectedLang);
        
        langOptions.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Close modal and FIX SCROLL BUG
        langModal.classList.remove('active');
        document.body.style.overflow = 'auto'; 
    });
});

// 4. Mobile Menu Logic
const mobileMenuBtn = document.getElementById('mobile-menu');
const closeModalBtn = document.getElementById('close-modal');
const modalLinks = document.querySelectorAll('.modal-link');

mobileMenuBtn.addEventListener('click', () => {
    navModal.classList.add('active');
    document.body.style.overflow = 'hidden';
});

closeModalBtn.addEventListener('click', () => {
    navModal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

modalLinks.forEach(link => {
    link.addEventListener('click', () => {
        navModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// 5. Sticky Navbar
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 6. Scroll Animations (Intersection Observer)
const animationElements = document.querySelectorAll('.fade-up, .fade-in');
const observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

animationElements.forEach(el => observer.observe(el));