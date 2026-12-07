// =============================================
// SAMMY JUMA PORTFOLIO - FUTURISTIC JAVASCRIPT
// =============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    ParticleSystem.init();
    CursorGlow.init();
    Navigation.init();
    ScrollAnimations.init();
    TypingEffect.init();
    CounterAnimation.init();
    FormHandler.init();
});

// =============================================
// PARTICLE SYSTEM
// =============================================
const ParticleSystem = {
    container: null,
    particleCount: 50,
    
    init() {
        this.container = document.getElementById('particles');
        this.createParticles();
    },
    
    createParticles() {
        for (let i = 0; i < this.particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Random position and animation
            const size = Math.random() * 4 + 2;
            const left = Math.random() * 100;
            const delay = Math.random() * 15;
            const duration = Math.random() * 10 + 10;
            
            particle.style.cssText = `
                width: ${size}px;
                height: ${size}px;
                left: ${left}%;
                animation-delay: ${delay}s;
                animation-duration: ${duration}s;
                background: ${Math.random() > 0.5 ? 'var(--primary)' : 'var(--secondary)'};
            `;
            
            this.container.appendChild(particle);
        }
    }
};

// =============================================
// CURSOR GLOW EFFECT
// =============================================
const CursorGlow = {
    glow: null,
    
    init() {
        this.glow = document.querySelector('.cursor-glow');
        
        document.addEventListener('mousemove', (e) => {
            this.glow.style.left = e.clientX + 'px';
            this.glow.style.top = e.clientY + 'px';
        });
        
        // Enhanced glow on interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .skill-card, .project-card');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.glow.style.transform = 'translate(-50%, -50%) scale(1.5)';
            });
            el.addEventListener('mouseleave', () => {
                this.glow.style.transform = 'translate(-50%, -50%) scale(1)';
            });
        });
    }
};

// =============================================
// NAVIGATION
// =============================================
const Navigation = {
    nav: null,
    hamburger: null,
    navLinks: null,
    links: null,
    
    init() {
        this.nav = document.querySelector('.nav-container');
        this.hamburger = document.querySelector('.nav-hamburger');
        this.navLinks = document.querySelector('.nav-links');
        this.links = document.querySelectorAll('.nav-link');
        
        this.setupScrollHandler();
        this.setupMobileMenu();
        this.setupActiveLinks();
    },
    
    setupScrollHandler() {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                this.nav.classList.add('scrolled');
            } else {
                this.nav.classList.remove('scrolled');
            }
        });
    },
    
    setupMobileMenu() {
        if (!this.hamburger || !this.navLinks) return;

        this.hamburger.addEventListener('click', () => {
            const isOpen = this.hamburger.classList.toggle('active');
            this.navLinks.classList.toggle('active', isOpen);
            this.hamburger.setAttribute('aria-expanded', String(isOpen));
            this.hamburger.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
        });

        this.links.forEach(link => {
            link.addEventListener('click', () => {
                this.hamburger.classList.remove('active');
                this.navLinks.classList.remove('active');
                this.hamburger.setAttribute('aria-expanded', 'false');
                this.hamburger.setAttribute('aria-label', 'Open navigation menu');
            });
        });
    },
    
    setupActiveLinks() {
        const sections = document.querySelectorAll('section');
        
        window.addEventListener('scroll', () => {
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 200;
                if (window.scrollY >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });
            
            this.links.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });
    }
};

// =============================================
// SCROLL ANIMATIONS
// =============================================
const ScrollAnimations = {
    init() {
        this.setupIntersectionObserver();
        this.animateOnScroll();
    },
    
    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.2,
            rootMargin: '0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Trigger skill bar animations
                    if (entry.target.classList.contains('skill-card')) {
                        entry.target.classList.add('animate');
                    }
                }
            });
        }, observerOptions);
        
        // Observe elements
        const animatedElements = document.querySelectorAll(
            '.section-header, .about-image, .about-text, .skill-card, .project-card, .contact-info, .contact-form-container'
        );
        
        animatedElements.forEach((el, index) => {
            // Add animation classes
            if (index % 2 === 0) {
                el.classList.add('fade-in');
            } else {
                el.classList.add('slide-in-right');
            }
            observer.observe(el);
        });
        
        // Special animations for skill cards
        document.querySelectorAll('.skill-card').forEach((card, index) => {
            card.classList.add('scale-in');
            card.style.transitionDelay = `${index * 0.1}s`;
        });
        
        // Special animations for project cards
        document.querySelectorAll('.project-card').forEach((card, index) => {
            card.classList.remove('slide-in-right');
            card.classList.add('fade-in');
            card.style.transitionDelay = `${index * 0.2}s`;
        });
    },
    
    animateOnScroll() {
        // Parallax effect for hero section
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            const hero = document.querySelector('.hero-section');
            
            if (hero) {
                hero.style.backgroundPositionY = `${scrolled * 0.5}px`;
            }
            
            // Tech sphere rotation speed based on scroll
            const sphere = document.querySelector('.tech-sphere');
            if (sphere) {
                sphere.style.transform = `rotate(${scrolled * 0.1}deg)`;
            }
        });
    }
};

