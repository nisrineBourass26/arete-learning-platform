// Course detail functionality
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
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
let currentLanguage = localStorage.getItem('language') || 'en';

// Language translations
const translations = {
    en: {
        selectCoach: 'Select Your Coach',
        maleCoach: 'Male Coach',
        femaleCoach: 'Female Coach',
        choosePlan: 'Choose Your Plan',
        perHour: 'Per Hour',
        perMonth: 'Per Month',
        flexibleHourly: 'Flexible hourly sessions',
        unlimitedMonthly: 'Unlimited monthly access',
        equipment: 'Required Equipment',
        courseEnrollment: 'Course Enrollment Form',
        fullName: 'Full Name',
        email: 'Email',
        phoneNumber: 'Phone Number',
        age: 'Age',
        address: 'Address',
        city: 'City',
        country: 'Country',
        experience: 'Previous Experience',
        goals: 'What are your goals for this course?',
        availability: 'Preferred Schedule',
        emergencyContact: 'Emergency Contact Name',
        emergencyPhone: 'Emergency Phone',
        relationship: 'Relationship',
        medical: 'Medical Conditions or Allergies',
        terms: 'I agree to terms and conditions and understand cancellation policy',
        newsletter: 'I would like to receive updates and special offers',
        enrollmentSummary: 'Enrollment Summary',
        payment: 'Payment Information',
        cardNumber: 'Card Number',
        expiryDate: 'Expiry Date',
        cvv: 'CVV',
        nameOnCard: 'Name on Card',
        creditDebit: 'Credit/Debit Card',
        paypal: 'PayPal',
        cancel: 'Cancel',
        completeEnrollment: 'Complete Enrollment'
    },
    fr: {
        selectCoach: 'Sélectionnez votre coach',
        maleCoach: 'Coach masculin',
        femaleCoach: 'Coach féminin',
        choosePlan: 'Choisissez votre plan',
        perHour: 'Par heure',
        perMonth: 'Par mois',
        flexibleHourly: 'Sessions horaires flexibles',
        unlimitedMonthly: 'Accès mensuel illimité',
        equipment: 'Équipement requis',
        courseEnrollment: 'Formulaire d\'inscription au cours',
        fullName: 'Nom complet',
        email: 'Email',
        phoneNumber: 'Numéro de téléphone',
        age: 'Âge',
        address: 'Adresse',
        city: 'Ville',
        country: 'Pays',
        experience: 'Expérience précédente',
        goals: 'Quels sont vos objectifs pour ce cours?',
        availability: 'Horaire préféré',
        emergencyContact: 'Nom du contact d\'urgence',
        emergencyPhone: 'Téléphone d\'urgence',
        relationship: 'Relation',
        medical: 'Conditions médicales ou allergies',
        terms: 'J\'accepte les termes et conditions et comprends la politique d\'annulation',
        newsletter: 'Je souhaite recevoir des mises à jour et des offres spéciales',
        enrollmentSummary: 'Résumé d\'inscription',
        payment: 'Informations de paiement',
        cardNumber: 'Numéro de carte',
        expiryDate: 'Date d\'expiration',
        cvv: 'CVV',
        nameOnCard: 'Nom sur la carte',
        creditDebit: 'Carte de crédit/débit',
        paypal: 'PayPal',
        cancel: 'Annuler',
        completeEnrollment: 'Compléter l\'inscription'
    }
};

