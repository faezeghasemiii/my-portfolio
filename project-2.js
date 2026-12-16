// Project 2 - Landing Page JavaScript

// CTA Button Click Handler
document.addEventListener('DOMContentLoaded', function() {
    // Handle CTA button click
    const ctaBtn = document.querySelector('.cta-btn');
    if (ctaBtn) {
        ctaBtn.addEventListener('click', function() {
            console.log('CTA Button Clicked: Get Started Free');
            alert('Thank you for your interest! Redirecting to signup...');
            // In a real app, this would redirect to a signup page
        });
    }

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Hover effect on feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            console.log('Hovering over: ' + this.querySelector('h3').textContent);
        });
    });

    console.log('Project 2 Landing Page loaded successfully');
});
