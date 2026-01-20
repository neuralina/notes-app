const registerForm = document.getElementById('registerForm');
const loginForm = document.getElementById('loginForm');
const authMessage = document.getElementById('authMessage');

const USERS_KEY = 'users';
const CURRENT_USER_KEY = 'currentUser';

function getUsers() {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
}

function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function showMessage(text, type = 'info') {
    if (!authMessage) return;
    authMessage.textContent = text;
    authMessage.className = `auth-message ${type}`;
    authMessage.style.display = 'block';
}

function handleRegister(event) {
    event.preventDefault();

    const username = document.getElementById('regUsername').value.trim();
    const password = document.getElementById('regPassword').value.trim();
    const confirm = document.getElementById('regConfirm').value.trim();

    if (!username || !password || !confirm) {
        showMessage('Please fill in all fields.', 'error');
        return;
    }

    if (password.length < 4) {
        showMessage('Password should be at least 4 characters.', 'error');
        return;
    }

    if (password !== confirm) {
        showMessage('Passwords do not match.', 'error');
        return;
    }

    const users = getUsers();
    const exists = users.some(user => user.username.toLowerCase() === username.toLowerCase());

    if (exists) {
        showMessage('This username is already taken.', 'error');
        return;
    }

    users.push({
        username,
        password,
        createdAt: new Date().toISOString()
    });

    saveUsers(users);
    showMessage('Registration successful! Redirecting to login...', 'success');

    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1200);
}

function handleLogin(event) {
    event.preventDefault();

    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    if (!username || !password) {
        showMessage('Please fill in both fields.', 'error');
        return;
    }

    const users = getUsers();
    const user = users.find(u => u.username.toLowerCase() === username.toLowerCase());

    if (!user || user.password !== password) {
        showMessage('Invalid username or password.', 'error');
        return;
    }

    localStorage.setItem(CURRENT_USER_KEY, username);
    showMessage('Login successful! Redirecting to notes...', 'success');

    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

if (registerForm) {
    registerForm.addEventListener('submit', handleRegister);
}

if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
}