// Course database (imported from courses.js)
const coursesData = {
    sports: [
        {
            id: 'tennis',
            name: 'Tennis',
            description: 'Learn tennis from basics to advanced techniques. Master your serve, improve your backhand, and develop winning strategies on the court.',
            image: 'images/tennis.jpg',
            price: 25,
            level: 'Beginner to Advanced',
            hourlyPrice: 25,
            monthlyPrice: 199
        },
        {
            id: 'volleyball',
            name: 'Volleyball',
            description: 'Master volleyball skills and team strategies. Learn spiking, serving, blocking, and team coordination.',
            image: 'images/volleyball.jpg',
            price: 20,
            level: 'All Levels',
            hourlyPrice: 20,
            monthlyPrice: 159
        },
        {
            id: 'climbing',
            name: 'Rock Climbing',
            description: 'Indoor and outdoor climbing techniques. Build strength, learn safety procedures, and conquer challenging routes.',
            image: 'images/climbing.jpg',
            price: 35,
            level: 'Intermediate',
            hourlyPrice: 35,
            monthlyPrice: 279
        },
        {
            id: 'skating',
            name: 'Ice Skating',
            description: 'Figure skating and recreational skating. Learn basic gliding, turns, and advanced figure skating techniques.',
            image: 'images/skating.jpg',
            price: 30,
            level: 'Beginner',
            hourlyPrice: 30,
            monthlyPrice: 239
        },
        {
            id: 'surfing',
            name: 'Surfing',
            description: 'Catch waves and master the ocean. Learn paddling techniques, wave reading, and surfing etiquette.',
            image: 'images/surfing.jpg',
            price: 40,
            level: 'All Levels',
            hourlyPrice: 40,
            monthlyPrice: 319
        },
        {
            id: 'swimming',
            name: 'Swimming',
            description: 'Learn swimming techniques and water safety. Master different strokes and improve your endurance.',
            image: 'images/swimming.jpg',
            price: 22,
            level: 'All Levels',
            hourlyPrice: 22,
            monthlyPrice: 179
        },
        {
            id: 'basketball',
            name: 'Basketball',
            description: 'Basketball skills and game strategies. Improve shooting, dribbling, and team play.',
            image: 'images/basketball.jpg',
            price: 25,
            level: 'All Levels',
            hourlyPrice: 25,
            monthlyPrice: 199
        },
        {
            id: 'football',
            name: 'Football',
            description: 'Soccer skills and team play. Learn ball control, passing, shooting, and game tactics.',
            image: 'images/football.jpg',
            price: 20,
            level: 'All Levels',
            hourlyPrice: 20,
            monthlyPrice: 159
        },
        {
            id: 'golf',
            name: 'Golf',
            description: 'Master golf techniques and course management. Perfect your swing and lower your handicap.',
            image: 'images/golf.jpg',
            price: 45,
            level: 'All Levels',
            hourlyPrice: 45,
            monthlyPrice: 359
        },
        {
            id: 'fighting',
            name: 'Martial Arts',
            description: 'Self-defense and martial arts training. Learn discipline, respect, and effective self-defense techniques.',
            image: 'images/martial-arts.jpg',
            price: 30,
            level: 'All Levels',
            hourlyPrice: 30,
            monthlyPrice: 239
        },
        {
            id: 'equestrian',
            name: 'Equestrian',
            description: 'Horse riding and equestrian sports. Learn horse care, riding techniques, and show jumping.',
            image: 'images/equestrian.jpg',
            price: 50,
            level: 'All Levels',
            hourlyPrice: 50,
            monthlyPrice: 399
        },
        {
            id: 'yoga',
            name: 'Yoga',
            description: 'Flexibility, balance and mindfulness. Improve your physical and mental well-being through yoga practice.',
            image: 'images/yoga.jpg',
            price: 18,
            level: 'All Levels',
            hourlyPrice: 18,
            monthlyPrice: 139
        },
        {
            id: 'fishing',
            name: 'Fishing',
            description: 'Learn fishing techniques, fly fishing, and deep sea fishing. Master casting, bait selection, and catch different fish species.',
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
            description: 'Classical and modern piano techniques. Learn music theory, sight-reading, and performance skills.',
            image: 'images/piano.jpg',
            price: 30,
            level: 'All Levels',
            hourlyPrice: 30,
            monthlyPrice: 239
        },
        {
            id: 'guitar',
            name: 'Guitar',
            description: 'Acoustic and electric guitar lessons. Learn chords, scales, and your favorite songs.',
            image: 'images/guitar.jpg',
            price: 25,
            level: 'All Levels',
            hourlyPrice: 25,
            monthlyPrice: 199
        },
        {
            id: 'violin',
            name: 'Violin',
            description: 'Classical violin and contemporary styles. Master bowing techniques and musical expression.',
            image: 'images/violin.jpg',
            price: 35,
            level: 'All Levels',
            hourlyPrice: 35,
            monthlyPrice: 279
        },
        {
            id: 'cello',
            name: 'Cello',
            description: 'Deep, rich cello techniques. Learn proper posture, bowing, and beautiful tone production.',
            image: 'images/cello.jpg',
            price: 35,
            level: 'All Levels',
            hourlyPrice: 35,
            monthlyPrice: 279
        },
        {
            id: 'drums',
            name: 'Drums',
            description: 'Rhythm and percussion techniques. Learn different beats, fills, and musical styles.',
            image: 'images/drums.jpg',
            price: 28,
            level: 'All Levels',
            hourlyPrice: 28,
            monthlyPrice: 219
        },
        {
            id: 'singing',
            name: 'Singing',
            description: 'Vocal training and performance. Improve your range, breath control, and stage presence.',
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
            description: 'Pencil, charcoal and digital drawing. Learn perspective, shading, and composition techniques.',
            image: 'images/drawing.jpg',
            price: 22,
            level: 'All Levels',
            hourlyPrice: 22,
            monthlyPrice: 179
        },
        {
            id: 'painting',
            name: 'Painting',
            description: 'Oil, watercolor and acrylic painting. Explore color theory and create beautiful artwork.',
            image: 'images/painting.jpg',
            price: 28,
            level: 'All Levels',
            hourlyPrice: 28,
            monthlyPrice: 219
        },
        {
            id: 'writing',
            name: 'Creative Writing',
            description: 'Storytelling, poetry and fonts. Develop your voice and master the art of written expression.',
            image: 'images/writing.jpg',
            price: 20,
            level: 'All Levels',
            hourlyPrice: 20,
            monthlyPrice: 159
        },
        {
            id: 'theater',
            name: 'Theater',
            description: 'Acting and stage performance. Learn character development, improvisation, and stage presence.',
            image: 'images/theater.jpg',
            price: 25,
            level: 'All Levels',
            hourlyPrice: 25,
            monthlyPrice: 199
        },
        {
            id: 'dance',
            name: 'Dance',
            description: 'Contemporary, ballet and modern dance. Improve flexibility, coordination, and artistic expression.',
            image: 'images/dance.jpg',
            price: 23,
            level: 'All Levels',
            hourlyPrice: 23,
            monthlyPrice: 189
        },
        {
            id: 'photography',
            name: 'Photography',
            description: 'Digital and film photography techniques. Master composition, lighting, and post-processing.',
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
            description: 'Wheel throwing and hand building. Create beautiful ceramic pieces from clay.',
            image: 'images/pottery.jpg',
            price: 25,
            level: 'All Levels',
            hourlyPrice: 25,
            monthlyPrice: 199
        },
        {
            id: 'crochet',
            name: 'Crochet',
            description: 'Patterns and techniques for crochet. Create blankets, clothing, and decorative items.',
            image: 'images/crochet.jpg',
            price: 18,
            level: 'All Levels',
            hourlyPrice: 18,
            monthlyPrice: 139
        },
        {
            id: 'knitting',
            name: 'Knitting',
            description: 'From basic stitches to complex patterns. Create warm and beautiful handmade items.',
            image: 'images/knitting.jpg',
            price: 18,
            level: 'All Levels',
            hourlyPrice: 18,
            monthlyPrice: 139
        },
        {
            id: 'woodworking',
            name: 'Woodworking',
            description: 'Furniture making and wood crafts. Learn joinery techniques and create functional art.',
            image: 'images/woodworking.jpg',
            price: 35,
            level: 'Intermediate',
            hourlyPrice: 35,
            monthlyPrice: 279
        },
        {
            id: 'gardening',
            name: 'Gardening',
            description: 'Organic gardening and landscape design. Grow your own food and create beautiful gardens.',
            image: 'images/gardening.jpg',
            price: 20,
            level: 'All Levels',
            hourlyPrice: 20,
            monthlyPrice: 159
        },
        {
            id: 'cooking',
            name: 'Cooking',
            description: 'Culinary arts and international cuisine. Master cooking techniques and explore world flavors.',
            image: 'images/cooking.jpg',
            price: 28,
            level: 'All Levels',
            hourlyPrice: 28,
            monthlyPrice: 219
        }
    ]
};
const equipmentData = {
    tennis: [
        { name: 'Tennis Racket', price: 79.99, image: 'images/tennis-racket.jpg' },
        { name: 'Tennis Balls (3-pack)', price: 2.99, image: 'images/tennis-balls.jpg' },
        { name: 'Tennis Shoes', price: 119.99, image: 'images/tennis-shoes.jpg' },
        { name: 'Tennis Bag', price: 35.99, image: 'images/tennis-bag.jpg' }
    ],
    climbing: [
        { name: 'Climbing Harness', price: 35.99, image: 'images/climbing-harness.jpg' },
        { name: 'Climbing Shoes', price: 79.99, image: 'images/climbing-shoes.jpg' },
        { name: 'Climbing Rope', price: 45.99, image: 'images/climbing-rope.jpg' },
        { name: 'Chalk Bag', price: 25.99, image: 'images/chalk-bag.jpg' }
    ],
    skating: [
        { name: 'Ice Skates', price: 89, image: 'images/ice-skates.jpg' },
        { name: 'Skating Guards', price: 35, image: 'images/skating-guards.jpg' }
    ],
    fighting: [
        { name: 'Martial Arts Uniform', price: 25.99, image: 'images/martial-arts-uniform.jpg' },
        { name: 'Training Gloves', price: 19.99, image: 'images/training-gloves.jpg' },
        { name: 'Punching Bag', price: 59.99, image: 'images/punching-bag.jpg' }
    ],
    yoga: [
        { name: 'Yoga Mat', price: 25.99, image: 'images/yoga-mat.jpg' },
        { name: 'Yoga Blocks', price: 15.99, image: 'images/yoga-blocks.jpg' },
        { name: 'Yoga Strap', price: 12.99, image: 'images/yoga-strap.jpg' }
    ],
    dance: [
        { name: 'Dance Shoes', price: 69.99, image: 'images/dance-shoes.jpg' }
    ],
    guitar: [
        { name: 'Acoustic Guitar', price: 299, image: 'images/acoustic-guitar.jpg' },
        { name: 'Guitar Case', price: 79, image: 'images/guitar-case.jpg' },
        { name: 'Guitar Picks (12-pack)', price: 9, image: 'images/guitar-picks.jpg' },
        { name: 'Guitar Strap', price: 19, image: 'images/guitar-strap.jpg' },
        { name: 'Tuner', price: 25, image: 'images/tuner.jpg' },
        { name: 'Capo', price: 15, image: 'images/capo.jpg' },
        { name: 'Guitar Stand', price: 29, image: 'images/guitar-stand.jpg' }
    ],
    piano: [
        { name: 'Digital Piano', price: 599, image: 'images/digital-piano.jpg' },
        { name: 'Piano Bench', price: 89, image: 'images/piano-bench.jpg' },
        { name: 'Piano Cover', price: 45, image: 'images/piano-cover.jpg' },
        { name: 'Metronome', price: 35, image: 'images/metronome.jpg' },
        { name: 'Piano Books', price: 29, image: 'images/piano-books.jpg' },
        { name: 'Headphones', price: 49, image: 'images/headphones.jpg' }
    ],
    drums: [
        { name: 'Drum Sticks', price: 12, image: 'images/drum-sticks.jpg' },
        { name: 'Practice Pad', price: 39, image: 'images/practice-pad.jpg' },
        { name: 'Drum Throne', price: 79, image: 'images/drum-throne.jpg' },
        { name: 'Drum Key', price: 8, image: 'images/drum-key.jpg' },
        { name: 'Ear Plugs', price: 15, image: 'images/ear-plugs.jpg' },
        { name: 'Drum Rug', price: 59, image: 'images/drum-rug.jpg' }
    ],
    violin: [
        { name: 'Violin Bow', price: 89, image: 'images/violin-bow.jpg' },
        { name: 'Rosin', price: 12, image: 'images/rosin.jpg' },
        { name: 'Violin Case', price: 129, image: 'images/violin-case.jpg' },
        { name: 'Shoulder Rest', price: 25, image: 'images/shoulder-rest.jpg' },
        { name: 'Music Stand', price: 39, image: 'images/music-stand.jpg' },
        { name: 'Violin Strings', price: 35, image: 'images/violin-strings.jpg' }
    ],
    painting: [
        { name: 'Paint Brushes Set', price: 29, image: 'images/paint-brushes.jpg' },
        { name: 'Canvas (3-pack)', price: 19, image: 'images/canvas.jpg' },
        { name: 'Acrylic Paints Set', price: 45, image: 'images/acrylic-paints.jpg' },
        { name: 'Easel', price: 89, image: 'images/easel.jpg' },
        { name: 'Palette', price: 15, image: 'images/palette.jpg' },
        { name: 'Painting Apron', price: 22, image: 'images/painting-apron.jpg' },
        { name: 'Water Cup', price: 8, image: 'images/water-cup.jpg' }
    ],
    drawing: [
        { name: 'Drawing Pencils Set', price: 19, image: 'images/drawing-pencils.jpg' },
        { name: 'Sketchbook', price: 14, image: 'images/sketchbook.jpg' },
        { name: 'Eraser Set', price: 8, image: 'images/eraser-set.jpg' },
        { name: 'Drawing Paper', price: 12, image: 'images/drawing-paper.jpg' },
        { name: 'Blending Stumps', price: 6, image: 'images/blending-stumps.jpg' },
        { name: 'Drawing Board', price: 35, image: 'images/drawing-board.jpg' }
    ],
    pottery: [
        { name: 'Pottery Wheel', price: 299, image: 'images/pottery-wheel.jpg' },
        { name: 'Clay (10lb)', price: 25, image: 'images/clay.jpg' },
        { name: 'Pottery Tools Set', price: 49, image: 'images/pottery-tools.jpg' },
        { name: 'Kiln', price: 899, image: 'images/kiln.jpg' },
        { name: 'Glaze Set', price: 35, image: 'images/glaze-set.jpg' },
        { name: 'Apron', price: 18, image: 'images/pottery-apron.jpg' },
        { name: 'Sponges', price: 10, image: 'images/sponges.jpg' }
    ],
    photography: [
        { name: 'Camera Bag', price: 79, image: 'images/camera-bag.jpg' },
        { name: 'Tripod', price: 129, image: 'images/tripod.jpg' },
        { name: 'Camera Lens', price: 299, image: 'images/camera-lens.jpg' },
        { name: 'Memory Cards', price: 45, image: 'images/memory-cards.jpg' },
        { name: 'Camera Strap', price: 25, image: 'images/camera-strap.jpg' },
        { name: 'Lens Cleaner', price: 12, image: 'images/lens-cleaner.jpg' }
    ],
    knitting: [
        { name: 'Knitting Needles Set', price: 29.99, image: 'images/knitting-needles.jpg' },
        { name: 'Yarn (5 skeins)', price: 35.99, image: 'images/yarn.jpg' },
        { name: 'Knitting Bag', price: 22.99, image: 'images/knitting-bag.jpg' },
        { name: 'Stitch Markers', price: 8.99, image: 'images/stitch-markers.jpg' },
        { name: 'Row Counter', price: 12.99, image: 'images/row-counter.jpg' }
    ],
    crochet: [
        { name: 'Crochet Hooks Set', price: 19.99, image: 'images/crochet-hooks.jpg' },
        { name: 'Crochet Thread', price: 15.99, image: 'images/crochet-thread.jpg' },
        { name: 'Crochet Case', price: 16.99, image: 'images/crochet-case.jpg' },
        { name: 'Stitch Holders', price: 10.99, image: 'images/stitch-holders.jpg' },
        { name: 'Yarn Bowl', price: 28.99, image: 'images/yarn-bowl.jpg' }
    ],
    woodworking: [
        { name: 'Wood Carving Set', price: 79.99, image: 'images/wood-carving-set.jpg' },
        { name: 'Safety Glasses', price: 15.99, image: 'images/safety-glasses.jpg' },
        { name: 'Work Gloves', price: 18.99, image: 'images/work-gloves.jpg' },
        { name: 'Sandpaper Set', price: 22.99, image: 'images/sandpaper-set.jpg' },
        { name: 'Wood Glue', price: 12.99, image: 'images/wood-glue.jpg' },
        { name: 'Measuring Tape', price: 8.99, image: 'images/measuring-tape.jpg' }
    ],
    gardening: [
        { name: 'Gardening Tools Set', price: 39.99, image: 'images/gardening-tools-set.jpg' },
        { name: 'Garden Gloves', price: 12.99, image: 'images/garden-gloves.jpg' },
        { name: 'Watering Can', price: 18.99, image: 'images/watering-can.jpg' },
        { name: 'Plant Pots (6-pack)', price: 25.99, image: 'images/plant-pots.jpg' },
        { name: 'Pruning Shears', price: 28.99, image: 'images/pruning-shears.jpg' }
    ],
    cooking: [
        { name: 'Chef Knife', price: 89.99, image: 'images/chef-knife.jpg' },
        { name: 'Cutting Board', price: 35.99, image: 'images/cutting-board.jpg' },
        { name: 'Mixing Bowls Set', price: 29.99, image: 'images/mixing-bowls-set.jpg' },
        { name: 'Measuring Cups', price: 18.99, image: 'images/measuring-cups.jpg' },
        { name: 'Cooking Utensils Set', price: 39.99, image: 'images/cooking-utensils.jpg' },
        { name: 'Apron', price: 22.99, image: 'images/cooking-apron.jpg' },
        { name: 'Recipe Book', price: 25.99, image: 'images/recipe-book.jpg' }
    ],
    writing: [
        { name: 'Fountain Pen', price: 45.99, image: 'images/fountain-pen.jpg' },
        { name: 'Ink Bottles Set', price: 28.99, image: 'images/ink-bottles.jpg' },
        { name: 'Notebook Set', price: 19.99, image: 'images/notebook-set.jpg' },
        { name: 'Pen Case', price: 15.99, image: 'images/pen-case.jpg' }
    ],
    dancing: [
        { name: 'Dance Shoes', price: 59.99, image: 'images/dance-shoes.jpg' },
        { name: 'Dance Bag', price: 29.99, image: 'images/dance-bag.jpg' },
        { name: 'Water Bottle', price: 12.99, image: 'images/dance-water-bottle.jpg' },
        { name: 'Dance Towel', price: 15.99, image: 'images/dance-towel.jpg' },
        { name: 'Resistance Bands', price: 18.99, image: 'images/resistance-bands.jpg' }
    ],
    theater: [
        { name: 'Makeup Kit', price: 45.99, image: 'images/makeup-kit.jpg' },
        { name: 'Costume Bag', price: 35.99, image: 'images/costume-bag.jpg' },
        { name: 'Voice Recorder', price: 89.99, image: 'images/voice-recorder.jpg' }
    ],
    singing: [
        { name: 'Microphone', price: 89, image: 'images/microphone.jpg' },
        { name: 'Microphone Stand', price: 45, image: 'images/microphone-stand.jpg' },
        { name: 'Vocal Exercises Book', price: 18, image: 'images/vocal-exercises.jpg' },
        { name: 'Throat Tea', price: 12, image: 'images/throat-tea.jpg' },
        { name: 'Voice Recorder', price: 79, image: 'images/voice-recorder.jpg' },
        { name: 'Sheet Music Stand', price: 35, image: 'images/sheet-music-stand.jpg' }
    ],
    basketball: [
        { name: 'Basketball', price: 34, image: 'images/basketball.jpg' },
        { name: 'Basketball Shoes', price: 119, image: 'images/basketball-shoes.jpg' },
        { name: 'Basketball Jersey', price: 45, image: 'images/basketball-jersey.jpg' },
        { name: 'Sports Bag', price: 39, image: 'images/sports-bag.jpg' },
        { name: 'Water Bottle', price: 15, image: 'images/sports-water-bottle.jpg' },
        { name: 'Headband', price: 8, image: 'images/headband.jpg' }
    ],
    football: [
        { name: 'Football', price: 29, image: 'images/football.jpg' },
        { name: 'Football Cleats', price: 89, image: 'images/football-cleats.jpg' },
        { name: 'Football Gloves', price: 35, image: 'images/football-gloves.jpg' },
        { name: 'Helmet', price: 79, image: 'images/football-helmet.jpg' },
        { name: 'Shoulder Pads', price: 99, image: 'images/shoulder-pads.jpg' },
        { name: 'Practice Cones', price: 25, image: 'images/practice-cones.jpg' }
    ],
    volleyball: [
        { name: 'Volleyball', price: 39, image: 'images/volleyball.jpg' },
        { name: 'Volleyball Shoes', price: 95, image: 'images/volleyball-shoes.jpg' },
        { name: 'Knee Pads', price: 25, image: 'images/knee-pads.jpg' },
        { name: 'Athletic Shorts', price: 28, image: 'images/athletic-shorts.jpg' },
        { name: 'Sports Bag', price: 35, image: 'images/volleyball-bag.jpg' },
        { name: 'Water Bottle', price: 12, image: 'images/volleyball-water.jpg' }
    ],
    golf: [
        { name: 'Golf Clubs Set', price: 599, image: 'images/golf-clubs.jpg' },
        { name: 'Golf Balls', price: 35, image: 'images/golf-balls.jpg' },
        { name: 'Golf Bag', price: 129, image: 'images/golf-bag.jpg' },
        { name: 'Golf Shoes', price: 89, image: 'images/golf-shoes.jpg' },
        { name: 'Golf Gloves', price: 18, image: 'images/golf-gloves.jpg' },
        { name: 'Golf Tees', price: 8, image: 'images/golf-tees.jpg' },
        { name: 'Golf Towel', price: 15, image: 'images/golf-towel.jpg' }
    ],
    swimming: [
        { name: 'Swimming Goggles', price: 19, image: 'images/swimming-goggles.jpg' },
        { name: 'Swim Cap', price: 12, image: 'images/swim-cap.jpg' },
        { name: 'Swimming Trunks', price: 35, image: 'images/swimming-trunks.jpg' },
        { name: 'Swimming Bag', price: 28, image: 'images/swimming-bag.jpg' },
        { name: 'Towel', price: 22, image: 'images/swim-towel.jpg' },
        { name: 'Water Bottle', price: 10, image: 'images/swim-water.jpg' },
        { name: 'Ear Plugs', price: 8, image: 'images/ear-plugs.jpg' }
    ],
    surfing: [
        { name: 'Surfboard', price: 449, image: 'images/surfboard.jpg' },
        { name: 'Wetsuit', price: 189, image: 'images/wetsuit.jpg' },
        { name: 'Surf Wax', price: 15, image: 'images/surf-wax.jpg' },
        { name: 'Leash', price: 35, image: 'images/surf-leash.jpg' },
        { name: 'Surf Bag', price: 59, image: 'images/surf-bag.jpg' },
        { name: 'Rash Guard', price: 45, image: 'images/rash-guard.jpg' }
    ],
    skateboarding: [
        { name: 'Skateboard', price: 79, image: 'images/skateboard.jpg' },
        { name: 'Skateboard Shoes', price: 69, image: 'images/skateboard-shoes.jpg' },
        { name: 'Helmet', price: 45, image: 'images/skateboard-helmet.jpg' },
        { name: 'Pads Set', price: 35, image: 'images/skateboard-pads.jpg' },
        { name: 'Skate Tool', price: 18, image: 'images/skate-tool.jpg' },
        { name: 'Skate Wax', price: 8, image: 'images/skate-wax.jpg' }
    ],
    rock_climbing: [
        { name: 'Climbing Harness', price: 89, image: 'images/climbing-harness.jpg' },
        { name: 'Climbing Shoes', price: 129, image: 'images/climbing-shoes.jpg' },
        { name: 'Chalk Bag', price: 25, image: 'images/chalk-bag.jpg' },
        { name: 'Climbing Rope', price: 189, image: 'images/climbing-rope.jpg' },
        { name: 'Belay Device', price: 79, image: 'images/belay-device.jpg' },
        { name: 'Carabiners Set', price: 45, image: 'images/carabiners.jpg' },
        { name: 'Climbing Chalk', price: 12, image: 'images/climbing-chalk.jpg' }
    ],
    equestrian: [
        { name: 'Riding Helmet', price: 89, image: 'images/riding-helmet.jpg' },
        { name: 'Riding Boots', price: 129, image: 'images/riding-boots.jpg' },
        { name: 'Riding Gloves', price: 28, image: 'images/riding-gloves.jpg' },
        { name: 'Crop', price: 18, image: 'images/riding-crop.jpg' },
        { name: 'Saddle Pad', price: 45, image: 'images/saddle-pad.jpg' },
        { name: 'Horse Grooming Kit', price: 35, image: 'images/grooming-kit.jpg' }
    ],
    martial_arts: [
        { name: 'Martial Arts Uniform', price: 49, image: 'images/martial-arts-uniform.jpg' },
        { name: 'Martial Arts Belt', price: 18, image: 'images/martial-arts-belt.jpg' },
        { name: 'Training Gloves', price: 35, image: 'images/training-gloves.jpg' },
        { name: 'Mouth Guard', price: 8, image: 'images/mouth-guard.jpg' },
        { name: 'Training Bag', price: 89, image: 'images/training-bag.jpg' },
        { name: 'Focus Mitts', price: 45, image: 'images/focus-mitts.jpg' }
    ],
    fishing: [
        { name: 'Fishing Rod', price: 89, image: 'images/fishing-rod.jpg' },
        { name: 'Fishing Reel', price: 65, image: 'images/fishing-reel.jpg' },
        { name: 'Tackle Box', price: 45, image: 'images/tackle-box.jpg' },
        { name: 'Fishing Lures Set', price: 25, image: 'images/fishing-lures.jpg' },
        { name: 'Fishing Line', price: 15, image: 'images/fishing-line.jpg' },
        { name: 'Fishing Net', price: 22, image: 'images/fishing-net.jpg' },
        { name: 'Fishing Chair', price: 59, image: 'images/fishing-chair.jpg' }
    ]
};

