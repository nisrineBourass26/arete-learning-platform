// Courses functionality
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

// Course database
const coursesData = {
    sports: [
        {
            id: 'tennis',
            name: 'Tennis',
            description: 'Learn tennis from basics to advanced techniques',
            image: 'images/tennis.jpg',
            price: 25,
            level: 'Beginner to Advanced',
            hourlyPrice: 25,
            monthlyPrice: 199
        },
        {
            id: 'volleyball',
            name: 'Volleyball',
            description: 'Master volleyball skills and team strategies',
            image: 'images/volleyball.jpg',
            price: 20,
            level: 'All Levels',
            hourlyPrice: 20,
            monthlyPrice: 159
        },
        {
            id: 'climbing',
            name: 'Rock Climbing',
            description: 'Indoor and outdoor climbing techniques',
            image: 'images/climbing.jpg',
            price: 35,
            level: 'Intermediate',
            hourlyPrice: 35,
            monthlyPrice: 279
        },
        {
            id: 'skating',
            name: 'Ice Skating',
            description: 'Figure skating and recreational skating',
            image: 'images/skating.jpg',
            price: 30,
            level: 'Beginner',
            hourlyPrice: 30,
            monthlyPrice: 239
        },
        {
            id: 'surfing',
            name: 'Surfing',
            description: 'Catch waves and master the ocean',
            image: 'images/surfing.jpg',
            price: 40,
            level: 'All Levels',
            hourlyPrice: 40,
            monthlyPrice: 319
        },
        {
            id: 'swimming',
            name: 'Swimming',
            description: 'Learn swimming techniques and water safety',
            image: 'images/swimming.jpg',
            price: 22,
            level: 'All Levels',
            hourlyPrice: 22,
            monthlyPrice: 179
        },
        {
            id: 'basketball',
            name: 'Basketball',
            description: 'Basketball skills and game strategies',
            image: 'images/basketball.jpg',
            price: 25,
            level: 'All Levels',
            hourlyPrice: 25,
            monthlyPrice: 199
        },
        {
            id: 'football',
            name: 'Football',
            description: 'Soccer skills and team play',
            image: 'images/football.jpg',
            price: 20,
            level: 'All Levels',
            hourlyPrice: 20,
            monthlyPrice: 159
        },
        {
            id: 'golf',
            name: 'Golf',
            description: 'Master golf techniques and course management',
            image: 'images/golf.jpg',
            price: 45,
            level: 'All Levels',
            hourlyPrice: 45,
            monthlyPrice: 359
        },
        {
            id: 'fighting',
            name: 'Martial Arts',
            description: 'Self-defense and martial arts training',
            image: 'images/martial-arts.jpg',
            price: 30,
            level: 'All Levels',
            hourlyPrice: 30,
            monthlyPrice: 239
        },
        {
            id: 'equestrian',
            name: 'Equestrian',
            description: 'Horse riding and equestrian sports',
            image: 'images/equestrian.jpg',
            price: 50,
            level: 'All Levels',
            hourlyPrice: 50,
            monthlyPrice: 399
        },
        {
            id: 'yoga',
            name: 'Yoga',
            description: 'Flexibility, balance and mindfulness',
            image: 'images/yoga.jpg',
            price: 18,
            level: 'All Levels',
            hourlyPrice: 18,
            monthlyPrice: 139
        },
        {
            id: 'fishing',
            name: 'Fishing',
            description: 'Learn fishing techniques, fly fishing, and deep sea fishing',
            image: 'images/fishing.jpg',
            price: 30,
            level: 'All Levels',
            hourlyPrice: 30,
            monthlyPrice: 239
        }
    ],
    music: [
        {
            id: 'piano',
            name: 'Piano',
            description: 'Classical and modern piano techniques',
            image: 'images/piano.jpg',
            price: 30,
            level: 'All Levels',
            hourlyPrice: 30,
            monthlyPrice: 239
        },
        {
            id: 'guitar',
            name: 'Guitar',
            description: 'Acoustic and electric guitar lessons',
            image: 'images/guitar.jpg',
            price: 25,
            level: 'All Levels',
            hourlyPrice: 25,
            monthlyPrice: 199
        },
        {
            id: 'violin',
            name: 'Violin',
            description: 'Classical violin and contemporary styles',
            image: 'images/violin.jpg',
            price: 35,
            level: 'All Levels',
            hourlyPrice: 35,
            monthlyPrice: 279
        },
        {
            id: 'cello',
            name: 'Cello',
            description: 'Deep, rich cello techniques',
            image: 'images/cello.jpg',
            price: 35,
            level: 'All Levels',
            hourlyPrice: 35,
            monthlyPrice: 279
        },
        {
            id: 'drums',
            name: 'Drums',
            description: 'Rhythm and percussion techniques',
            image: 'images/drums.jpg',
            price: 28,
            level: 'All Levels',
            hourlyPrice: 28,
            monthlyPrice: 219
        },
        {
            id: 'singing',
            name: 'Singing',
            description: 'Vocal training and performance',
            image: 'images/singing.jpg',
            price: 32,
            level: 'All Levels',
            hourlyPrice: 32,
            monthlyPrice: 259
        }
    ],
    art: [
        {
            id: 'drawing',
            name: 'Drawing',
            description: 'Pencil, charcoal and digital drawing',
            image: 'images/drawing.jpg',
            price: 22,
            level: 'All Levels',
            hourlyPrice: 22,
            monthlyPrice: 179
        },
        {
            id: 'painting',
            name: 'Painting',
            description: 'Oil, watercolor and acrylic painting',
            image: 'images/painting.jpg',
            price: 28,
            level: 'All Levels',
            hourlyPrice: 28,
            monthlyPrice: 219
        },
        {
            id: 'writing',
            name: 'Creative Writing',
            description: 'Storytelling, poetry and fonts',
            image: 'images/writing.jpg',
            price: 20,
            level: 'All Levels',
            hourlyPrice: 20,
            monthlyPrice: 159
        },
        {
            id: 'theater',
            name: 'Theater',
            description: 'Acting and stage performance',
            image: 'images/theater.jpg',
            price: 25,
            level: 'All Levels',
            hourlyPrice: 25,
            monthlyPrice: 199
        },
        {
            id: 'dance',
            name: 'Dance',
            description: 'Contemporary, ballet and modern dance',
            image: 'images/dance.jpg',
            price: 23,
            level: 'All Levels',
            hourlyPrice: 23,
            monthlyPrice: 189
        },
        {
            id: 'photography',
            name: 'Photography',
            description: 'Digital and film photography techniques',
            image: 'images/photography.jpg',
            price: 30,
            level: 'All Levels',
            hourlyPrice: 30,
            monthlyPrice: 239
        }
    ],
    handcrafts: [
        {
            id: 'pottery',
            name: 'Pottery',
            description: 'Wheel throwing and hand building',
            image: 'images/pottery.jpg',
            price: 25,
            level: 'All Levels',
            hourlyPrice: 25,
            monthlyPrice: 199
        },
        {
            id: 'crochet',
            name: 'Crochet',
            description: 'Patterns and techniques for crochet',
            image: 'images/crochet.jpg',
            price: 18,
            level: 'All Levels',
            hourlyPrice: 18,
            monthlyPrice: 139
        },
        {
            id: 'knitting',
            name: 'Knitting',
            description: 'From basic stitches to complex patterns',
            image: 'images/knitting.jpg',
            price: 18,
            level: 'All Levels',
            hourlyPrice: 18,
            monthlyPrice: 139
        },
        {
            id: 'woodworking',
            name: 'Woodworking',
            description: 'Furniture making and wood crafts',
            image: 'images/woodworking.jpg',
            price: 35,
            level: 'Intermediate',
            hourlyPrice: 35,
            monthlyPrice: 279
        },
        {
            id: 'gardening',
            name: 'Gardening',
            description: 'Organic gardening and landscape design',
            image: 'images/gardening.jpg',
            price: 20,
            level: 'All Levels',
            hourlyPrice: 20,
            monthlyPrice: 159
        },
        {
            id: 'cooking',
            name: 'Cooking',
            description: 'Culinary arts and international cuisine',
            image: 'images/cooking.jpg',
            price: 28,
            level: 'All Levels',
            hourlyPrice: 28,
            monthlyPrice: 219
        }
    ]
};

