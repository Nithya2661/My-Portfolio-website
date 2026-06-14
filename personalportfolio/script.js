// Portfolio Interactions & Animations

// DOM Elements
const menuToggle = document.getElementById('menu-toggle');
const sideMenu = document.getElementById('side-menu');
const closeMenu = document.getElementById('close-menu');
const contactForm = document.getElementById('contact-form');
const progressBars = document.querySelectorAll('.progress');

// Init
document.addEventListener('DOMContentLoaded', function() {
    // Menu Toggle
    menuToggle.addEventListener('click', toggleMenu);
    closeMenu.addEventListener('click', closeMenuHandler);

    // Section transitions (if single page sections exist)
    const menuLinks = document.querySelectorAll('nav a[data-section]');
    menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.dataset.section;
            const targetSection = document.getElementById(sectionId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
            closeMenuHandler();
        });
    });

// Form validation (only if contactForm exists)
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }

// Scroll animations (remove undefined function)
    // initScrollAnimations();

    // Hero CTA - now links to about.html
    document.querySelector('.cta-btn').addEventListener('click', () => {
        window.location.href = 'about.html';
    });


});

function toggleMenu() {
    menuToggle.classList.toggle('active');
    sideMenu.classList.toggle('active');
    document.body.style.overflow = sideMenu.classList.contains('active') ? 'hidden' : '';
}

function closeMenuHandler() {
    menuToggle.classList.remove('active');
    sideMenu.classList.remove('active');
    document.body.style.overflow = '';
}

function handleMenuClick(e) {
    e.preventDefault();
}

function showSection(sectionId) {
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
        animateActiveSection(targetSection);
    }
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const message = formData.get('message').trim();

    if (name && email && message && /\S+@\S+\.\S+/.test(email)) {
        alert('Thank you for your message! It has been sent successfully. 🚀');
        contactForm.reset();
    } else {
        alert('Please fill all fields correctly (valid email required).');
    }
}

function animateActiveSection(section) {
    // Animate progress bars when visible
    const progressBars = section.querySelectorAll('.progress');
    progressBars.forEach(progress => {
        const width = progress.dataset.width;
        setTimeout(() => {
            progress.style.width = width + '%';
        }, 500);
    });

    // Stagger cards
    const cards = section.querySelectorAll('.skill-card, .interest-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Typewriter effect for hero (optional enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    const interval = setInterval(() => {
        element.innerHTML += text.charAt(i);
        i++;
        if (i > text.length) clearInterval(interval);
    }, speed);
}