// Add equipment to cart
function addToCart(equipmentId, name, price, image) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.id === equipmentId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ 
            id: equipmentId, 
            name: name, 
            price: price, 
            image: image, 
            quantity: 1,
            description: 'Equipment from course'
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Show feedback
    const button = event.target;
    const originalText = button.innerHTML;
    button.innerHTML = 'Added!';
    button.style.background = 'var(--success-color)';
    button.disabled = true;
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.style.background = '';
        button.disabled = false;
    }, 2000);
    
    // Update cart count if on store page
    if (document.getElementById('cartCount')) {
        updateCartCount();
    }
}

// Update cart count
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        cartCount.textContent = totalItems;
    }
}

// Check authentication
function checkAuth() {
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }
}

// Get parameters from URL
function getURLParams() {
    const urlParams = new URLSearchParams(window.location.search);
    return {
        category: urlParams.get('category'),
        course: urlParams.get('course')
    };
}

// Load course details
function loadCourseDetails() {
    const { category, course } = getURLParams();
    const courses = coursesData[category] || [];
    const courseData = courses.find(c => c.id === course);
    
    if (!courseData) {
        alert('Course not found');
        window.location.href = 'courses.html';
        return;
    }
    
    // Update course information
    document.getElementById('courseTitle').textContent = courseData.name;
    document.getElementById('courseDescription').textContent = courseData.description;
    document.getElementById('courseImage').src = courseData.image;
    document.getElementById('courseImage').alt = courseData.name;
    document.getElementById('coursePrice').textContent = `$${courseData.price}`;
    document.getElementById('hourlyPrice').textContent = `$${courseData.hourlyPrice}`;
    document.getElementById('monthlyPrice').textContent = `$${courseData.monthlyPrice}`;
    
    // Load equipment
    loadEquipment(course);
}

