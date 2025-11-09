// Typing Animation
const typedTextSpan = document.querySelector(".typed-text");
const cursor = document.querySelector(".cursor");
const words = ["Software Developer", "Problem Solver", "Tech Enthusiast", "Team Player"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let isEnd = false;

function type() {
    const currentWord = words[wordIndex];
    const currentChar = currentWord.substring(0, charIndex);
    
    typedTextSpan.textContent = currentChar;
    typedTextSpan.classList.add("stop-blinking");

    if (!isDeleting && charIndex < currentWord.length) {
        // Type character
        charIndex++;
        setTimeout(type, 100);
    } else if (isDeleting && charIndex > 0) {
        // Delete character
        charIndex--;
        setTimeout(type, 50);
    } else {
        // Change word
        isDeleting = !isDeleting;
        typedTextSpan.classList.remove("stop-blinking");
        
        if (!isDeleting) {
            wordIndex = (wordIndex + 1) % words.length;
        }
        
        setTimeout(type, isDeleting ? 1500 : 500);
    }
}

// Create floating particles
function createParticles(container, count = 30) {
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random size between 2px and 6px
        const size = Math.random() * 4 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Random position
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        
        // Random animation
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 5;
        particle.style.animation = `floatParticle ${duration}s ${delay}s infinite linear`;
        
        container.appendChild(particle);
    }
}

// Create glowing orbs
function createOrbs(container, count = 3) {
    const colors = [
        'rgba(108, 99, 255, 0.15)',
        'rgba(255, 255, 255, 0.2)',
        'rgba(108, 99, 255, 0.1)'
    ];
    
    for (let i = 0; i < count; i++) {
        const orb = document.createElement('div');
        orb.className = 'orb';
        
        const size = Math.random() * 100 + 50; // 50-150px
        const x = Math.random() * 80 + 10; // 10-90%
        const y = Math.random() * 80 + 10; // 10-90%
        
        orb.style.width = `${size}px`;
        orb.style.height = `${size}px`;
        orb.style.background = colors[i % colors.length];
        orb.style.left = `${x}%`;
        orb.style.top = `${y}%`;
        orb.style.animationDelay = `${Math.random() * 5}s`;
        
        container.appendChild(orb);
    }
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Start typing animation
    setTimeout(type, 1000);
    
    // Initialize particles and orbs in experience section
    const experienceSection = document.querySelector('.experience');
    if (experienceSection) {
        createParticles(experienceSection, 30);
        createOrbs(experienceSection, 3);
    }
    
    // Add scroll reveal animation
    const sr = ScrollReveal({
        origin: 'top',
        distance: '60px',
        duration: 1000,
        delay: 200,
        reset: true
    });

    // Initialize AOS
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true
    });

    // Education Section Background Effects
    function initEducationEffects() {
        const particlesContainer = document.getElementById('educationParticles');
        if (!particlesContainer) return;

        // Create particles
        const particleCount = 30;
        const colors = ['rgba(108, 99, 255, 0.5)', 'rgba(157, 78, 221, 0.5)', 'rgba(255, 121, 121, 0.5)'];

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Random size between 3px and 8px
            const size = Math.random() * 5 + 3;
            
            // Random position
            const posX = Math.random() * 100;
            const delay = Math.random() * 15;
            const duration = 15 + Math.random() * 15;
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            // Apply styles
            Object.assign(particle.style, {
                width: `${size}px`,
                height: `${size}px`,
                left: `${posX}%`,
                bottom: '-20px',
                background: color,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`
            });
            
            particlesContainer.appendChild(particle);
        }

        // Add parallax effect to shapes
        const shapes = document.querySelectorAll('.shape');
        document.addEventListener('mousemove', (e) => {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            
            shapes.forEach((shape, index) => {
                const moveX = (x - 0.5) * 20 * (index % 2 === 0 ? 1 : -1);
                const moveY = (y - 0.5) * 20 * (index % 2 === 0 ? -1 : 1);
                
                shape.style.transform = `translate(${moveX}px, ${moveY}px)`;
            });
        });
    }

    initEducationEffects();

    sr.reveal('.hero-content h1', { delay: 300, origin: 'left' });
    sr.reveal('.typing-text', { delay: 500, origin: 'left' });
    sr.reveal('.hero-content p', { delay: 700, origin: 'left' });
    sr.reveal('.hero-buttons', { delay: 900, origin: 'left' });
    sr.reveal('.social-links', { delay: 1100, origin: 'left' });
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links li');

    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu when clicking on a nav link
    navLinksItems.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Sticky Header on Scroll
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Back to Top Button
    const backToTop = document.querySelector('.back-to-top');
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('active');
        } else {
            backToTop.classList.remove('active');
        }
    });

    backToTop.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Active Navigation Link on Scroll
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 300) {
                current = '#' + section.getAttribute('id');
            }
        });
        
        navLinksItems.forEach(li => {
            const link = li.querySelector('a');
            link.classList.remove('active');
            
            if (link.getAttribute('href') === current) {
                link.classList.add('active');
            }
        });
    });

    // Form Submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // Here you would typically send the form data to a server
            // For this example, we'll just show an alert
            alert(`Thank you, ${name}! Your message has been sent. I'll get back to you soon at ${email}.`);
            
            // Reset form
            this.reset();
        });
    }

    // Animation on Scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.timeline-item, .project-card, .skill-category');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

        // Add hover effect to timeline items
    document.querySelectorAll('.timeline-item').forEach(item => {
        const content = item.querySelector('.timeline-content');
        const date = item.querySelector('.timeline-date');
        
        item.addEventListener('mouseenter', () => {
            content.style.transform = 'translateY(-8px) scale(1.01)';
            date.style.transform = 'scale(1.1)';
            date.style.background = 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))';
            date.style.color = 'white';
        });
        
        item.addEventListener('mouseleave', () => {
            content.style.transform = '';
            date.style.transform = '';
            date.style.background = 'rgba(108, 99, 255, 0.1)';
            date.style.color = 'var(--primary-color)';
        });
    });

    // Set initial styles for animation
    document.querySelectorAll('.timeline-item, .project-card, .skill-category').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    });

    // Run animation on load and scroll
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
});

// Preloader
window.addEventListener('load', function() {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.display = 'none';
    }
});
