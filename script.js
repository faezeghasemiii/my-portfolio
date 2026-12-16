// Portfolio - Main JavaScript File

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Button click handler
document.querySelector('.btn')?.addEventListener('click', function() {
    alert('Thank you for your interest! Check out my projects below.');
});

// Log portfolio loaded
console.log('Portfolio loaded successfully!');