// Equipment database
const equipmentData = {
    tennis: [
        { name: 'Tennis Racket', price: 89, image: 'images/tennis-racket.jpg' },
        { name: 'Tennis Balls', price: 12, image: 'images/tennis-balls.jpg' },
        { name: 'Tennis Hat', price: 25, image: 'images/tennis-hat.jpg' },
        { name: 'Tennis Shoes', price: 120, image: 'images/tennis-shoes.jpg' }
    ],
    volleyball: [
        { name: 'Volleyball', price: 35, image: 'images/volleyball-ball.jpg' },
        { name: 'Knee Pads', price: 28, image: 'images/knee-pads.jpg' },
        { name: 'Sport Shoes', price: 95, image: 'images/sport-shoes.jpg' }
    ],
    piano: [
        { name: 'Digital Piano', price: 599, image: 'images/digital-piano.jpg' },
        { name: 'Piano Bench', price: 89, image: 'images/piano-bench.jpg' },
        { name: 'Music Books', price: 25, image: 'images/music-books.jpg' }
    ],
    guitar: [
        { name: 'Acoustic Guitar', price: 299, image: 'images/acoustic-guitar.jpg' },
        { name: 'Guitar Picks', price: 8, image: 'images/guitar-picks.jpg' },
        { name: 'Guitar Case', price: 45, image: 'images/guitar-case.jpg' }
    ],
    drawing: [
        { name: 'Drawing Pencils Set', price: 35, image: 'images/drawing-pencils.jpg' },
        { name: 'Sketchbook', price: 15, image: 'images/sketchbook.jpg' },
        { name: 'Charcoal Set', price: 22, image: 'images/charcoal-set.jpg' }
    ],
    pottery: [
        { name: 'Pottery Wheel', price: 450, image: 'images/pottery-wheel.jpg' },
        { name: 'Clay Set', price: 35, image: 'images/clay-set.jpg' },
        { name: 'Pottery Tools', price: 58, image: 'images/pottery-tools.jpg' }
    ],
    cooking: [
        { name: 'Chef Knife Set', price: 120, image: 'images/chef-knife.jpg' },
        { name: 'Cooking Pans', price: 89, image: 'images/cooking-pans.jpg' },
        { name: 'Mixing Bowls', price: 45, image: 'images/mixing-bowls.jpg' }
    ],
    gardening: [
        { name: 'Garden Tools Set', price: 65, image: 'images/garden-tools.jpg' },
        { name: 'Planting Seeds', price: 18, image: 'images/plant-seeds.jpg' },
        { name: 'Watering Can', price: 25, image: 'images/watering-can.jpg' }
    ],
    fishing: [
        { name: 'Fishing Rod', price: 89, image: 'images/fishing-rod.jpg' },
        { name: 'Fishing Reel', price: 65, image: 'images/fishing-reel.jpg' },
        { name: 'Tackle Box', price: 45, image: 'images/tackle-box.jpg' },
        { name: 'Fishing Lures', price: 25, image: 'images/fishing-lures.jpg' }
    ],
    climbing: [
        { name: 'Climbing Harness', price: 65, image: 'images/climbing-harness.jpg' },
        { name: 'Climbing Shoes', price: 120, image: 'images/climbing-shoes.jpg' },
        { name: 'Climbing Rope', price: 45, image: 'images/climbing-rope.jpg' },
        { name: 'Chalk Bag', price: 25, image: 'images/chalk-bag.jpg' }
    ],
    skating: [
        { name: 'Ice Skates', price: 89, image: 'images/ice-skates.jpg' },
        { name: 'Skating Outfit', price: 65, image: 'images/skating-outfit.jpg' },
        { name: 'Skating Guards', price: 35, image: 'images/skating-guards.jpg' }
    ],
    surfing: [
        { name: 'Surfboard', price: 450, image: 'images/surfboard.jpg' },
        { name: 'Wetsuit', price: 120, image: 'images/wetsuit.jpg' },
        { name: 'Surf Wax', price: 15, image: 'images/surf-wax.jpg' }
    ],
    swimming: [
        { name: 'Swimming Goggles', price: 25, image: 'images/swimming-goggles.jpg' },
        { name: 'Swimming Cap', price: 15, image: 'images/swimming-cap.jpg' },
        { name: 'Swim Fins', price: 35, image: 'images/swim-fins.jpg' }
    ],
    basketball: [
        { name: 'Basketball', price: 35, image: 'images/basketball.jpg' },
        { name: 'Basketball Shoes', price: 110, image: 'images/basketball-shoes.jpg' },
        { name: 'Basketball Jersey', price: 45, image: 'images/basketball-jersey.jpg' }
    ],
    football: [
        { name: 'Football', price: 35, image: 'images/football.jpg' },
        { name: 'Football Cleats', price: 85, image: 'images/football-cleats.jpg' },
        { name: 'Shin Guards', price: 25, image: 'images/shin-guards.jpg' }
    ],
    golf: [
        { name: 'Golf Clubs', price: 299, image: 'images/golf-clubs.jpg' },
        { name: 'Golf Balls', price: 25, image: 'images/golf-balls.jpg' },
        { name: 'Golf Bag', price: 89, image: 'images/golf-bag.jpg' }
    ],
    fighting: [
        { name: 'Martial Arts Uniform', price: 65, image: 'images/martial-arts-uniform.jpg' },
        { name: 'Training Gloves', price: 35, image: 'images/training-gloves.jpg' },
        { name: 'Punching Bag', price: 89, image: 'images/punching-bag.jpg' }
    ],
    equestrian: [
        { name: 'Riding Helmet', price: 85, image: 'images/riding-helmet.jpg' },
        { name: 'Riding Boots', price: 120, image: 'images/riding-boots.jpg' },
        { name: 'Horse Grooming Kit', price: 45, image: 'images/grooming-kit.jpg' }
    ],
    yoga: [
        { name: 'Yoga Mat', price: 35, image: 'images/yoga-mat.jpg' },
        { name: 'Yoga Blocks', price: 25, image: 'images/yoga-blocks.jpg' },
        { name: 'Yoga Strap', price: 15, image: 'images/yoga-strap.jpg' }
    ],
    cello: [
        { name: 'Cello', price: 899, image: 'images/cello.jpg' },
        { name: 'Cello Bow', price: 120, image: 'images/cello-bow.jpg' },
        { name: 'Cello Case', price: 180, image: 'images/cello-case.jpg' }
    ],
    drums: [
        { name: 'Drum Set', price: 489, image: 'images/drum-set.jpg' },
        { name: 'Drum Sticks', price: 15, image: 'images/drum-sticks.jpg' },
        { name: 'Drum Throne', price: 65, image: 'images/drum-throne.jpg' }
    ],
    singing: [
        { name: 'Microphone', price: 89, image: 'images/microphone.jpg' },
        { name: 'Music Stand', price: 35, image: 'images/music-stand.jpg' },
        { name: 'Vocal Exercises Book', price: 25, image: 'images/vocal-exercises.jpg' }
    ],
    painting: [
        { name: 'Paint Brushes Set', price: 45, image: 'images/paint-brushes.jpg' },
        { name: 'Canvas Set', price: 35, image: 'images/canvas-set.jpg' },
        { name: 'Paint Palette', price: 25, image: 'images/paint-palette.jpg' }
    ],
    writing: [
        { name: 'Writing Journal', price: 25, image: 'images/writing-journal.jpg' },
        { name: 'Fountain Pen Set', price: 65, image: 'images/fountain-pen.jpg' },
        { name: 'Writing Desk Lamp', price: 45, image: 'images/desk-lamp.jpg' }
    ],
    theater: [
        { name: 'Acting Scripts', price: 35, image: 'images/acting-scripts.jpg' },
        { name: 'Stage Makeup Kit', price: 65, image: 'images/makeup-kit.jpg' },
        { name: 'Costume Set', price: 89, image: 'images/costume-set.jpg' }
    ],
    dance: [
        { name: 'Dance Shoes', price: 85, image: 'images/dance-shoes.jpg' },
        { name: 'Dance Outfit', price: 65, image: 'images/dance-outfit.jpg' },
        { name: 'Dance Floor Mat', price: 45, image: 'images/dance-mat.jpg' }
    ],
    photography: [
        { name: 'Camera', price: 599, image: 'images/camera.jpg' },
        { name: 'Camera Lens', price: 299, image: 'images/camera-lens.jpg' },
        { name: 'Tripod', price: 89, image: 'images/tripod.jpg' }
    ],
    crochet: [
        { name: 'Crochet Hooks Set', price: 25, image: 'images/crochet-hooks.jpg' },
        { name: 'Crochet Thread', price: 15, image: 'images/crochet-thread.jpg' },
        { name: 'Crochet Patterns Book', price: 35, image: 'images/crochet-patterns.jpg' }
    ],
    knitting: [
        { name: 'Knitting Needles Set', price: 35, image: 'images/knitting-needles.jpg' },
        { name: 'Yarn Bundle', price: 25, image: 'images/yarn-bundle.jpg' },
        { name: 'Knitting Bag', price: 45, image: 'images/knitting-bag.jpg' }
    ]
};

