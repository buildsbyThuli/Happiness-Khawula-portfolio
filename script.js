// ===== TYPED TEXT ANIMATION =====
const typedTextSpan = document.querySelector('.typed-text');
const textArray = [
    'Software Developer', 
    'Tech Enthusiast', 
    'Problem Solver', 
    'Critical Thinker',
    'Science Enthusiast',
    'Creative Innovator'
];
const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 1000;
let textArrayIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < textArray[textArrayIndex].length) {
        if (typedTextSpan) {
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        }
    } else {
        setTimeout(erase, newTextDelay);
    }
}

function erase() {
    if (charIndex > 0) {
        if (typedTextSpan) {
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        }
    } else {
        textArrayIndex++;
        if (textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingDelay);
    }
}

if (typedTextSpan) {
    setTimeout(type, newTextDelay);
}
// ===== MOBILE MENU TOGGLE =====
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            // Prevent body scroll when menu is open
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', (e) => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger?.contains(e.target) && !navMenu?.contains(e.target)) {
            hamburger?.classList.remove('active');
            navMenu?.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Handle window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            hamburger?.classList.remove('active');
            navMenu?.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});

// ===== SKILL BARS ANIMATION =====
const skillBars = document.querySelectorAll('.skill-progress');

function animateSkillBars() {
    skillBars.forEach(bar => {
        const barPosition = bar.getBoundingClientRect().top;
        const screenPosition = window.innerHeight - 100;
        
        if (barPosition < screenPosition && !bar.classList.contains('animated')) {
            bar.classList.add('animated');
            const progress = bar.getAttribute('data-progress');
            bar.style.width = progress + '%';
        }
    });
}

window.addEventListener('scroll', animateSkillBars);
window.addEventListener('load', animateSkillBars);

// ===== CONTACT FORM HANDLING =====
const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Change button state to sending
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Sending</span><i class="fas fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };
        
        // Simulate sending (replace with actual API call)
        setTimeout(() => {
            // Success state
            submitBtn.innerHTML = '<span>Sent!</span><i class="fas fa-check"></i>';
            submitBtn.style.background = 'var(--gradient-1)';
            submitBtn.style.color = 'var(--bg-primary)';
            
            // Reset form
            contactForm.reset();
            
            // Reset button after 3 seconds
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = 'transparent';
                submitBtn.style.color = 'var(--accent-primary)';
                submitBtn.disabled = false;
            }, 3000);
            
            // Show success message
            alert('Messagesent successfully! I\'ll get back to you soon.');
        }, 2000);
    });
}

// ===== INPUT ANIMATION ON FOCUS =====
const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
formInputs.forEach(input => {
    input.addEventListener('focus', () => {
        input.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', () => {
        if (!input.value) {
            input.parentElement.classList.remove('focused');
        }
    });
});

// ===== PROJECTS DATA AND FUNCTIONALITY =====
const projectsData = [
    {
        title: "HappiTravel",
        description: "A premium travel platform designed for seamless trip planning and booking. Built with React, Tailwind CSS, and modern JavaScript tools.",
        tech: ["React", "Tailwind", "JavaScript", "Vite"],
        github: "https://github.com/buildsbyThuli/HappiTravel.web",
        demo: "https://happitravel-demo.com" // Replace with live URL if available
    },
    {
        title: "Luxury Safari Booking",
        description: "A travel booking site with dynamic availability and branded polish, built using React, Tailwind, and HotelDruid API.",
        tech: ["React", "Tailwind", "HotelDruid", "Vite"],
        github: "https://github.com/thulisilekhawula/LuxurySafariBooking",
        demo: "https://safari-booking-demo.com" // Replace with live URL if available
    },
    {
        title: "Three Chicks Laundry",
        description: "A professional laundry service website offering wash & fold, dry cleaning, and free pickup/delivery. Built for a local business to showcase services and pricing.",
        tech: ["Vue.js", "JavaScript", "CSS3", "Responsive Design"],
        github: "https://github.com/thulisilekhawula/three-chicks-laundry", // Update if repo exists
        demo: "https://threechickslaundry.co.za"
    },
    {
        title: "UrbanCart E-Commerce",
        description: "A modern e-commerce platform with product listings, shopping cart, user authentication, and order management system.",
        tech: ["Vue.js", "Vue Router", "Node.js", "PostgreSQL", "JWT Authentication"],
        github: "https://github.com/thulisilekhawula/urban-cart", // Update if repo exists
        demo: "https://urban-cart-demo.com" // Replace with live URL if available
    }
];

// Render Projects Function
function renderProjects() {
    const projectsGrid = document.getElementById('projects-grid');
    
    if (!projectsGrid) return;
    
    // Clear any existing content
    projectsGrid.innerHTML = '';
    
    projectsData.forEach((project, index) => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card-modern';
        projectCard.setAttribute('data-index', index);
        
        // Create tech stack HTML
        const techHTML = project.tech.map(tech => 
            `<span class="tech-item-modern">${tech}</span>`
        ).join('');
        
        projectCard.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-tech-modern">
                ${techHTML}
            </div>
            <div class="project-links-modern">
                <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="project-link-modern">
                    GitHub <i class="fas fa-arrow-right"></i>
                </a>
                <a href="${project.demo}" target="_blank" rel="noopener noreferrer" class="project-link-modern">
                    Live Demo <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        `;
        
        projectsGrid.appendChild(projectCard);
    });
    
    // Initialize scroll animation for new cards
    initProjectScrollAnimation();
}

// Project Cards Scroll Animation
function initProjectScrollAnimation() {
    const projectCards = document.querySelectorAll('.project-card-modern');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: unobserve after animation to improve performance
                // observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: '0px'
    });
    
    projectCards.forEach(card => {
        observer.observe(card);
    });
}

// Project Filter Functionality (if you have filter buttons)
const filterButtons = document.querySelectorAll('.filter-btn');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');
            const projectCards = document.querySelectorAll('.project-card-modern');

            projectCards.forEach(card => {
                if (filterValue === 'all') {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    // You can add category data to projects if needed
                    card.style.display = 'block'; // Modify this based on your filter logic
                }
            });
        });
    });
}

// ===== INITIALIZE ON PAGE LOAD =====
document.addEventListener('DOMContentLoaded', () => {
    // Render projects if on projects page
    renderProjects();
    
    // Check if we're on the skills page and animate skill bars
    if (document.querySelector('.skills-section')) {
        animateSkillBars();
    }
});

// ===== SCROLL REVEAL FOR OTHER ELEMENTS =====
const fadeElements = document.querySelectorAll('.fade-in');

const fadeInOnScroll = () => {
    fadeElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
};

window.addEventListener('scroll', fadeInOnScroll);
fadeInOnScroll(); // Initial check

// ===== COUNTER ANIMATION FOR STATS =====
const counters = document.querySelectorAll('.stat-value');

const animateCounters = () => {
    counters.forEach(counter => {
        const counterPosition = counter.getBoundingClientRect().top;
        const screenPosition = window.innerHeight - 100;
        
        if (counterPosition < screenPosition && !counter.classList.contains('counted')) {
            counter.classList.add('counted');
            const target = parseInt(counter.getAttribute('data-target') || counter.textContent);
            let count = 0;
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            
            const updateCounter = () => {
                count += increment;
                if (count < target) {
                    counter.innerText = Math.ceil(count);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target;
                }
            };
            
            updateCounter();
        }
    });
};

window.addEventListener('scroll', animateCounters);
window.addEventListener('load', animateCounters);