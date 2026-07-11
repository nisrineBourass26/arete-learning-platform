// Store functionality
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let currentLanguage = localStorage.getItem('language') || 'en';
let darkMode = localStorage.getItem('darkMode') === 'true';
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentProduct = null;
let selectedSize = null;
let selectedColor = null;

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
        storeTitle: 'Equipment Store',
        storeSubtitle: 'Find everything you need for your hobbies',
        category: 'Category',
        priceRange: 'Price Range',
        search: 'Search',
        allCategories: 'All Categories',
        allPrices: 'All Prices',
        addToCart: 'Add to Cart',
        added: 'Added',
        shoppingCart: 'Shopping Cart',
        total: 'Total',
        clearCart: 'Clear Cart',
        checkout: 'Checkout',
        quantity: 'Quantity',
        productDetails: 'Product Details',
        size: 'Size',
        color: 'Color',
        selectSize: 'Select Size',
        selectColor: 'Select Color'
    },
    fr: {
        storeTitle: 'Magasin d\'équipement',
        storeSubtitle: 'Trouvez tout ce dont vous avez besoin pour vos hobbies',
        category: 'Catégorie',
        priceRange: 'Gamme de prix',
        search: 'Rechercher',
        allCategories: 'Toutes les catégories',
        allPrices: 'Tous les prix',
        addToCart: 'Ajouter au panier',
        added: 'Ajouté',
        shoppingCart: 'Panier d\'achat',
        total: 'Total',
        clearCart: 'Vider le panier',
        checkout: 'Commander',
        quantity: 'Quantité',
        productDetails: 'Détails du produit',
        size: 'Taille',
        color: 'Couleur',
        selectSize: 'Sélectionner la taille',
        selectColor: 'Sélectionner la couleur'
    }
};

// Product options database
const productOptions = {
    // Clothing items have sizes
    'tennis-shoes': { sizes: ['7', '8', '9', '10', '11', '12'], colors: ['Black', 'White', 'Blue', 'Red'] },
    'basketball-shoes': { sizes: ['7', '8', '9', '10', '11', '12'], colors: ['Black', 'White', 'Red', 'Blue'] },
    'football-cleats': { sizes: ['7', '8', '9', '10', '11', '12'], colors: ['Black', 'White', 'Red'] },
    'volleyball-shoes': { sizes: ['5', '6', '7', '8', '9', '10'], colors: ['Black', 'White', 'Blue', 'Pink'] },
    'golf-shoes': { sizes: ['7', '8', '9', '10', '11', '12'], colors: ['Black', 'White', 'Brown'] },
    'swimming-trunks': { sizes: ['S', 'M', 'L', 'XL'], colors: ['Black', 'Blue', 'Red', 'Green'] },
    'wetsuit': { sizes: ['S', 'M', 'L', 'XL'], colors: ['Black', 'Blue'] },
    'skateboard-shoes': { sizes: ['6', '7', '8', '9', '10', '11'], colors: ['Black', 'White', 'Red', 'Brown'] },
    'climbing-shoes': { sizes: ['5', '6', '7', '8', '9', '10'], colors: ['Black', 'Red', 'Blue'] },
    'riding-boots': { sizes: ['6', '7', '8', '9', '10', '11'], colors: ['Black', 'Brown'] },
    'martial-arts-uniform': { sizes: ['S', 'M', 'L', 'XL'], colors: ['White', 'Black', 'Blue'] },
    'dance-shoes': { sizes: ['5', '6', '7', '8', '9', '10'], colors: ['Black', 'White', 'Pink', 'Red'] },
    
    // Some accessories have colors
    'tennis-racket': { colors: ['Black', 'Blue', 'Red', 'White'] },
    'tennis-bag': { colors: ['Black', 'Blue', 'Red', 'White'] },
    'basketball-jersey': { colors: ['Black', 'White', 'Red', 'Blue'] },
    'sports-bag': { colors: ['Black', 'Blue', 'Red', 'Green'] },
    'golf-bag': { colors: ['Black', 'Blue', 'Red', 'White'] },
    'surfboard': { colors: ['Blue', 'Red', 'Yellow', 'Green'] },
    'skateboard': { colors: ['Black', 'Blue', 'Red', 'Green'] },
    'fountain-pen': { colors: ['Black', 'Blue', 'Red', 'Silver'] },
    'notebook-set': { colors: ['Black', 'Blue', 'Red', 'Green'] },
    
    // Equipment with color options
    'acoustic-guitar': { colors: ['Natural', 'Black', 'Sunburst', 'Blue'] },
    'guitar-case': { colors: ['Black', 'Brown', 'Blue'] },
    'digital-piano': { colors: ['Black', 'White', 'Brown'] },
    'piano-bench': { colors: ['Black', 'Brown', 'White'] },
    'drum-throne': { colors: ['Black', 'Silver', 'Red'] },
    'violin-case': { colors: ['Black', 'Brown', 'Red'] },
    'music-stand': { colors: ['Black', 'Silver', 'Gold'] },
    'microphone': { colors: ['Black', 'Silver', 'Gold', 'Red'] },
    'easel': { colors: ['Wood', 'Black', 'Aluminum'] },
    'pottery-wheel': { colors: ['White', 'Blue', 'Red'] },
    'camera-bag': { colors: ['Black', 'Brown', 'Blue'] },
    'tripod': { colors: ['Black', 'Silver', 'Carbon'] }
};