// Check authentication
function checkAuth() {
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }
}

// Get category from URL
function getCategoryFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('category');
}

// Load courses for category
function loadCourses() {
    const category = getCategoryFromURL();
    const courses = coursesData[category] || [];
    
    // Update page title and description
    const categoryTitles = {
        sports: 'Sports Courses',
        music: 'Music Courses',
        art: 'Art Courses',
        handcrafts: 'Handcrafts Courses'
    };
    
    const categoryDescriptions = {
        sports: 'Physical activities and fitness training',
        music: 'Learn musical instruments and vocal training',
        art: 'Creative expression and artistic skills',
        handcrafts: 'Traditional crafting and DIY skills'
    };
    
    document.getElementById('categoryTitle').textContent = categoryTitles[category] || 'Courses';
    document.getElementById('categoryDescription').textContent = categoryDescriptions[category] || 'Explore our available courses';
    
    // Display courses
    const coursesGrid = document.getElementById('coursesGrid');
    coursesGrid.innerHTML = '';
    
    courses.forEach(course => {
        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';
        courseCard.dataset.category = category;
        courseCard.onclick = () => goToCourseDetail(category, course.id);
        
        courseCard.innerHTML = `
            <div class="course-image">
                <img src="${course.image}" alt="${course.name}">
            </div>
            <div class="course-info">
                <h3>${course.name}</h3>
                <p>${course.description}</p>
                <div class="course-price">
                    <span class="price-label">From:</span>
                    <span class="price-value">$${course.price}/hour</span>
                </div>
                <div class="course-level">${course.level}</div>
            </div>
        `;
        
        coursesGrid.appendChild(courseCard);
    });
}

