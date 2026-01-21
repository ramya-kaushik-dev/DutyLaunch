/* =========================================
   COMMON FUNCTIONALITY (Nav, Auth Utils, UI)
   ========================================= */

// Mobile Menu Toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        const isExpanded = navLinks.style.display === 'flex';

        if (isExpanded) {
            navLinks.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = '#030014';
            navLinks.style.padding = '2rem';
            navLinks.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
        }
    });
}

// Global Styles (e.g. for animations)
const styleSheet = document.createElement("style");
styleSheet.innerText = `
    .visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(styleSheet);


/* =========================================
   AUTHENTICATION UTILITIES
   ========================================= */

const AUTH_KEY = 'duty_users';
const SESSION_KEY = 'duty_current_user';

// Utilities
const getUsers = () => JSON.parse(localStorage.getItem(AUTH_KEY)) || [];
const saveUser = (user) => {
    const users = getUsers();
    users.push(user);
    localStorage.setItem(AUTH_KEY, JSON.stringify(users));
};
const findUser = (email) => getUsers().find(u => u.email === email);

// Session Management
const getCurrentUser = () => JSON.parse(sessionStorage.getItem(SESSION_KEY));
const setCurrentUser = (user) => sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
const clearSession = () => sessionStorage.removeItem(SESSION_KEY);


/* =========================================
   UI UPDATES (Auth State)
   ========================================= */

function updateAuthUI() {
    const navLinksContainer = document.querySelector('.nav-links');
    const currentUser = getCurrentUser();

    // Only update if we are on a page with nav links
    if (!navLinksContainer) return;

    // Check if user is logged in
    if (currentUser) {
        // Remove existing auth buttons if they exist
        const authButtons = navLinksContainer.querySelectorAll('.btn');
        authButtons.forEach(btn => btn.remove());

        // Create User Greeting
        const userLink = document.createElement('a');
        userLink.href = '#';
        userLink.textContent = `Hi, ${currentUser.name.split(' ')[0]}`;
        userLink.style.color = '#a855f7'; // Accent color
        userLink.style.fontWeight = 'bold';

        // Create Logout Button
        const logoutBtn = document.createElement('a');
        logoutBtn.href = '#';
        logoutBtn.className = 'btn btn-outline';
        logoutBtn.textContent = 'Logout';
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            clearSession();
            alert('Logged out successfully.');
            // Redirect to index.html if not already there, or reload
            if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/')) {
                window.location.reload();
            } else {
                window.location.href = 'index.html';
            }
        });

        navLinksContainer.appendChild(userLink);
        navLinksContainer.appendChild(logoutBtn);
    }
}

// Run UI Update on Load
document.addEventListener('DOMContentLoaded', updateAuthUI);