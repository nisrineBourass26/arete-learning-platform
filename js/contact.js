// Contact page functionality
let currentLanguage = 'en';
const translations = {
    en: {
        pageTitle: 'Contact Us - Areté Learning',
        headerTitle: 'Contact Us',
        headerSubtitle: 'Get in touch with us for any questions or support',
        getInTouch: 'Get in Touch',
        getInTouchText: "We're here to help and answer any questions you might have. We look forward to hearing from you.",
        email: 'Email',
        phone: 'Phone',
        location: 'Location',
        name: 'Name *',
        emailLabel: 'Email *',
        subject: 'Subject *',
        message: 'Message *',
        clear: 'Clear',
        sendMessage: 'Send Message',
        successTitle: 'Message Sent!',
        successMessage: "Thank you for contacting us! We've received your message and will get back to you within 24 hours.",
        close: 'Close'
    },
    fr: {
        pageTitle: 'Nous Contacter - Areté Learning',
        headerTitle: 'Nous Contacter',
        headerSubtitle: 'Contactez-nous pour toute question ou support',
        getInTouch: 'Contactez-nous',
        getInTouchText: 'Nous sommes là pour aider et répondre à toutes vos questions. Nous avons hâte de vous entendre.',
        email: 'Email',
        phone: 'Téléphone',
        location: 'Localisation',
        name: 'Nom *',
        emailLabel: 'Email *',
        subject: 'Sujet *',
        message: 'Message *',
        clear: 'Effacer',
        sendMessage: 'Envoyer le Message',
        successTitle: 'Message Envoyé!',
        successMessage: 'Merci de nous contacter! Nous avons reçu votre message et vous répondrons dans les 24 heures.',
        close: 'Fermer'
    }
};

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    updateLanguageButton();
    // checkAuth(); // Temporarily commented out for testing
});

// Check authentication
function checkAuth() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
        window.location.href = 'index.html';
    }
}

// Toggle language
function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'fr' : 'en';
    updateLanguage();
    updateLanguageButton();
}

// Update language
function updateLanguage() {
    const elements = {
        'headerTitle': document.querySelector('.contact-header h2'),
        'headerSubtitle': document.querySelector('.contact-header p'),
        'getInTouch': document.querySelector('.info-section h3'),
        'getInTouchText': document.querySelector('.info-section p'),
        'name': document.querySelector('label[for="name"]'),
        'emailLabel': document.querySelector('label[for="email"]'),
        'subject': document.querySelector('label[for="subject"]'),
        'message': document.querySelector('label[for="message"]'),
        'clear': document.querySelector('.btn-cancel'),
        'sendMessage': document.querySelector('.btn-submit'),
        'successTitle': document.querySelector('.modal-header h2'),
        'successMessage': document.querySelector('.success-message p'),
        'close': document.querySelector('.success-message .btn-submit')
    };

    // Update page title
    document.title = translations[currentLanguage].pageTitle;

    // Update elements
    Object.keys(elements).forEach(key => {
        if (elements[key] && translations[currentLanguage][key]) {
            elements[key].textContent = translations[currentLanguage][key];
        }
    });

    // Update contact item labels
    const contactLabels = document.querySelectorAll('.contact-text h4');
    if (contactLabels.length >= 3) {
        contactLabels[0].textContent = translations[currentLanguage].email;
        contactLabels[1].textContent = translations[currentLanguage].phone;
        contactLabels[2].textContent = translations[currentLanguage].location;
    }
}

// Update language button
function updateLanguageButton() {
    const langBtn = document.getElementById('currentLang');
    if (langBtn) {
        langBtn.textContent = currentLanguage.toUpperCase();
    }
}

// Handle form submission
function handleSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message')
    };

    // Validate form
    if (!data.name || !data.email || !data.subject || !data.message) {
        alert('Please fill in all required fields.');
        return;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        alert('Please enter a valid email address.');
        return;
    }

    // Simulate sending message (in real app, this would send to server)
    console.log('Contact form submission:', data);
    
    // Show success modal
    showSuccessModal();
    
    // Reset form
    event.target.reset();
}

// Show success modal
function showSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Close modal
function closeModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Reset form
function resetForm() {
    const form = document.getElementById('contactForm');
    if (form) {
        form.reset();
    }
}

// Show profile
function showProfile() {
    window.location.href = 'profile.html';
}

// Logout
function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    window.location.href = 'index.html';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('successModal');
    if (modal && event.target === modal) {
        closeModal();
    }
}

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add form field animations
document.addEventListener('DOMContentLoaded', function() {
    const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
    
    formInputs.forEach(input => {
        // Add focus effect
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
        
        // Add input animation
        input.addEventListener('input', function() {
            if (this.value) {
                this.parentElement.classList.add('has-value');
            } else {
                this.parentElement.classList.remove('has-value');
            }
        });
    });
});

// Add contact item hover effects
document.addEventListener('DOMContentLoaded', function() {
    const contactItems = document.querySelectorAll('.contact-item');
    
    contactItems.forEach((item, index) => {
        // Add staggered animation on load
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, 100 * (index + 1));
    });
});

// Add form submission loading state
function showLoadingState(button) {
    const originalText = button.textContent;
    button.disabled = true;
    button.innerHTML = '<span class="spinner"></span> Sending...';
    button.style.background = 'var(--accent-dark)';
    
    setTimeout(() => {
        button.disabled = false;
        button.textContent = originalText;
        button.style.background = '';
    }, 2000);
}

// Enhanced form submission with loading state
function handleSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message')
    };

    // Validate form
    if (!data.name || !data.email || !data.subject || !data.message) {
        alert('Please fill in all required fields.');
        return;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        alert('Please enter a valid email address.');
        return;
    }

    // Show loading state
    const submitButton = event.target.querySelector('.btn-submit');
    showLoadingState(submitButton);

    // Simulate sending message
    setTimeout(() => {
        console.log('Contact form submission:', data);
        showSuccessModal();
        event.target.reset();
    }, 2000);
}
