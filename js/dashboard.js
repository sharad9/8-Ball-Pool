// Dashboard JavaScript

// Check authentication
checkAuth();

// Update user name and date
function updateDashboard() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));

    if (currentUser) {
        document.getElementById('userName').textContent = currentUser.name;
    }

    // Update date
    const dateElement = document.getElementById('currentDate');
    const today = new Date();
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
    dateElement.textContent = today.toLocaleDateString('en-US', options);
}

// Initialize dashboard
window.addEventListener('DOMContentLoaded', updateDashboard);

// Auto-update time
setInterval(function() {
    const dateElement = document.getElementById('currentDate');
    const today = new Date();
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
    dateElement.textContent = today.toLocaleDateString('en-US', options);
}, 60000); // Update every minute
