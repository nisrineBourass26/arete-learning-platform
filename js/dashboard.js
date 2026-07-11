// Dashboard functionality
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let currentLanguage = localStorage.getItem('language') || 'en';
let darkMode = localStorage.getItem('darkMode') === 'true';

// Initialize dark mode
function initDarkMode() {
    if (darkMode) {
        document.body.classList.add('dark-mode');
    }
}

// Toggle dark mode
function toggleDarkMode() {
    darkMode = !darkMode;
    localStorage.setItem('darkMode', darkMode);
    document.body.classList.toggle('dark-mode');
}

// Language translations
const translations = {
    en: {
        welcome: 'Welcome back',
        chooseCategory: 'Choose a category to start learning',
        sports: 'Sports',
        music: 'Music',
        art: 'Art',
        handcrafts: 'Handcrafts',
        sportsDesc: 'Physical activities and fitness',
        musicDesc: 'Learn musical instruments',
        artDesc: 'Creative expression and design',
        handcraftsDesc: 'Traditional crafting skills'
    },
    fr: {
        welcome: 'Bienvenue',
        chooseCategory: 'Choisissez une catégorie pour commencer',
        sports: 'Sports',
        music: 'Musique',
        art: 'Art',
        handcrafts: 'Artisanat',
        sportsDesc: 'Activités physiques et fitness',
        musicDesc: 'Apprenez des instruments de musique',
        artDesc: 'Expression créative et design',
        handcraftsDesc: 'Compétences artisanales traditionnelles'
    }
};

// Check authentication
function checkAuth() {
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }
    
    // Update user name in welcome message
    document.getElementById('userName').textContent = currentUser.name;
    
    // Update language button
    updateLanguageButton();
    
    // Apply translations
    applyTranslations();
}

// Toggle language
function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'fr' : 'en';
    localStorage.setItem('language', currentLanguage);
    updateLanguageButton();
    applyTranslations();
}

// Update language button
function updateLanguageButton() {
    const langSpan = document.getElementById('currentLang');
    if (langSpan) {
        langSpan.textContent = currentLanguage.toUpperCase();
    }
}

// Apply translations
function applyTranslations() {
    const t = translations[currentLanguage];
    
    // Update welcome message
    const welcomeMessage = document.querySelector('.welcome-section h2');
    if (welcomeMessage) {
        welcomeMessage.innerHTML = `${t.welcome}, <span id="userName">${currentUser.name}</span>!`;
    }
    
    // Update description
    const description = document.querySelector('.welcome-section p');
    if (description) {
        description.textContent = t.chooseCategory;
    }
    
    // Update category cards
    updateCategoryCards(t);
}

// Update category cards
function updateCategoryCards(t) {
    const categoryCards = document.querySelectorAll('.category-card');
    
    const categoryData = [
        { selector: '.category-card:nth-child(1) h3', text: t.sports, desc: t.sportsDesc },
        { selector: '.category-card:nth-child(2) h3', text: t.music, desc: t.musicDesc },
        { selector: '.category-card:nth-child(3) h3', text: t.art, desc: t.artDesc },
        { selector: '.category-card:nth-child(4) h3', text: t.handcrafts, desc: t.handcraftsDesc }
    ];
    
    categoryData.forEach((category, index) => {
        const titleElement = document.querySelector(category.selector);
        const card = categoryCards[index];
        if (titleElement && card) {
            titleElement.textContent = category.text;
            const descElement = card.querySelector('p');
            if (descElement) {
                descElement.textContent = category.desc;
            }
        }
    });
}

// Navigate to category
function goToCategory(category) {
    window.location.href = `courses.html?category=${category}`;
}

// Show profile
function showProfile() {
    window.location.href = 'profile.html';
}

// Show competitions
function showCompetitions() {
    window.location.href = 'competitions.html';
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    initDarkMode();
    loadCourses();
});
