// Navbar behavior - hide after 3 seconds, show on scroll
let navbar = document.getElementById('navbar');
let lastScrollTop = 0;
let hideTimeout;
let isInitialLoad = true;

// Hide navbar after 3 seconds on initial load
if (isInitialLoad) {
    hideTimeout = setTimeout(() => {
        if (window.scrollY === 0) {
            navbar.classList.add('hidden');
        }
        isInitialLoad = false;
    }, 3000);
}

// Show/hide navbar on scroll
window.addEventListener('scroll', function() {
    clearTimeout(hideTimeout);
    navbar.classList.remove('hidden');
    
    let currentScroll = window.pageYOffset || document.documentElement.scrollTop;
    
    // Set timeout to hide navbar after scroll stops
    hideTimeout = setTimeout(() => {
        if (currentScroll > 100) {
            navbar.classList.add('hidden');
        }
    }, 2000);
    
    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
});

// Keep navbar visible when hovering
navbar.addEventListener('mouseenter', function() {
    clearTimeout(hideTimeout);
    navbar.classList.remove('hidden');
});

navbar.addEventListener('mouseleave', function() {
    hideTimeout = setTimeout(() => {
        if (window.scrollY > 100) {
            navbar.classList.add('hidden');
        }
    }, 2000);
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navbarHeight = navbar.offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Contact form handling
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Create success message
    const successMessage = document.createElement('div');
    successMessage.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 2rem 3rem;
        border-radius: 15px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        text-align: center;
        animation: fadeInUp 0.5s ease;
    `;
    
    successMessage.innerHTML = `
        <svg style="width: 60px; height: 60px; fill: #FFB6C1; margin-bottom: 1rem;" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
        <h3 style="font-family: 'Cormorant Garamond', serif; font-size: 1.8rem; color: #1a1a1a; margin-bottom: 0.5rem;">Thank You!</h3>
        <p style="color: #6b6b6b; font-size: 1rem;">We've received your message and will get back to you soon.</p>
    `;
    
    // Create overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        z-index: 9999;
        animation: fadeIn 0.3s ease;
    `;
    
    document.body.appendChild(overlay);
    document.body.appendChild(successMessage);
    
    // Reset form
    contactForm.reset();
    
    // Remove message and overlay after 3 seconds
    setTimeout(() => {
        successMessage.style.animation = 'fadeOut 0.5s ease';
        overlay.style.animation = 'fadeOut 0.3s ease';
        
        setTimeout(() => {
            document.body.removeChild(successMessage);
            document.body.removeChild(overlay);
        }, 500);
    }, 3000);
    
    // Log form data (in production, this would send to a server)
    console.log('Form submitted:', { name, email, message });
});

// Add CSS animations for the success message
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translate(-50%, -40%);
        }
        to {
            opacity: 1;
            transform: translate(-50%, -50%);
        }
    }
    
    .animate-in {
        animation: slideUp 0.6s ease forwards;
    }
    
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Add intersection observer for fade-in animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    // Gallery items
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(element => {
        observer.observe(element);
    });
    
    // Review cards
    const reviewCards = document.querySelectorAll('.review-card');
    reviewCards.forEach((card, index) => {
        // Set initial styles
        card.style.transitionDelay = `${index * 0.1}s`;
        card.querySelector('.review-text').style.transitionDelay = `${(index * 0.1) + 0.2}s`;
        card.querySelector('.review-author').style.transitionDelay = `${(index * 0.1) + 0.4}s`;
        
        observer.observe(card);
    });
});

// Add click animation for review cards
const reviewCards = document.querySelectorAll('.review-card');
reviewCards.forEach(card => {
    card.addEventListener('click', function() {
        this.classList.add('clicked');
        setTimeout(() => {
            this.classList.remove('clicked');
        }, 600);
    });
});

// Gallery hover effects enhancement
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.zIndex = '10';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.zIndex = '1';
    });
});

// Add parallax effect to hero background
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    if (heroBackground && scrolled < window.innerHeight) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Prevent navbar from hiding when at the top of the page
window.addEventListener('scroll', function() {
    if (window.scrollY === 0) {
        clearTimeout(hideTimeout);
        navbar.classList.remove('hidden');
        
        hideTimeout = setTimeout(() => {
            navbar.classList.add('hidden');
        }, 3000);
    }
});