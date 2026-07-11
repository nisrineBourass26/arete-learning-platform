// Competitions functionality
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

// Competition database
const competitionsData = [
    {
        id: 1,
        name: 'National Tennis Championship',
        category: 'sports',
        location: 'UAE',
        date: '2024-06-15',
        description: 'Annual tennis tournament for all skill levels',
        prize: 'Winner: $500, Runner-up: $250',
        registrationDeadline: '2024-06-01'
    },
    {
        id: 2,
        name: 'International Music Festival',
        category: 'music',
        location: 'international',
        date: '2024-07-15',
        description: 'Global music competition featuring various instruments',
        prize: 'Grand Prize: $1000, Category Winners: $300',
        registrationDeadline: '2024-06-30'
    },
    {
        id: 3,
        name: 'UAE Art Exhibition',
        category: 'art',
        location: 'UAE',
        date: '2024-07-10',
        description: 'Display your artwork in a national gallery',
        prize: 'Best in Show: $750, People\'s Choice: $300',
        registrationDeadline: '2024-06-25'
    },
    {
        id: 4,
        name: 'Craft Fair Competition',
        category: 'handcrafts',
        location: 'UAE',
        date: '2024-09-05',
        description: 'Compete with the best craft makers in the country',
        prize: 'Grand Prize: $600, Category Winners: $200',
        registrationDeadline: '2024-08-20'
    },
    {
        id: 5,
        name: 'Basketball 3x3 Tournament',
        category: 'sports',
        location: 'UAE',
        date: '2024-06-25',
        description: 'Fast-paced 3x3 basketball competition',
        prize: 'Champions: $400, Finalists: $150',
        registrationDeadline: '2024-06-10'
    },
    {
        id: 6,
        name: 'World Piano Competition',
        category: 'music',
        location: 'international',
        date: '2024-08-20',
        description: 'International piano competition for advanced players',
        prize: 'First Prize: $2000, Second Prize: $1000',
        registrationDeadline: '2024-07-30'
    },
    {
        id: 7,
        name: 'Digital Art Challenge',
        category: 'art',
        location: 'international',
        date: '2024-09-15',
        description: 'Digital art and illustration competition',
        prize: 'Best Digital Artist: $800, Innovation Award: $400',
        registrationDeadline: '2024-08-30'
    },
    {
        id: 8,
        name: 'Pottery Masters Challenge',
        category: 'handcrafts',
        location: 'UAE',
        date: '2024-07-20',
        description: 'Test your pottery skills against the best',
        prize: 'Master Potter: $500, Innovation Award: $250',
        registrationDeadline: '2024-07-05'
    },
    {
        id: 9,
        name: 'Swimming Championship',
        category: 'sports',
        location: 'UAE',
        date: '2024-06-30',
        description: 'Competitive swimming events for all ages',
        prize: 'Gold Medalists: $300, Silver Medalists: $150',
        registrationDeadline: '2024-06-15'
    },
    {
        id: 10,
        name: 'Guitar Solo Competition',
        category: 'music',
        location: 'international',
        date: '2024-08-10',
        description: 'Solo guitar performance competition',
        prize: 'Best Guitarist: $600, Runner-up: $300',
        registrationDeadline: '2024-07-20'
    },
    {
        id: 11,
        name: 'Dance Battle',
        category: 'art',
        location: 'UAE',
        date: '2024-08-10',
        description: 'Street dance and choreography competition',
        prize: 'Winning Crew: $700, Best Dancer: $200',
        registrationDeadline: '2024-07-25'
    },
    {
        id: 12,
        name: 'Cooking Master Chef',
        category: 'handcrafts',
        location: 'international',
        date: '2024-09-20',
        description: 'International cooking competition',
        prize: 'Master Chef: $1500, Runner-up: $750',
        registrationDeadline: '2024-08-30'
    }
];

// Check authentication
function checkAuth() {
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }
}

