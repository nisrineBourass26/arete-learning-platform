// Profile functionality
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Check authentication
function checkAuth() {
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }
}

// Load profile information
function loadProfile() {
    // Update profile information
    document.getElementById('profileName').textContent = currentUser.name;
    document.getElementById('profileEmail').textContent = currentUser.email;
    document.getElementById('fullName').textContent = currentUser.name;
    document.getElementById('email').textContent = currentUser.email;
    document.getElementById('memberSince').textContent = currentUser.memberSince || 'January 2024';
    document.getElementById('studentId').textContent = currentUser.id || 'HL-2024-001';
    
    // Load enrolled courses
    loadEnrolledCourses();
    
    // Load competition history
    loadCompetitionHistory();
}

// Load enrolled courses
function loadEnrolledCourses() {
    const enrolledCourses = currentUser.enrolledCourses || [];
    const coursesList = document.getElementById('enrolledCourses');
    
    if (enrolledCourses.length === 0) {
        coursesList.innerHTML = '<div class="empty-state"><p>You haven\'t enrolled in any courses yet.</p></div>';
        return;
    }
    
    coursesList.innerHTML = '';
    
    enrolledCourses.forEach(course => {
        const courseItem = document.createElement('div');
        courseItem.className = 'course-item';
        
        const statusClass = course.status === 'active' ? 'status-active' : 'status-completed';
        const statusText = course.status === 'active' ? 'Active' : 'Completed';
        
        courseItem.innerHTML = `
            <div class="item-info">
                <h4>${course.courseName}</h4>
                <p>${course.category} • ${course.planType} • ${course.coachGender} coach</p>
                <p>Enrolled: ${new Date(course.enrollmentDate).toLocaleDateString()}</p>
            </div>
            <div class="item-status ${statusClass}">${statusText}</div>
        `;
        
        coursesList.appendChild(courseItem);
    });
}

// Load competition history
function loadCompetitionHistory() {
    const competitionHistory = currentUser.competitionHistory || [];
    const competitionsList = document.getElementById('competitionHistory');
    
    if (competitionHistory.length === 0) {
        competitionsList.innerHTML = '<div class="empty-state"><p>No competition participation yet.</p></div>';
        return;
    }
    
    competitionsList.innerHTML = '';
    
    competitionHistory.forEach(competition => {
        const competitionItem = document.createElement('div');
        competitionItem.className = 'competition-item';
        
        const statusClass = competition.status === 'upcoming' ? 'status-upcoming' : 'status-completed';
        const statusText = competition.status === 'upcoming' ? 'Upcoming' : 'Completed';
        
        competitionItem.innerHTML = `
            <div class="item-info">
                <h4>${competition.name}</h4>
                <p>${competition.category} • ${competition.location}</p>
                <p>Date: ${new Date(competition.date).toLocaleDateString()}</p>
            </div>
            <div class="item-status ${statusClass}">${statusText}</div>
        `;
        
        competitionsList.appendChild(competitionItem);
    });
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

// Initialize profile page
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    loadProfile();
});
