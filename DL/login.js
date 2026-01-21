// Login Logic
const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        const user = findUser(email); // findUser is in common.js

        if (user && user.password === password) {
            setCurrentUser(user); // setCurrentUser is in common.js
            alert('Login successful! Redirecting to home page...');
            window.location.href = 'index.html';
        } else {
            alert('Invalid email or password. Please try again or register.');
        }
    });
}