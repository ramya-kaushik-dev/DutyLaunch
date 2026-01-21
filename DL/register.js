// Registration Logic
const registerForm = document.getElementById('registerForm');

if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('regName').value;
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPassword').value;
        const status = document.getElementById('regStatus').value;

        // Validation Pattern
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        // Password: At least one letter, one number, and strictly longer than 8 chars (length >= 9)
        const passwordComplexity = /^(?=.*[A-Za-z])(?=.*\d)/;

        if (!emailPattern.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }

        if (password.length <= 8) {
            alert('Password must be more than 8 characters long.');
            return;
        }

        if (!passwordComplexity.test(password)) {
            alert('Password must contain both letters and numbers.');
            return;
        }

        if (findUser(email)) { // findUser is in common.js
            alert('User already exists! Please login.');
            return;
        }

        const newUser = { name, email, password, status };
        saveUser(newUser); // saveUser is in common.js

        alert('Registration successful! Redirecting to login page...');
        window.location.href = 'login.html';
    });
}