// Get equipment for a specific course
function getEquipmentForCourse(courseId) {
    const equipment = equipmentData[courseId] || [];
    return equipment.map(item => `
        <div class="equipment-item">
            <img src="${item.image}" alt="${item.name}" title="${item.name}">
            <span>${item.name}</span>
        </div>
    `).join('');
}

// Navigate to course detail
function goToCourseDetail(category, courseId) {
    window.location.href = `course-detail.html?category=${category}&course=${courseId}`;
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

// Language functionality
const translations = {
    en: {
        courses: 'Courses',
        exploreCourses: 'Explore our available courses',
        sports: 'Sports',
        music: 'Music',
        art: 'Art',
        handcrafts: 'Handcrafts',
        beginner: 'Beginner',
        intermediate: 'Intermediate',
        advanced: 'Advanced',
        allLevels: 'All Levels',
        hourly: 'Per Hour',
        monthly: 'Per Month'
    },
    fr: {
        courses: 'Cours',
        exploreCourses: 'Explorez nos cours disponibles',
        sports: 'Sports',
        music: 'Musique',
        art: 'Art',
        handcrafts: 'Artisanat',
        beginner: 'Débutant',
        intermediate: 'Intermédiaire',
        advanced: 'Avancé',
        allLevels: 'Tous niveaux',
        hourly: 'Par heure',
        monthly: 'Par mois'
    }
};

function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'fr' : 'en';
    localStorage.setItem('language', currentLanguage);
    updateLanguage();
}

function updateLanguage() {
    document.getElementById('currentLang').textContent = currentLanguage.toUpperCase();
    document.getElementById('categoryTitle').textContent = translations[currentLanguage].courses;
    document.getElementById('categoryDescription').textContent = translations[currentLanguage].exploreCourses;
    
    // Don't override course names - they should remain as they are
    // Only translate the page headers and static text
}

function getCourseDescription(category, language) {
    const descriptions = {
        en: {
            sports: 'Physical activities and fitness training',
            music: 'Learn to play various musical instruments',
            art: 'Express your creativity through visual arts',
            handcrafts: 'Master traditional crafting techniques'
        },
        fr: {
            sports: 'Activités physiques et entraînement fitness',
            music: 'Apprenez à jouer divers instruments de musique',
            art: 'Exprimez votre créativité à travers les arts visuels',
            handcrafts: 'Maîtrisez les techniques d\'artisanat traditionnelles'
        }
    };
    return descriptions[language][category] || descriptions.en[category];
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    initDarkMode();
    loadCourses();
    updateLanguage();
});
