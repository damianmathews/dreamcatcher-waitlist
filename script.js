// Form submission handler for Netlify Forms
document.getElementById('waitlist-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const form = e.target;
    const emailInput = document.getElementById('email');
    const email = emailInput.value.trim();
    const submitBtn = form.querySelector('.submit-btn');
    const successMessage = document.getElementById('success-message');
    const errorMessage = document.getElementById('error-message');

    // Hide previous messages
    successMessage.style.display = 'none';
    errorMessage.style.display = 'none';

    // Validate email
    if (!isValidEmail(email)) {
        showError('Please enter a valid email address.');
        return;
    }

    // Disable button during submission
    submitBtn.disabled = true;
    submitBtn.textContent = 'Joining...';

    try {
        // Submit to Netlify Forms
        const formData = new FormData(form);

        const response = await fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(formData).toString()
        });

        if (response.ok) {
            // Show success message
            successMessage.style.display = 'block';
            emailInput.value = '';

            // Track with analytics if available
            if (typeof gtag !== 'undefined') {
                gtag('event', 'waitlist_signup', {
                    'event_category': 'engagement',
                    'event_label': 'Dreamcatcher Waitlist'
                });
            }

            // Scroll to success message
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
            showError('Something went wrong. Please try again.');
        }
    } catch (error) {
        console.error('Error submitting email:', error);
        showError('Unable to connect. Please check your internet connection and try again.');
    } finally {
        // Re-enable button
        submitBtn.disabled = false;
        submitBtn.innerHTML = `
            Join the waitlist
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 8H13M13 8L8 3M13 8L8 13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        `;
    }
});

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show error message
function showError(message) {
    const errorMessage = document.getElementById('error-message');
    errorMessage.querySelector('p').textContent = message;
    errorMessage.style.display = 'block';
    errorMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Add input validation feedback
document.getElementById('email').addEventListener('blur', function() {
    const email = this.value.trim();
    if (email && !isValidEmail(email)) {
        this.style.borderColor = 'rgba(248, 113, 113, 0.5)';
    } else {
        this.style.borderColor = '';
    }
});

document.getElementById('email').addEventListener('input', function() {
    this.style.borderColor = '';
});

// Create additional shooting stars dynamically
function createShootingStar() {
    const shootingStarsContainer = document.querySelector('.shooting-stars');
    const star = document.createElement('div');
    star.style.position = 'absolute';
    star.style.width = '2px';
    star.style.height = '2px';
    star.style.background = 'white';
    star.style.borderRadius = '50%';
    star.style.boxShadow = '0 0 10px 2px rgba(255, 255, 255, 0.5)';
    star.style.top = Math.random() * 50 + '%';
    star.style.right = Math.random() * 20 + '%';
    star.style.opacity = '0';

    shootingStarsContainer.appendChild(star);

    // Animate
    setTimeout(() => {
        star.style.transition = 'transform 1.5s ease-in, opacity 1.5s ease-in';
        star.style.opacity = '1';
        star.style.transform = 'translate(-300px, 300px)';

        setTimeout(() => {
            star.remove();
        }, 1500);
    }, 100);
}

// Create shooting stars periodically
setInterval(createShootingStar, 8000);

// Add parallax effect to feature cards on scroll
window.addEventListener('scroll', () => {
    const cards = document.querySelectorAll('.feature-card');
    const scrolled = window.scrollY;

    cards.forEach((card, index) => {
        const speed = 0.05 + (index * 0.01);
        const yPos = -(scrolled * speed);
        card.style.transform = `translateY(${yPos}px)`;
    });
});

// Create floating particles dynamically
function createFloatingParticle() {
    const particlesContainer = document.querySelector('.particles');
    const particle = document.createElement('div');

    particle.style.position = 'absolute';
    particle.style.width = Math.random() * 6 + 2 + 'px';
    particle.style.height = particle.style.width;
    particle.style.background = 'radial-gradient(circle, rgba(255, 255, 255, 0.9) 0%, transparent 70%)';
    particle.style.borderRadius = '50%';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.opacity = '0';
    particle.style.pointerEvents = 'none';

    particlesContainer.appendChild(particle);

    const duration = Math.random() * 10 + 10;
    const xMove = (Math.random() - 0.5) * 300;
    const yMove = -(Math.random() * 400 + 200);

    setTimeout(() => {
        particle.style.transition = `all ${duration}s ease-in-out`;
        particle.style.opacity = '0.8';
        particle.style.transform = `translate(${xMove}px, ${yMove}px) scale(1.5)`;

        setTimeout(() => {
            particle.style.opacity = '0';
            setTimeout(() => particle.remove(), 1000);
        }, duration * 800);
    }, 100);
}

// Create particles periodically
setInterval(createFloatingParticle, 3000);

// Create initial particles
for (let i = 0; i < 5; i++) {
    setTimeout(() => createFloatingParticle(), i * 600);
}

// Create additional clouds dynamically
function createCloud() {
    const cloudsContainer = document.querySelector('.clouds');
    const cloud = document.createElement('div');

    const size = Math.random() * 200 + 200; // 200-400px wide
    const height = size * 0.35; // maintain aspect ratio

    cloud.style.position = 'absolute';
    cloud.style.width = size + 'px';
    cloud.style.height = height + 'px';
    cloud.style.background = 'radial-gradient(ellipse at center, rgba(255, 255, 255, 0.12) 0%, transparent 60%)';
    cloud.style.borderRadius = '50%';
    cloud.style.filter = 'blur(35px)';
    cloud.style.top = Math.random() * 20 + '%';
    cloud.style.left = Math.random() * 80 + '%';
    cloud.style.opacity = '0';
    cloud.style.pointerEvents = 'none';

    cloudsContainer.appendChild(cloud);

    const duration = Math.random() * 30 + 50; // 50-80s
    const moveX = (Math.random() - 0.5) * 60;
    const moveY = (Math.random() - 0.5) * 20;

    setTimeout(() => {
        cloud.style.transition = `all ${duration}s ease-in-out infinite`;
        cloud.style.opacity = '0.35';

        setInterval(() => {
            const currentTransform = cloud.style.transform;
            if (currentTransform.includes('translate')) {
                cloud.style.transform = 'translate(0, 0)';
            } else {
                cloud.style.transform = `translate(${moveX}px, ${moveY}px)`;
            }
        }, duration * 1000);
    }, 100);
}

// Create 2-3 additional clouds
for (let i = 0; i < 2; i++) {
    setTimeout(() => createCloud(), i * 2000);
}