// =============================================
// TYPING EFFECT
// =============================================
const TypingEffect = {
    init() {
        this.setupHeroTyping();
    },
    
    setupHeroTyping() {
        const typingElement = document.querySelector('.typing-text');
        const text = typingElement.textContent;
        typingElement.textContent = '';
        
        let i = 0;
        const typeInterval = setInterval(() => {
            typingElement.textContent += text[i];
            i++;
            if (i >= text.length) {
                clearInterval(typeInterval);
            }
        }, 100);
    }
};

// =============================================
// COUNTER ANIMATION
// =============================================
const CounterAnimation = {
    init() {
        const counters = document.querySelectorAll('.stat-number');
        
        const observerOptions = {
            threshold: 0.5
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        counters.forEach(counter => observer.observe(counter));
    },
    
    animateCounter(element) {
        const target = parseInt(element.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };
        
        updateCounter();
    }
};

// =============================================
// FORM HANDLER
// =============================================
const FormHandler = {
    form: null,

    init() {
        this.form = document.getElementById('contactForm');
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }

        const inputs = document.querySelectorAll('.form-group input, .form-group textarea');
        inputs.forEach(input => {
            const updateValueState = () => input.classList.toggle('has-value', Boolean(input.value));
            input.addEventListener('input', updateValueState);
            updateValueState();
        });

        const year = document.getElementById('currentYear');
        if (year) year.textContent = new Date().getFullYear();
    },

    handleSubmit(e) {
        e.preventDefault();

        const name = document.getElementById('name')?.value.trim() || '';
        const email = document.getElementById('email')?.value.trim() || '';
        const message = document.getElementById('message')?.value.trim() || '';

        if (!name || !email || !message) return;

        // This static site has no mail server. Open the visitor's email app
        // with a pre-filled message instead of simulating a successful send.
        const subject = encodeURIComponent('Portfolio enquiry from ' + name);
        const body = encodeURIComponent(
            'Name: ' + name + '\\n' +
            'Email: ' + email + '\\n\\n' +
            message
        );
        window.location.href = 'mailto:jumasamy001@gmail.com?subject=' + subject + '&body=' + body;
    }
};

// SMOOTH SCROLL
// =============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// =============================================
// GLITCH EFFECT ENHANCEMENT
// =============================================
const glitchElement = document.querySelector('.glitch');
if (glitchElement) {
    setInterval(() => {
        glitchElement.style.textShadow = `
            ${Math.random() * 10 - 5}px ${Math.random() * 10 - 5}px 0 rgba(0, 245, 255, 0.7),
            ${Math.random() * 10 - 5}px ${Math.random() * 10 - 5}px 0 rgba(255, 0, 255, 0.7)
        `;
        
        setTimeout(() => {
            glitchElement.style.textShadow = '';
        }, 100);
    }, 3000);
}

// =============================================
// MAGNETIC BUTTONS EFFECT
// =============================================
document.querySelectorAll('.btn, .submit-btn').forEach(button => {
    button.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        this.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
});

// =============================================
// TILT EFFECT FOR CARDS
// =============================================
document.querySelectorAll('.project-card, .skill-card').forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const tiltX = (y - centerY) / 10;
        const tiltY = (centerX - x) / 10;
        
        this.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
});

// =============================================
// LOADING ANIMATION
// =============================================
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    
    // Animate hero elements sequentially
    const heroElements = [
        '.hero-greeting',
        '.hero-name',
        '.hero-title-wrapper',
        '.hero-description',
        '.hero-buttons'
    ];
    
    heroElements.forEach((selector, index) => {
        const element = document.querySelector(selector);
        if (element) {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            
            setTimeout(() => {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, 300 * index);
        }
    });
});

// =============================================
// KEYBOARD NAVIGATION ENHANCEMENT
// =============================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const navLinks = document.querySelector('.nav-links');
        const hamburger = document.querySelector('.nav-hamburger');
        
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        }
    }
});

// =============================================
// CONSOLE EASTER EGG
// =============================================
console.log(`
%c
╔═══════════════════════════════════════╗
║                                       ║
║     Welcome to Sammy Juma's           ║
║         Portfolio! 🚀                 ║
║                                       ║
║   Built with passion and code         ║
║                                       ║
╚═══════════════════════════════════════╝
`, 'color: #00f5ff; font-family: monospace; font-size: 12px;');