// Equipment database
const equipmentData = {
    sports: [
        { id: 'tennis-racket', name: 'Tennis Racket', price: 79.99, image: 'images/tennis-racket.jpg', description: 'Professional tennis racket for all skill levels' },
        { id: 'tennis-balls', name: 'Tennis Balls (3-pack)', price: 2.99, image: 'images/tennis-balls.jpg', description: 'Pack of 3 high-quality tennis balls' },
        { id: 'tennis-shoes', name: 'Tennis Shoes', price: 119.99, image: 'images/tennis-shoes.jpg', description: 'Comfortable and durable tennis shoes' },
        { id: 'tennis-bag', name: 'Tennis Bag', price: 35.99, image: 'images/tennis-bag.jpg', description: 'Spacious tennis bag with multiple compartments' },
        { id: 'sweatbands', name: 'Sweatbands', price: 8.99, image: 'images/sweatbands.jpg', description: 'Absorbent sweatbands for tennis' },
        { id: 'water-bottle', name: 'Water Bottle', price: 5.99, image: 'images/water-bottle.jpg', description: 'Insulated water bottle for athletes' },
        { id: 'basketball', name: 'Basketball', price: 24.99, image: 'images/basketball.jpg', description: 'Official size basketball' },
        { id: 'basketball-shoes', name: 'Basketball Shoes', price: 109.99, image: 'images/basketball-shoes.jpg', description: 'High-performance basketball shoes' },
        { id: 'basketball-jersey', name: 'Basketball Jersey', price: 35.99, image: 'images/basketball-jersey.jpg', description: 'Professional basketball jersey' },
        { id: 'sports-bag', name: 'Sports Bag', price: 29.99, image: 'images/sports-bag.jpg', description: 'Large sports bag for all equipment' },
        { id: 'wetsuit', name: 'Wetsuit', price: 79.99, image: 'images/wetsuit.jpg', description: 'Professional wetsuit' },
        { id: 'surfboard', name: 'Surfboard', price: 189.99, image: 'images/surfboard.jpg', description: 'Professional surfboard' },
        { id: 'skateboard', name: 'Skateboard', price: 69.99, image: 'images/skateboard.jpg', description: 'Professional skateboard' },
        { id: 'skateboard-shoes', name: 'Skateboard Shoes', price: 59.99, image: 'images/skateboard-shoes.jpg', description: 'Professional skateboard shoes' },
        { id: 'climbing-harness', name: 'Climbing Harness', price: 35.99, image: 'images/climbing-harness.jpg', description: 'Professional climbing harness' },
        { id: 'climbing-shoes', name: 'Climbing Shoes', price: 79.99, image: 'images/climbing-shoes.jpg', description: 'Professional climbing shoes' },
        { id: 'riding-boots', name: 'Riding Boots', price: 109.99, image: 'images/riding-boots.jpg', description: 'Professional riding boots' },
        { id: 'martial-arts-uniform', name: 'Martial Arts Uniform', price: 25.99, image: 'images/martial-arts-uniform.jpg', description: 'Professional martial arts uniform' },
        { id: 'dance-shoes', name: 'Dance Shoes', price: 69.99, image: 'images/dance-shoes.jpg', description: 'Professional dance shoes' },
        { id: 'resistance-bands', name: 'Resistance Bands', price: 2.99, image: 'images/resistance-bands.jpg', description: 'Exercise resistance bands' },
        { id: 'chalk-bag', name: 'Chalk Bag', price: 15.99, image: 'images/chalk-bag.jpg', description: 'Climbing chalk bag' },
        { id: 'climbing-rope', name: 'Climbing Rope', price: 179.99, image: 'images/climbing-rope.jpg', description: 'Dynamic climbing rope' },
        { id: 'belay-device', name: 'Belay Device', price: 69.99, image: 'images/belay-device.jpg', description: 'Professional belay device' },
        { id: 'carabiners', name: 'Carabiners Set', price: 35.99, image: 'images/carabiners.jpg', description: 'Set of climbing carabiners' },
        { id: 'climbing-chalk', name: 'Climbing Chalk', price: 2.99, image: 'images/climbing-chalk.jpg', description: 'Climbing chalk refill' },
        { id: 'riding-helmet', name: 'Riding Helmet', price: 79.99, image: 'images/riding-helmet.jpg', description: 'Safety riding helmet' },
        { id: 'riding-boots', name: 'Riding Boots', price: 119.99, image: 'images/riding-boots.jpg', description: 'Professional riding boots' },
        { id: 'riding-gloves', name: 'Riding Gloves', price: 18.99, image: 'images/riding-gloves.jpg', description: 'Riding gloves' },
        { id: 'riding-crop', name: 'Crop', price: 8.99, image: 'images/riding-crop.jpg', description: 'Riding crop' },
        { id: 'saddle-pad', name: 'Saddle Pad', price: 35.99, image: 'images/saddle-pad.jpg', description: 'Comfortable saddle pad' },
        { id: 'grooming-kit', name: 'Horse Grooming Kit', price: 35.99, image: 'images/grooming-kit.jpg', description: 'Complete horse grooming kit' },
        { id: 'martial-arts-uniform', name: 'Martial Arts Uniform', price: 49.99, image: 'images/martial-arts-uniform.jpg', description: 'High-quality martial arts uniform' },
        { id: 'martial-arts-belt', name: 'Martial Arts Belt', price: 18.99, image: 'images/martial-arts-belt.jpg', description: 'Martial arts rank belt' },
        { id: 'training-gloves', name: 'Training Gloves', price: 35.99, image: 'images/training-gloves.jpg', description: 'Martial arts training gloves' },
        { id: 'mouth-guard', name: 'Mouth Guard', price: 8.99, image: 'images/mouth-guard.jpg', description: 'Protective mouth guard' },
        { id: 'training-bag', name: 'Training Bag', price: 89.99, image: 'images/training-bag.jpg', description: 'Martial arts training bag' },
        { id: 'focus-mitts', name: 'Focus Mitts', price: 45.99, image: 'images/focus-mitts.jpg', description: 'Training focus mitts' },
        { id: 'fishing-rod', name: 'Fishing Rod', price: 79.99, image: 'images/fishing-rod.jpg', description: 'Professional fishing rod' },
        { id: 'fishing-reel', name: 'Fishing Reel', price: 55.99, image: 'images/fishing-reel.jpg', description: 'High-quality fishing reel' },
        { id: 'tackle-box', name: 'Tackle Box', price: 35.99, image: 'images/tackle-box.jpg', description: 'Organized tackle box' },
        { id: 'fishing-lures', name: 'Fishing Lures Set', price: 15.99, image: 'images/fishing-lures.jpg', description: 'Assorted fishing lures' },
        { id: 'fishing-line', name: 'Fishing Line', price: 5.99, image: 'images/fishing-line.jpg', description: 'Professional fishing line' },
        { id: 'fishing-net', name: 'Fishing Net', price: 12.99, image: 'images/fishing-net.jpg', description: 'Fishing landing net' },
        { id: 'fishing-chair', name: 'Fishing Chair', price: 49.99, image: 'images/fishing-chair.jpg', description: 'Comfortable fishing chair' },
        { id: 'football', name: 'Football', price: 29.99, image: 'images/football.jpg', description: 'Professional football' },
        { id: 'football-cleats', name: 'Football Cleats', price: 89.99, image: 'images/football-cleats.jpg', description: 'Professional football cleats' },
        { id: 'football-gloves', name: 'Football Gloves', price: 35.99, image: 'images/football-gloves.jpg', description: 'Professional football gloves' },
        { id: 'helmet', name: 'Helmet', price: 79.99, image: 'images/football-helmet.jpg', description: 'Protective helmet' },
        { id: 'shoulder-pads', name: 'Shoulder Pads', price: 99.99, image: 'images/shoulder-pads.jpg', description: 'Protective shoulder pads' },
        { id: 'practice-cones', name: 'Practice Cones', price: 25.99, image: 'images/practice-cones.jpg', description: 'Training practice cones' },
        { id: 'football', name: 'Football', price: 29.99, image: 'images/football.jpg', description: 'Professional football' },
        { id: 'football-cleats', name: 'Football Cleats', price: 89.99, image: 'images/football-cleats.jpg', description: 'Professional football cleats' },
        { id: 'football-gloves', name: 'Football Gloves', price: 35.99, image: 'images/football-gloves.jpg', description: 'Professional football gloves' },
        { id: 'helmet', name: 'Helmet', price: 79.99, image: 'images/football-helmet.jpg', description: 'Protective helmet' },
        { id: 'shoulder-pads', name: 'Shoulder Pads', price: 99.99, image: 'images/shoulder-pads.jpg', description: 'Protective shoulder pads' },
        { id: 'practice-cones', name: 'Practice Cones', price: 25.99, image: 'images/practice-cones.jpg', description: 'Training practice cones' }
    ],
    music: [
        { id: 'acoustic-guitar', name: 'Acoustic Guitar', price: 289.99, image: 'images/acoustic-guitar.jpg', description: 'Professional acoustic guitar' },
        { id: 'guitar-case', name: 'Guitar Case', price: 39.99, image: 'images/guitar-case.jpg', description: 'Protective guitar case' },
        { id: 'guitar-strap', name: 'Guitar Strap', price: 5.99, image: 'images/guitar-strap.jpg', description: 'Comfortable guitar strap' },
        { id: 'digital-piano', name: 'Digital Piano', price: 389.99, image: 'images/digital-piano.jpg', description: 'Professional digital piano' },
        { id: 'piano-bench', name: 'Piano Bench', price: 49.99, image: 'images/piano-bench.jpg', description: 'Comfortable piano bench' },
        { id: 'piano-cover', name: 'Piano Cover', price: 25.99, image: 'images/piano-cover.jpg', description: 'Protective piano cover' },
        { id: 'drum-set', name: 'Drum Set', price: 489.99, image: 'images/drum-set.jpg', description: 'Complete drum set' },
        { id: 'drum-sticks', name: 'Drum Sticks', price: 8.99, image: 'images/drum-sticks.jpg', description: 'Professional drum sticks' },
        { id: 'drum-throne', name: 'Drum Throne', price: 35.99, image: 'images/drum-throne.jpg', description: 'Comfortable drum throne' },
        { id: 'microphone', name: 'Microphone', price: 69.99, image: 'images/microphone.jpg', description: 'Professional microphone' },
        { id: 'microphone-stand', name: 'Microphone Stand', price: 19.99, image: 'images/microphone-stand.jpg', description: 'Adjustable microphone stand' },
        { id: 'music-stand', name: 'Music Stand', price: 9.99, image: 'images/music-stand.jpg', description: 'Portable music stand' },
        { id: 'violin', name: 'Violin', price: 189.99, image: 'images/violin.jpg', description: 'Professional violin' },
        { id: 'violin-case', name: 'Violin Case', price: 29.99, image: 'images/violin-case.jpg', description: 'Protective violin case' },
        { id: 'violin-bow', name: 'Violin Bow', price: 19.99, image: 'images/violin-bow.jpg', description: 'Professional violin bow' },
        { id: 'flute', name: 'Flute', price: 139.99, image: 'images/flute.jpg', description: 'Professional flute' },
        { id: 'saxophone', name: 'Saxophone', price: 289.99, image: 'images/saxophone.jpg', description: 'Professional saxophone' },
        { id: 'trumpet', name: 'Trumpet', price: 179.99, image: 'images/trumpet.jpg', description: 'Professional trumpet' },
        { id: 'throat-tea', name: 'Throat Tea', price: 2.99, image: 'images/throat-tea.jpg', description: 'Soothing throat tea' },
        { id: 'voice-recorder', name: 'Voice Recorder', price: 69.99, image: 'images/voice-recorder.jpg', description: 'Digital voice recorder' },
        { id: 'sheet-music-stand', name: 'Sheet Music Stand', price: 25.99, image: 'images/sheet-music-stand.jpg', description: 'Sheet music stand' }
    ],
    art: [
        { id: 'paint-brushes', name: 'Paint Brushes Set', price: 14.99, image: 'images/paint-brushes.jpg', description: 'Complete paint brushes set' },
        { id: 'canvas', name: 'Canvas (3-pack)', price: 5.99, image: 'images/canvas.jpg', description: 'Pack of 3 canvases' },
        { id: 'acrylic-paints', name: 'Acrylic Paints Set', price: 25.99, image: 'images/acrylic-paints.jpg', description: 'Professional acrylic paints' },
        { id: 'easel', name: 'Easel', price: 59.99, image: 'images/easel.jpg', description: 'Professional artist easel' },
        { id: 'drawing-pencils', name: 'Drawing Pencils Set', price: 2.99, image: 'images/drawing-pencils.jpg', description: 'Complete drawing pencils set' },
        { id: 'sketchbook', name: 'Sketchbook', price: 9.99, image: 'images/sketchbook.jpg', description: 'Professional sketchbook' },
        { id: 'palette', name: 'Artist Palette', price: 8.99, image: 'images/palette.jpg', description: 'Professional artist palette' },
        { id: 'charcoal-set', name: 'Charcoal Drawing Set', price: 5.99, image: 'images/charcoal-set.jpg', description: 'Complete charcoal drawing set' }
    ],
    handcrafts: [
        { id: 'knitting-needles', name: 'Knitting Needles Set', price: 9.99, image: 'images/knitting-needles.jpg', description: 'Complete knitting needles set' },
        { id: 'yarn', name: 'Yarn (5 skeins)', price: 15.99, image: 'images/yarn.jpg', description: 'High-quality yarn pack' },
        { id: 'knitting-bag', name: 'Knitting Bag', price: 8.99, image: 'images/knitting-bag.jpg', description: 'Spacious knitting bag' },
        { id: 'stitch-markers', name: 'Stitch Markers', price: 6.99, image: 'images/stitch-markers.jpg', description: 'Colorful stitch markers' },
        { id: 'row-counter', name: 'Row Counter', price: 8.99, image: 'images/row-counter.jpg', description: 'Digital row counter' },
        { id: 'crochet-hooks', name: 'Crochet Hooks Set', price: 4.99, image: 'images/crochet-hooks.jpg', description: 'Professional crochet hooks' },
        { id: 'crochet-thread', name: 'Crochet Thread', price: 2.99, image: 'images/crochet-thread.jpg', description: 'High-quality crochet thread' },
        { id: 'crochet-case', name: 'Crochet Case', price: 2.99, image: 'images/crochet-case.jpg', description: 'Crochet hooks case' },
        { id: 'stitch-holders', name: 'Stitch Holders', price: 7.99, image: 'images/stitch-holders.jpg', description: 'Crochet stitch holders' },
        { id: 'yarn-bowl', name: 'Yarn Bowl', price: 9.99, image: 'images/yarn-bowl.jpg', description: 'Beautiful yarn bowl' },
        { id: 'wood-carving-set', name: 'Wood Carving Set', price: 39.99, image: 'images/wood-carving-set.jpg', description: 'Professional wood carving tools' },
        { id: 'safety-glasses', name: 'Safety Glasses', price: 9.99, image: 'images/safety-glasses.jpg', description: 'Protective safety glasses' },
        { id: 'work-gloves', name: 'Work Gloves', price: 2.99, image: 'images/work-gloves.jpg', description: 'Durable work gloves' },
        { id: 'sandpaper-set', name: 'Sandpaper Set', price: 5.99, image: 'images/sandpaper-set.jpg', description: 'Complete sandpaper set' },
        { id: 'wood-glue', name: 'Wood Glue', price: 8.99, image: 'images/wood-glue.jpg', description: 'Professional wood glue' },
        { id: 'measuring-tape', name: 'Measuring Tape', price: 6.99, image: 'images/measuring-tape.jpg', description: 'Professional measuring tape' },
        { id: 'gardening-tools-set', name: 'Gardening Tools Set', price: 19.99, image: 'images/gardening-tools-set.jpg', description: 'Complete gardening tools' },
        { id: 'garden-gloves', name: 'Garden Gloves', price: 8.99, image: 'images/garden-gloves.jpg', description: 'Protective garden gloves' },
        { id: 'watering-can', name: 'Watering Can', price: 2.99, image: 'images/watering-can.jpg', description: 'Decorative watering can' },
        { id: 'plant-pots', name: 'Plant Pots (6-pack)', price: 8.99, image: 'images/plant-pots.jpg', description: 'Set of plant pots' },
        { id: 'pruning-shears', name: 'Pruning Shears', price: 9.99, image: 'images/pruning-shears.jpg', description: 'Professional pruning shears' },
        { id: 'chef-knife', name: 'Chef Knife', price: 39.99, image: 'images/chef-knife.jpg', description: 'Professional chef knife' },
        { id: 'cutting-board', price: 14.99, image: 'images/cutting-board.jpg', description: 'High-quality cutting board' },
        { id: 'mixing-bowls-set', name: 'Mixing Bowls Set', price: 9.99, image: 'images/mixing-bowls-set.jpg', description: 'Complete mixing bowls set' },
        { id: 'measuring-cups', name: 'Measuring Cups', price: 2.99, image: 'images/measuring-cups.jpg', description: 'Accurate measuring cups' },
        { id: 'cooking-utensils', name: 'Cooking Utensils Set', price: 19.99, image: 'images/cooking-utensils.jpg', description: 'Complete cooking utensils' },
        { id: 'cooking-apron', name: 'Apron', price: 5.99, image: 'images/cooking-apron.jpg', description: 'Professional cooking apron' },
        { id: 'recipe-book', name: 'Recipe Book', price: 8.99, image: 'images/recipe-book.jpg', description: 'Professional recipe book' },
        { id: 'fountain-pen', name: 'Fountain Pen', price: 19.99, image: 'images/fountain-pen.jpg', description: 'Elegant fountain pen' },
        { id: 'ink-bottles', name: 'Ink Bottles Set', price: 9.99, image: 'images/ink-bottles.jpg', description: 'Set of ink bottles' },
        { id: 'notebook-set', name: 'Notebook Set', price: 4.99, image: 'images/notebook-set.jpg', description: 'Premium notebook set' },
        { id: 'pen-case', name: 'Pen Case', price: 10.99, image: 'images/pen-case.jpg', description: 'Elegant pen case' },
        { id: 'dance-shoes', name: 'Dance Shoes', price: 49.99, image: 'images/dance-shoes.jpg', description: 'Professional dance shoes' },
        { id: 'dance-bag', name: 'Dance Bag', price: 12.99, image: 'images/dance-bag.jpg', description: 'Spacious dance bag' },
        { id: 'dance-water-bottle', name: 'Dance Water Bottle', price: 9.99, image: 'images/dance-water-bottle.jpg', description: 'Dance themed water bottle' },
        { id: 'dance-towel', name: 'Dance Towel', price: 2.99, image: 'images/dance-towel.jpg', description: 'Quick-dry dance towel' },
        { id: 'resistance-bands', name: 'Resistance Bands', price: 8.99, image: 'images/resistance-bands.jpg', description: 'Exercise resistance bands' },
        { id: 'makeup-kit', name: 'Makeup Kit', price: 25.99, image: 'images/makeup-kit.jpg', description: 'Professional theater makeup' },
        { id: 'costume-bag', name: 'Costume Bag', price: 18.99, image: 'images/costume-bag.jpg', description: 'Spacious costume bag' },
        { id: 'voice-recorder', name: 'Voice Recorder', price: 59.99, image: 'images/voice-recorder.jpg', description: 'Professional voice recorder' }
    ]
};

