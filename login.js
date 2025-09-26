// Users storage (demo: localStorage array; in real app, use backend database)
let users = JSON.parse(localStorage.getItem('users')) || [];

// Demo fallback user (if no registrations yet)
if (users.length === 0) {
    users = [
        { 
            username: 'user', 
            email: 'user@example.com', 
            password: btoa('pass') // Simple Base64 "hash" for demo (not secure!)
        }
    ];
    localStorage.setItem('users', JSON.stringify(users));
}

// Check if user is logged in (via session in localStorage)
function isLoggedIn() {
    const userSession = JSON.parse(localStorage.getItem('user') || '{}');
    return userSession.loggedIn === true;
}

// Get current user session
function getCurrentUser () {
    return JSON.parse(localStorage.getItem('user') || '{}');
}

// Login function (validates against users array)
function login(username, password) {
    // Simple "de-hash" for demo (in real, compare hashed passwords)
    const hashedPassword = btoa(password);
    const user = users.find(u => u.username === username && u.password === hashedPassword);
    
    if (user) {
        localStorage.setItem('user', JSON.stringify({
            loggedIn: true,
            username: username,
            email: user.email
        }));
        alert(`Welcome back, ${username}!`);
        window.location.href = 'index.html'; // Redirect to home after login
    } else {
        showError('Invalid username or password. Demo: user/pass');
    }
}

// Register new user (called from register.html)
function registerUser (username, email, password) {
    // Check for duplicates
    if (users.find(u => u.username === username || u.email === email)) {
        showError('Username or email already exists.', true); // true for registration context
        return;
    }
    
    // Simple "hash" for demo (in real, use bcrypt or server-side hashing)
    const hashedPassword = btoa(password);
    const newUser  = { username, email, password: hashedPassword };
    users.push(newUser );
    localStorage.setItem('users', JSON.stringify(users));
    
    // Auto-login the new user
    localStorage.setItem('user', JSON.stringify({ 
        loggedIn: true, 
        username, 
        email 
    }));
    
    alert(`Registration successful! Welcome, ${username}. Auto-logged in.`);
    window.location.href = 'index.html'; // Redirect to home
}

// Forgot password simulation (called from login.html)
function forgotPassword(email) {
    const user = users.find(u => u.email === email);
    if (user) {
        // Simulate sending reset email (in real, use SendGrid/Mailgun API)
        alert(`Password reset link sent to ${email}! Check your inbox (demo simulation).`);
        const successEl = document.getElementById('forgot-success');
        const errorEl = document.getElementById('forgot-error');
        if (successEl) {
            successEl.textContent = `Reset link sent to ${email}! Check your inbox.`;
            successEl.style.display = 'block';
        }
        if (errorEl) errorEl.style.display = 'none';
    } else {
        const errorEl = document.getElementById('forgot-error');
        if (errorEl) {
            errorEl.textContent = 'Email not found in our records.';
            errorEl.style.display = 'block';
        } else {
            alert('Email not found.');
        }
    }
}

// Show error message (global; handles login/register/forgot contexts)
function showError(message, isReg = false) {
    let errorId = 'login-error';
    if (isReg) errorId = 'reg-error';
    
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    } else {
        // Fallback for other pages or forgot
        const forgotError = document.getElementById('forgot-error');
        if (forgotError) {
            forgotError.textContent = message;
            forgotError.style.display = 'block';
        } else {
            alert(message);
        }
    }
}

// Logout function (clears session)
function logout() {
    localStorage.removeItem('user');
    alert('Logged out successfully!');
    updateHeader(); // Update nav immediately
    window.location.href = 'index.html'; // Redirect to home
}

// Update header navigation based on login state (call on every page load)
function updateHeader() {
    const authNav = document.getElementById('auth-nav');
    if (!authNav) return;

    if (isLoggedIn()) {
        const user = getCurrentUser ();
        authNav.innerHTML = `
            <li>Welcome, <span id="username">${user.username}</span> | 
            <a href="#" onclick="logout()" style="color: white; text-decoration: underline;">Logout</a></li>
        `;
    } else {
        authNav.innerHTML = '<li><a href="login.html" style="color: white; text-decoration: none;">Login</a></li>';
    }
}

// Handle login form submission (if on login page)
document.addEventListener('DOMContentLoaded', function() {
    // Update header on load (works on all pages)
    updateHeader();

    // Login form handling (only if on login.html)
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value.trim();
            if (username && password) {
                login(username, password);
            } else {
                showError('Please enter username and password.');
            }
        });
    }

    // Update cart count if cart.js is loaded (for consistency)
    if (typeof updateCartCount === 'function') {
        updateCartCount();
    }
});