// Load competitions
function loadCompetitions() {
    const competitionsGrid = document.getElementById('competitionsGrid');
    competitionsGrid.innerHTML = '';
    
    const filteredCompetitions = getFilteredCompetitions();
    
    if (filteredCompetitions.length === 0) {
        competitionsGrid.innerHTML = '<div class="empty-state"><p>No competitions found matching your filters.</p></div>';
        return;
    }
    
    filteredCompetitions.forEach(competition => {
        const competitionCard = document.createElement('div');
        competitionCard.className = 'competition-card';
        
        const locationClass = competition.location === 'UAE' ? 'location-UAE' : 'location-international';
        const locationText = competition.location === 'UAE' ? 'UAE' : 'International';
        
        competitionCard.innerHTML = `
            <div class="competition-header">
                <h3>${competition.name}</h3>
                <span class="competition-category">${competition.category}</span>
            </div>
            <div class="competition-body">
                <div class="competition-info">
                    <div class="info-row">
                        <span class="info-label">Date:</span>
                        <span class="info-value">${new Date(competition.date).toLocaleDateString()}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Location:</span>
                        <span class="location-badge ${locationClass}">${locationText}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Registration Deadline:</span>
                        <span class="info-value">${new Date(competition.registrationDeadline).toLocaleDateString()}</span>
                    </div>
                </div>
                <div class="competition-description">
                    ${competition.description}
                </div>
                <div class="prize-info">
                    <h4>Prizes</h4>
                    <p>${competition.prize}</p>
                </div>
                <div class="competition-actions">
                    <button class="register-btn" onclick="registerForCompetition(${competition.id})">Register</button>
                    <button class="details-btn" onclick="showCompetitionDetails(${competition.id})">Details</button>
                </div>
            </div>
        `;
        
        competitionsGrid.appendChild(competitionCard);
    });
}

// Get filtered competitions
function getFilteredCompetitions() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const locationFilter = document.getElementById('locationFilter').value;
    
    return competitionsData.filter(competition => {
        const categoryMatch = categoryFilter === 'all' || competition.category === categoryFilter;
        const locationMatch = locationFilter === 'all' || competition.location === locationFilter;
        return categoryMatch && locationMatch;
    });
}

// Filter competitions
function filterCompetitions() {
    loadCompetitions();
}

// Register for competition
function registerForCompetition(competitionId) {
    const competition = competitionsData.find(c => c.id === competitionId);
    
    if (!competition) {
        alert('Competition not found');
        return;
    }
    
    // Check if already registered
    if (currentUser.competitionHistory && currentUser.competitionHistory.find(c => c.id === competitionId)) {
        alert('You are already registered for this competition.');
        return;
    }
    
    // Add to user's competition history
    if (!currentUser.competitionHistory) {
        currentUser.competitionHistory = [];
    }
    
    const registration = {
        id: competitionId,
        name: competition.name,
        category: competition.category,
        location: competition.location,
        date: competition.date,
        registrationDate: new Date().toISOString(),
        status: 'upcoming'
    };
    
    currentUser.competitionHistory.push(registration);
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    // Update users array
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex] = currentUser;
        localStorage.setItem('users', JSON.stringify(users));
    }
    
    alert(`Successfully registered for ${competition.name}! You will be redirected to your profile.`);
    window.location.href = 'profile.html';
}

// Show competition details
function showCompetitionDetails(competitionId) {
    const competition = competitionsData.find(c => c.id === competitionId);
    
    if (!competition) {
        alert('Competition not found');
        return;
    }
    
    const details = `
Competition: ${competition.name}
Category: ${competition.category}
Location: ${competition.location === 'UAE' ? 'UAE' : 'International'}
Date: ${new Date(competition.date).toLocaleDateString()}
Registration Deadline: ${new Date(competition.registrationDeadline).toLocaleDateString()}

Description:
${competition.description}

Prizes:
${competition.prize}

Requirements:
- Must be enrolled in a related course
- Valid student ID required
- Registration fee may apply
  `;
    
    alert(details);
}

// Show profile
function showProfile() {
    window.location.href = 'profile.html';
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
    loadCompetitions();
});