// Load equipment for course
function loadEquipment(courseId) {
    const equipment = equipmentData[courseId] || [];
    const equipmentGrid = document.getElementById('equipmentGrid');
    
    if (equipment.length === 0) {
        equipmentGrid.innerHTML = '<p style="color: var(--text-secondary);">No specific equipment required for this course.</p>';
        return;
    }
    
    equipmentGrid.innerHTML = '';
    
    equipment.forEach((item, index) => {
        const equipmentItem = document.createElement('div');
        equipmentItem.className = 'equipment-item';
        
        // Create a unique ID for each equipment item
        const equipmentId = `${courseId}-equipment-${index}`;
        
        equipmentItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <h4>${item.name}</h4>
            <div class="price">
                <span class="original-price">$${item.price.toFixed(2)}</span>
                <span class="discount-price">${(item.price * 0.7).toFixed(2)}</span>
                <span class="discount-amount">Save ${(item.price * 0.3).toFixed(2)}</span>
            </div>
            <button class="add-to-cart" onclick="addToCart('${equipmentId}', '${item.name}', ${(item.price * 0.7).toFixed(2)}, '${item.image}')">
                <span>🛒</span>
                <span>Add to Cart</span>
            </button>
        `;
        
        equipmentGrid.appendChild(equipmentItem);
    });
}

// Select pricing plan
function selectPlan(planType) {
    // Store selected plan
    const { category, course } = getURLParams();
    const selectedPlan = {
        category: category,
        course: course,
        planType: planType,
        coachGender: document.querySelector('input[name="coachGender"]:checked').value
    };
    
    localStorage.setItem('selectedPlan', JSON.stringify(selectedPlan));
    
    // Highlight selected card
    document.querySelectorAll('.pricing-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    if (planType === 'hourly') {
        document.querySelectorAll('.pricing-card')[0].classList.add('selected');
    } else {
        document.querySelectorAll('.pricing-card')[1].classList.add('selected');
    }
    
    // Automatically show enrollment form
    showEnrollmentForm();
}

// Enroll in course
function enrollInCourse() {
    const selectedPlan = JSON.parse(localStorage.getItem('selectedPlan'));
    
    if (!selectedPlan) {
        alert('Please select a pricing plan first.');
        return;
    }
    
    // Add course to user's enrolled courses
    if (!currentUser.enrolledCourses) {
        currentUser.enrolledCourses = [];
    }
    
    const { category, course, planType, coachGender } = selectedPlan;
    const courses = coursesData[category] || [];
    const courseData = courses.find(c => c.id === course);
    
    const enrollment = {
        courseId: course,
        courseName: courseData.name,
        category: category,
        planType: planType,
        coachGender: coachGender,
        enrollmentDate: new Date().toISOString(),
        status: 'active'
    };
    
    // Check if already enrolled
    if (currentUser.enrolledCourses.find(c => c.courseId === course)) {
        alert('You are already enrolled in this course.');
        return;
    }
    
    currentUser.enrolledCourses.push(enrollment);
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    // Update users array
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex] = currentUser;
        localStorage.setItem('users', JSON.stringify(users));
    }
    
    alert(`Successfully enrolled in ${courseData.name}! You will be redirected to your profile.`);
    window.location.href = 'profile.html';
}

// Go back to courses
function goBack() {
    const { category } = getURLParams();
    window.location.href = `courses.html?category=${category}`;
}

// Show profile
function showProfile() {
    window.location.href = 'profile.html';
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('selectedPlan');
    window.location.href = 'index.html';
}

// Show enrollment form modal
function showEnrollmentForm() {
    const selectedPlan = JSON.parse(localStorage.getItem('selectedPlan'));
    
    if (!selectedPlan) {
        alert('Please select a pricing plan first.');
        return;
    }
    
    // Update enrollment summary
    updateEnrollmentSummary();
    
    // Pre-fill user information
    if (currentUser) {
        document.getElementById('fullName').value = currentUser.name || '';
        document.getElementById('email').value = currentUser.email || '';
    }
    
    // Show modal
    document.getElementById('enrollmentModal').style.display = 'block';
}

// Close enrollment form modal
function closeEnrollmentForm() {
    document.getElementById('enrollmentModal').style.display = 'none';
}

// Update enrollment summary
function updateEnrollmentSummary() {
    const { category, course, planType, coachGender } = JSON.parse(localStorage.getItem('selectedPlan'));
    const courses = coursesData[category] || [];
    const courseData = courses.find(c => c.id === course);
    
    const summaryContent = document.getElementById('summaryContent');
    const planPrice = planType === 'hourly' ? courseData.hourlyPrice : courseData.monthlyPrice;
    const planText = planType === 'hourly' ? 'Per Hour' : 'Per Month';
    
    summaryContent.innerHTML = `
        <p><strong>Course:</strong> ${courseData.name}</p>
        <p><strong>Category:</strong> ${category}</p>
        <p><strong>Plan:</strong> ${planText} - $${planPrice}</p>
        <p><strong>Coach:</strong> ${coachGender} coach</p>
        <p><strong>Experience Level:</strong> <span id="summaryExperience">Not selected</span></p>
        <p><strong>Preferred Schedule:</strong> <span id="summarySchedule">Not selected</span></p>
    `;
    
    // Update summary when user changes experience or schedule
    document.getElementById('experience').addEventListener('change', function() {
        const experienceText = this.options[this.selectedIndex].text;
        document.getElementById('summaryExperience').textContent = experienceText;
    });
    
    document.getElementById('availability').addEventListener('change', function() {
        const scheduleText = this.options[this.selectedIndex].text;
        document.getElementById('summarySchedule').textContent = scheduleText;
    });
}

// Handle enrollment form submission
document.getElementById('enrollmentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        age: document.getElementById('age').value,
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        country: document.getElementById('country').value,
        experience: document.getElementById('experience').value,
        goals: document.getElementById('goals').value,
        availability: document.getElementById('availability').value,
        emergencyContact: document.getElementById('emergencyContact').value,
        emergencyPhone: document.getElementById('emergencyPhone').value,
        emergencyRelation: document.getElementById('emergencyRelation').value,
        medical: document.getElementById('medical').value,
        terms: document.getElementById('terms').checked,
        newsletter: document.getElementById('newsletter').checked,
        // Payment information
        cardNumber: document.getElementById('cardNumber').value,
        expiryDate: document.getElementById('expiryDate').value,
        cvv: document.getElementById('cvv').value,
        cardName: document.getElementById('cardName').value,
        paymentMethod: document.querySelector('input[name="paymentMethod"]:checked').value
    };
    
    // Validate required fields
    if (!formData.fullName || !formData.email || !formData.phone || !formData.age) {
        alert('Please fill in all required personal information fields.');
        return;
    }
    
    if (!formData.terms) {
        alert('Please agree to the terms and conditions.');
        return;
    }
    
    // Validate payment information
    if (formData.paymentMethod === 'card') {
        if (!formData.cardNumber || !formData.expiryDate || !formData.cvv || !formData.cardName) {
            alert('Please fill in all payment information fields.');
            return;
        }
        
        // Basic card number validation (should be 16 digits)
        const cardNumberClean = formData.cardNumber.replace(/\s/g, '');
        if (cardNumberClean.length !== 16 || !/^\d+$/.test(cardNumberClean)) {
            alert('Please enter a valid 16-digit card number.');
            return;
        }
        
        // Basic expiry date validation (MM/YY format)
        if (!/^\d{2}\/\d{2}$/.test(formData.expiryDate)) {
            alert('Please enter a valid expiry date in MM/YY format.');
            return;
        }
        
        // Basic CVV validation
        if (!/^\d{3,4}$/.test(formData.cvv)) {
            alert('Please enter a valid CVV (3 or 4 digits).');
            return;
        }
    }
    
    // Get selected plan
    const selectedPlan = JSON.parse(localStorage.getItem('selectedPlan'));
    const { category, course, planType, coachGender } = selectedPlan;
    const courses = coursesData[category] || [];
    const courseData = courses.find(c => c.id === course);
    
    // Process payment (simulation)
    const paymentSuccessful = processPayment(formData, selectedPlan, courseData);
    
    if (!paymentSuccessful) {
        alert('Payment failed. Please check your payment information and try again.');
        return;
    }
    
    // Create enrollment record
    const enrollment = {
        courseId: course,
        courseName: courseData.name,
        category: category,
        planType: planType,
        coachGender: coachGender,
        enrollmentDate: new Date().toISOString(),
        status: 'active',
        studentInfo: formData,
        paymentInfo: {
            method: formData.paymentMethod,
            amount: planType === 'hourly' ? courseData.hourlyPrice : courseData.monthlyPrice,
            paidDate: new Date().toISOString()
        }
    };
    
    // Add course to user's enrolled courses
    if (!currentUser.enrolledCourses) {
        currentUser.enrolledCourses = [];
    }
    
    // Check if already enrolled
    if (currentUser.enrolledCourses.find(c => c.courseId === course)) {
        alert('You are already enrolled in this course.');
        return;
    }
    
    currentUser.enrolledCourses.push(enrollment);
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    // Update users array
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex] = currentUser;
        localStorage.setItem('users', JSON.stringify(users));
    }
    
    // Close modal and show success message
    closeEnrollmentForm();
    alert(`Successfully enrolled in ${courseData.name}! Payment of $${enrollment.paymentInfo.amount} has been processed. You will be redirected to your profile.`);
    window.location.href = 'profile.html';
});

// Process payment (simulation function)
function processPayment(paymentData, planData, courseData) {
    // In a real application, this would integrate with a payment gateway
    // For now, we'll simulate successful payment
    
    const amount = planData.planType === 'hourly' ? courseData.hourlyPrice : courseData.monthlyPrice;
    
    // Simulate payment processing delay
    console.log('Processing payment...');
    console.log('Amount: $' + amount);
    console.log('Payment Method: ' + paymentData.paymentMethod);
    console.log('Card: ****-****-****-' + paymentData.cardNumber.slice(-4));
    
    // Simulate successful payment (90% success rate for demo)
    return Math.random() > 0.1;
}

// Format card number input
document.addEventListener('DOMContentLoaded', function() {
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
        });
    }
    
    // Format expiry date input
    const expiryDateInput = document.getElementById('expiryDate');
    if (expiryDateInput) {
        expiryDateInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            e.target.value = value;
        });
    }
    
    // Only allow numbers for CVV
    const cvvInput = document.getElementById('cvv');
    if (cvvInput) {
        cvvInput.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/\D/g, '');
        });
    }
});

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('enrollmentModal');
    if (event.target === modal) {
        closeEnrollmentForm();
    }
}

// Update language button
function updateLanguageButton() {
    const langButton = document.getElementById('currentLang');
    if (langButton) {
        langButton.textContent = currentLanguage.toUpperCase();
    }
}

// Toggle language
function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'fr' : 'en';
    localStorage.setItem('language', currentLanguage);
    updateLanguageButton();
    updatePageText();
}

// Update page text based on language
function updatePageText() {
    const elements = {
        selectCoach: document.querySelector('.coach-selection h3'),
        maleCoach: document.querySelector('label[for="maleCoach"] span'),
        femaleCoach: document.querySelector('label[for="femaleCoach"] span'),
        choosePlan: document.querySelector('.pricing-options h3'),
        perHour: document.querySelector('.pricing-card h4'),
        perMonth: document.querySelectorAll('.pricing-card h4')[1],
        flexibleHourly: document.querySelector('.pricing-card p'),
        unlimitedMonthly: document.querySelectorAll('.pricing-card p')[1],
        equipment: document.querySelector('.equipment-section h3'),
        courseEnrollment: document.querySelector('.modal-header h2'),
        fullName: document.querySelector('label[for="fullName"]'),
        email: document.querySelector('label[for="email"]'),
        phoneNumber: document.querySelector('label[for="phone"]'),
        age: document.querySelector('label[for="age"]'),
        address: document.querySelector('label[for="address"]'),
        city: document.querySelector('label[for="city"]'),
        country: document.querySelector('label[for="country"]'),
        experience: document.querySelector('label[for="experience"]'),
        goals: document.querySelector('label[for="goals"]'),
        availability: document.querySelector('label[for="availability"]'),
        emergencyContact: document.querySelector('label[for="emergencyContact"]'),
        emergencyPhone: document.querySelector('label[for="emergencyPhone"]'),
        relationship: document.querySelector('label[for="emergencyRelation"]'),
        medical: document.querySelector('label[for="medical"]'),
        terms: document.querySelector('label[for="terms"] span'),
        newsletter: document.querySelector('label[for="newsletter"] span'),
        enrollmentSummary: document.querySelector('.enrollment-summary h4'),
        payment: document.querySelector('.payment-section h4')
    };

    if (translations[currentLanguage]) {
        Object.keys(elements).forEach(key => {
            if (elements[key] && translations[currentLanguage][key]) {
                if (key === 'perHour' || key === 'flexibleHourly' || key === 'unlimitedMonthly') {
                    elements[key].textContent = translations[currentLanguage][key];
                } else if (elements[key]) {
                    elements[key].textContent = translations[currentLanguage][key];
                }
            }
        });
    }
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    initDarkMode();
    loadCourseDetails();
    updateLanguageButton();
});