// Load products
function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    
    const allProducts = [];
    Object.keys(equipmentData).forEach(category => {
        equipmentData[category].forEach(product => {
            allProducts.push({ ...product, category });
        });
    });
    
    allProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create product card
function createProductCard(product) {
    const originalPrice = product.price;
    const discountPrice = (originalPrice * 0.7).toFixed(2);
    const discountAmount = (originalPrice - discountPrice).toFixed(2);
    
    const card = document.createElement('div');
    card.className = 'product-card';
    card.onclick = () => showProductModal(product);
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
            <div class="discount-badge">30% OFF</div>
        </div>
        <div class="product-info">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-category">${product.category}</div>
            <div class="product-price">
                <span class="original-price">$${originalPrice.toFixed(2)}</span>
                <span class="discount-price">$${discountPrice}</span>
                <span class="discount-amount">Save $${discountAmount}</span>
            </div>
            <button class="add-to-cart" onclick="event.stopPropagation(); addToCart('${product.id}')">
                <span>🛒</span>
                <span class="btn-text">Add to Cart</span>
            </button>
        </div>
    `;
    return card;
}

// Show product modal
function showProductModal(product) {
    currentProduct = product;
    selectedSize = null;
    selectedColor = null;
    
    const originalPrice = product.price;
    const discountPrice = (originalPrice * 0.7).toFixed(2);
    const discountAmount = (originalPrice - discountPrice).toFixed(2);
    
    // Update modal content
    document.getElementById('productTitle').textContent = translations[currentLanguage].productDetails;
    document.getElementById('productImage').src = product.image;
    document.getElementById('productImage').alt = product.name;
    document.getElementById('productName').textContent = product.name;
    document.getElementById('productDescription').textContent = product.description;
    
    // Update price display
    const priceContainer = document.getElementById('productPrice');
    priceContainer.innerHTML = `
        <div class="price-display">
            <span class="original-price">$${originalPrice.toFixed(2)}</span>
            <span class="discount-price">$${discountPrice}</span>
            <span class="discount-amount">Save $${discountAmount}</span>
        </div>
    `;
    
    // Reset quantity
    document.getElementById('productQuantity').value = 1;
    
    // Load size and color options
    loadProductOptions(product.id);
    
    // Show modal
    document.getElementById('productModal').style.display = 'block';
}

// Load product options (sizes and colors)
function loadProductOptions(productId) {
    const options = productOptions[productId] || {};
    const sizeSection = document.getElementById('sizeOptions');
    const colorSection = document.getElementById('colorOptions');
    
    // Reset sections
    sizeSection.style.display = 'none';
    colorSection.style.display = 'none';
    
    // Load size options
    if (options.sizes && options.sizes.length > 0) {
        sizeSection.style.display = 'flex';
        const sizeGrid = document.getElementById('sizeGrid');
        sizeGrid.innerHTML = '';
        
        options.sizes.forEach(size => {
            const sizeOption = document.createElement('div');
            sizeOption.className = 'size-option';
            sizeOption.textContent = size;
            sizeOption.onclick = () => selectSize(size);
            sizeGrid.appendChild(sizeOption);
        });
    }
    
    // Load color options
    if (options.colors && options.colors.length > 0) {
        colorSection.style.display = 'flex';
        const colorGrid = document.getElementById('colorGrid');
        colorGrid.innerHTML = '';
        
        options.colors.forEach(color => {
            const colorOption = document.createElement('div');
            colorOption.className = 'color-option';
            colorOption.style.backgroundColor = getColorHex(color);
            colorOption.title = color;
            colorOption.onclick = () => selectColor(color);
            colorGrid.appendChild(colorOption);
        });
    }
}

// Get color hex value
function getColorHex(colorName) {
    const colorMap = {
        'Black': '#000000',
        'White': '#FFFFFF',
        'Blue': '#FFD700',
        'Red': '#CC0000',
        'Green': '#009900',
        'Yellow': '#FFCC00',
        'Pink': '#FF69B4',
        'Brown': '#8B4513',
        'Silver': '#C0C0C0',
        'Gold': '#FFD700',
        'Natural': '#DEB887',
        'Sunburst': '#FF8C00',
        'Wood': '#8B4513',
        'Aluminum': '#D3D3D3',
        'Carbon': '#36454F'
    };
    return colorMap[colorName] || '#CCCCCC';
}

// Select size
function selectSize(size) {
    selectedSize = size;
    
    // Update UI
    const sizeOptions = document.querySelectorAll('.size-option');
    sizeOptions.forEach(option => {
        option.classList.remove('selected');
        if (option.textContent === size) {
            option.classList.add('selected');
        }
    });
}

// Select color
function selectColor(color) {
    selectedColor = color;
    
    // Update UI
    const colorOptions = document.querySelectorAll('.color-option');
    colorOptions.forEach(option => {
        option.classList.remove('selected');
        if (option.title === color) {
            option.classList.add('selected');
        }
    });
}

// Increment quantity
function incrementQuantity() {
    const input = document.getElementById('productQuantity');
    const currentValue = parseInt(input.value);
    if (currentValue < 99) {
        input.value = currentValue + 1;
    }
}

// Decrement quantity
function decrementQuantity() {
    const input = document.getElementById('productQuantity');
    const currentValue = parseInt(input.value);
    if (currentValue > 1) {
        input.value = currentValue - 1;
    }
}

// Add to cart from modal
function addToCartFromModal() {
    if (!currentProduct) return;
    
    const quantity = parseInt(document.getElementById('productQuantity').value);
    const originalPrice = currentProduct.price;
    const discountPrice = parseFloat((originalPrice * 0.7).toFixed(2));
    
    // Create unique product ID with options
    let productId = currentProduct.id;
    if (selectedSize) productId += `-size-${selectedSize}`;
    if (selectedColor) productId += `-color-${selectedColor}`;
    
    // Create product name with options
    let productName = currentProduct.name;
    if (selectedSize) productName += ` (${translations[currentLanguage].size}: ${selectedSize})`;
    if (selectedColor) productName += ` (${translations[currentLanguage].color}: ${selectedColor})`;
    
    // Check if item already exists
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            name: productName,
            originalPrice: originalPrice,
            price: discountPrice,
            image: currentProduct.image,
            quantity: quantity,
            description: currentProduct.description,
            size: selectedSize,
            color: selectedColor
        });
    }
    
    saveCart();
    updateCartCount();
    closeProductModal();
    
    // Show feedback
    showAddedFeedback();
}

// Add to cart
function addToCart(productId) {
    const product = findProduct(productId);
    if (!product) return;
    
    const originalPrice = product.price;
    const discountPrice = parseFloat((originalPrice * 0.7).toFixed(2));
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ 
            id: productId, 
            name: product.name, 
            originalPrice: originalPrice,
            price: discountPrice, 
            image: product.image, 
            quantity: 1,
            description: product.description 
        });
    }
    
    saveCart();
    updateCartCount();
    showAddedFeedback(productId);
}

// Show added feedback
function showAddedFeedback(productId) {
    const button = event.target;
    if (button && button.classList.contains('add-to-cart')) {
        button.innerHTML = '<span>✅</span><span>Added!</span>';
        button.style.background = 'var(--success-color)';
        setTimeout(() => {
            button.innerHTML = '<span>🛒</span><span>Add to Cart</span>';
            button.style.background = '';
        }, 2000);
    }
}

// Close product modal
function closeProductModal() {
    document.getElementById('productModal').style.display = 'none';
    currentProduct = null;
    selectedSize = null;
    selectedColor = null;
}

// Find product
function findProduct(productId) {
    for (const category in equipmentData) {
        const product = equipmentData[category].find(p => p.id === productId);
        if (product) return product;
    }
    return null;
}

// Show added feedback
function showAddedFeedback(productId) {
    const button = document.querySelector(`button[onclick="addToCart('${productId}')"]`);
    if (button) {
        button.classList.add('added');
        button.querySelector('.btn-text').textContent = 'Added';
        setTimeout(() => {
            button.classList.remove('added');
            button.querySelector('.btn-text').textContent = 'Add to Cart';
        }, 2000);
    }
}

// Save cart
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Update cart count
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Show cart
function showCart() {
    const modal = document.getElementById('cartModal');
    modal.style.display = 'block';
    loadCartItems();
}

// Close cart
function closeCart() {
    const modal = document.getElementById('cartModal');
    modal.style.display = 'none';
}

// Load cart items
function loadCartItems() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    cartItems.innerHTML = '';
    let total = 0;
    let totalSavings = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        const originalTotal = item.originalPrice * item.quantity;
        const itemSavings = originalTotal - itemTotal;
        
        total += itemTotal;
        totalSavings += itemSavings;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <div class="price-info">
                    <span class="original-price">$${item.originalPrice.toFixed(2)}</span>
                    <span class="discount-price">$${item.price.toFixed(2)}</span>
                </div>
                <div class="quantity-controls">
                    <button onclick="updateQuantity('${item.id}', -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity('${item.id}', 1)">+</button>
                </div>
            </div>
            <div class="cart-item-total">
                <div class="total-info">
                    <span class="original-total">$${originalTotal.toFixed(2)}</span>
                    <span class="discount-total">$${itemTotal.toFixed(2)}</span>
                    <span class="item-savings">Save $${itemSavings.toFixed(2)}</span>
                </div>
                <button onclick="removeFromCart('${item.id}')" class="remove-btn">Remove</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    cartTotal.innerHTML = `
        <div class="total-savings">Total Savings: $${totalSavings.toFixed(2)}</div>
        <div class="total-amount">Total: $${total.toFixed(2)}</div>
    `;
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            loadCartItems();
            updateCartCount();
        }
    }
}

// Set quantity
function setQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        const qty = parseInt(quantity);
        if (qty > 0) {
            item.quantity = qty;
            saveCart();
            loadCartItems();
            updateCartCount();
        }
    }
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    loadCartItems();
    updateCartCount();
}

// Update cart total
function updateCartTotal() {
    const cartTotal = document.getElementById('cartTotal');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
}

// Clear cart
function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        saveCart();
        loadCartItems();
        updateCartCount();
    }
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const confirmation = confirm(`Total: $${total.toFixed(2)}\n\nProceed to checkout?`);
    
    if (confirmation) {
        // In a real application, this would redirect to a payment page
        alert('Thank you for your order! This is a demo application.');
        cart = [];
        saveCart();
        closeCart();
        updateCartCount();
    }
}

// Filter products
function filterProducts() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const priceFilter = document.getElementById('priceFilter').value;
    const searchFilter = document.getElementById('searchFilter').value.toLowerCase();
    
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    
    const allProducts = [];
    Object.keys(equipmentData).forEach(category => {
        equipmentData[category].forEach(product => {
            allProducts.push({ ...product, category });
        });
    });
    
    const filteredProducts = allProducts.filter(product => {
        const categoryMatch = categoryFilter === 'all' || product.category === categoryFilter;
        const searchMatch = product.name.toLowerCase().includes(searchFilter) || 
                           product.description.toLowerCase().includes(searchFilter);
        
        let priceMatch = true;
        if (priceFilter !== 'all') {
            const price = product.price;
            switch (priceFilter) {
                case '0-50': priceMatch = price >= 0 && price <= 50; break;
                case '50-100': priceMatch = price > 50 && price <= 100; break;
                case '100-200': priceMatch = price > 100 && price <= 200; break;
                case '200+': priceMatch = price > 200; break;
            }
        }
        
        return categoryMatch && searchMatch && priceMatch;
    });
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
    
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<p style="text-align: center; color: var(--text-secondary); grid-column: 1 / -1;">No products found matching your criteria.</p>';
    }
}

// Language toggle
function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'fr' : 'en';
    localStorage.setItem('language', currentLanguage);
    applyTranslations();
}

// Apply translations
function applyTranslations() {
    const t = translations[currentLanguage];
    
    // Update store header
    document.querySelector('.store-header h2').textContent = t.storeTitle;
    document.querySelector('.store-header p').textContent = t.storeSubtitle;
    
    // Update filters
    document.querySelector('label[for="categoryFilter"]').textContent = t.category;
    document.querySelector('label[for="priceFilter"]').textContent = t.priceRange;
    document.querySelector('label[for="searchFilter"]').textContent = t.search;
    
    // Update language button
    document.getElementById('currentLang').textContent = currentLanguage.toUpperCase();
    
    // Reload products to update button text
    loadProducts();
}

// Navigation functions
function showProfile() {
    window.location.href = 'profile.html';
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Check authentication
function checkAuth() {
    if (!currentUser) {
        window.location.href = 'index.html';
    }
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    initDarkMode();
    
    // Add search input event listener
    const searchInput = document.getElementById('searchFilter');
    if (searchInput) {
        searchInput.addEventListener('input', filterProducts);
    }
    
    // Clear any cached products to ensure latest data loads
    localStorage.removeItem('cachedProducts');
    
    loadProducts();
    updateCartCount();
    applyTranslations();
});

// Close modal when clicking outside
window.onclick = function(event) {
    const cartModal = document.getElementById('cartModal');
    const productModal = document.getElementById('productModal');
    
    if (event.target === cartModal) {
        closeCart();
    }
    
    if (event.target === productModal) {
        closeProductModal();
    }
}
