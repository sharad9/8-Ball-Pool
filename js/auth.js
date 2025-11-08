// Authentication JavaScript

// Demo users
const users = [
    { username: 'admin', password: 'admin123', role: 'Admin', name: 'Admin User' },
    { username: 'manager', password: 'manager123', role: 'Manager', name: 'Manager User' },
    { username: 'cashier', password: 'cashier123', role: 'Cashier', name: 'Cashier User' }
];

// Toggle password visibility
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const eyeIcon = document.getElementById('eyeIcon');

    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        eyeIcon.innerHTML = `
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
            <line x1="1" y1="1" x2="23" y2="23"/>
        `;
    } else {
        passwordInput.type = 'password';
        eyeIcon.innerHTML = `
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
            <circle cx="12" cy="12" r="3"/>
        `;
    }
}

// Handle login form submission
document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;

    // Find user
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        // Store user session
        const sessionData = {
            username: user.username,
            role: user.role,
            name: user.name,
            loginTime: new Date().toISOString()
        };

        sessionStorage.setItem('currentUser', JSON.stringify(sessionData));

        if (remember) {
            localStorage.setItem('rememberedUser', username);
        }

        // Redirect to dashboard
        window.location.href = 'dashboard.html';
    } else {
        // Show error
        const errorAlert = document.getElementById('errorAlert');
        const errorMessage = document.getElementById('errorMessage');
        errorMessage.textContent = 'Invalid username or password. Please try again.';
        errorAlert.style.display = 'flex';

        // Hide error after 3 seconds
        setTimeout(() => {
            errorAlert.style.display = 'none';
        }, 3000);
    }
});

// Check authentication on page load
function checkAuth() {
    const currentUser = sessionStorage.getItem('currentUser');

    // If on login page and already logged in, redirect to dashboard
    if (window.location.pathname.includes('login.html') && currentUser) {
        window.location.href = 'dashboard.html';
    }

    // If not on login page and not logged in, redirect to login
    if (!window.location.pathname.includes('login.html') && !currentUser) {
        window.location.href = 'login.html';
    }
}

// Logout function
function logout() {
    sessionStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

// Check for remembered user on login page
window.addEventListener('DOMContentLoaded', function() {
    const rememberedUser = localStorage.getItem('rememberedUser');
    const usernameInput = document.getElementById('username');

    if (rememberedUser && usernameInput) {
        usernameInput.value = rememberedUser;
        document.getElementById('remember').checked = true;
    }
});
