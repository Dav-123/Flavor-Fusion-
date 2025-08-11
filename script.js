document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    mobileMenuBtn.addEventListener('click', function() {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    });
    
    // Adjust mobile menu on window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            navLinks.style.display = 'flex';
        } else {
            navLinks.style.display = 'none';
        }
    });
    
    // Recipe Carousel Navigation
    const recipeCarousel = document.querySelector('.recipe-carousel');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');
    
    nextBtn.addEventListener('click', function() {
        recipeCarousel.scrollBy({
            left: 300,
            behavior: 'smooth'
        });
    });
    
    prevBtn.addEventListener('click', function() {
        recipeCarousel.scrollBy({
            left: -300,
            behavior: 'smooth'
        });
    });
    
    // Save Recipe Button
    const saveButtons = document.querySelectorAll('.save-btn');
    
    saveButtons.forEach(button => {
        button.addEventListener('click', function() {
            const icon = this.querySelector('i');
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                this.style.backgroundColor = 'var(--primary)';
                this.style.color = 'white';
                
                // Show a temporary toast notification
                showToast('Recipe saved to your collection!');
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                this.style.backgroundColor = 'white';
                this.style.color = 'inherit';
            }
        });
    });
    
    // View Recipe Button
    const viewButtons = document.querySelectorAll('.btn-view');
    
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            // In a real app, this would navigate to the recipe page
            showToast('Opening recipe details...');
        });
    });
    
    // Newsletter Form Submission
    const newsletterForm = document.querySelector('.newsletter-form');
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = this.querySelector('input[type="email"]');
        if (emailInput.value) {
            showToast('Thanks for subscribing!');
            emailInput.value = '';
        } else {
            showToast('Please enter your email address');
        }
    });
    
    // Search Tags
    const searchTags = document.querySelectorAll('.search-tags span');
    
    searchTags.forEach(tag => {
        tag.addEventListener('click', function() {
            const searchInput = document.querySelector('.search-container input');
            searchInput.value = this.textContent;
            showToast(`Searching for ${this.textContent} recipes...`);
        });
    });
    
    // Toast Notification Function
    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast-notification';
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 3000);
    }
    
    // Add toast styles dynamically
    const toastStyles = document.createElement('style');
    toastStyles.textContent = `
        .toast-notification {
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            background-color: var(--dark);
            color: white;
            padding: 12px 24px;
            border-radius: 50px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            opacity: 0;
            transition: opacity 0.3s ease;
            z-index: 1000;
        }
        .toast-notification.show {
            opacity: 1;
        }
    `;
    document.head.appendChild(toastStyles);
    
    // Animate elements on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.feature-card, .recipe-card, .newsletter-image');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Set initial state for animated elements
    const animatedElements = document.querySelectorAll('.feature-card, .recipe-card, .newsletter-image');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Run once on load
    animateOnScroll();
    
    // Then on scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Hero image hover effect
    const heroImages = document.querySelectorAll('.image-card');
    
    heroImages.forEach(image => {
        image.addEventListener('mouseenter', function() {
            heroImages.forEach(img => {
                if (img !== this) {
                    img.style.transform = 'scale(0.95)';
                }
            });
        });
        
        image.addEventListener('mouseleave', function() {
            heroImages.forEach(img => {
                img.style.transform = '';
            });
        });
    });
});
