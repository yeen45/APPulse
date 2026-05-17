/* ============================================
   PeerPulse - Authentication Module
   Handles login/logout and session management
   ============================================ */

const Auth = {
    STORAGE_KEY: 'peerpulse_auth',

    /**
     * Get the active storage (localStorage if remembered, sessionStorage otherwise)
     */
    getStorage() {
        // If session exists in localStorage, user chose "Remember me"
        if (localStorage.getItem(this.STORAGE_KEY)) {
            return localStorage;
        }
        return sessionStorage;
    },

    /**
     * Check if user is currently logged in
     */
    isLoggedIn() {
        const session = localStorage.getItem(this.STORAGE_KEY);
        if (!session) return false;
        try {
            const data = JSON.parse(session);
            // If "Remember me" was NOT checked, don't persist across refreshes
            if (!data.rememberMe) {
                localStorage.removeItem(this.STORAGE_KEY);
                return false;
            }
            return data.loggedIn === true;
        } catch {
            return false;
        }
    },

    /**
     * Attempt login by matching credentials against MOCK_USERS in data/users.js
     * @returns {boolean} true if login successful
     */
    login(studentId, password, rememberMe) {
        const user = MOCK_USERS.find(u => u.id === studentId && u.password === password);
        if (user) {
            const session = {
                loggedIn: true,
                rememberMe: rememberMe,
                studentId: user.id,
                userName: user.name,
                timestamp: Date.now()
            };
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(session));
            this.setCurrentUser(user);
            return true;
        }
        return false;
    },

    /**
     * Log out the current user
     */
    logout() {
        localStorage.removeItem(this.STORAGE_KEY);
        // Clear form fields
        const studentIdInput = document.getElementById('loginStudentId');
        const passwordInput = document.getElementById('loginPassword');
        const errorEl = document.getElementById('loginError');
        if (studentIdInput) studentIdInput.value = '';
        if (passwordInput) passwordInput.value = '';
        if (errorEl) errorEl.classList.remove('show');
        this.showLoginPage();
    },

    /**
     * Show the login page and hide the app
     */
    showLoginPage() {
        const loginPage = document.getElementById('loginPage');
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.querySelector('.main-content');
        const overlay = document.getElementById('sidebarOverlay');

        if (loginPage) loginPage.classList.remove('hidden');
        if (sidebar) sidebar.style.display = 'none';
        if (mainContent) mainContent.style.display = 'none';
        if (overlay) overlay.style.display = 'none';
    },

    /**
     * Show the app and hide the login page
     */
    showApp() {
        const loginPage = document.getElementById('loginPage');
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.querySelector('.main-content');

        if (loginPage) loginPage.classList.add('hidden');
        if (sidebar) sidebar.style.display = '';
        if (mainContent) mainContent.style.display = '';
    },

    /**
     * Initialize login form event listeners
     */
    initLoginForm() {
        const form = document.getElementById('loginForm');
        const errorEl = document.getElementById('loginError');

        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const studentId = document.getElementById('loginStudentId').value.trim();
                const password = document.getElementById('loginPassword').value;
                const rememberMe = document.getElementById('rememberMe').checked;

                if (this.login(studentId, password, rememberMe)) {
                    // Hide error if visible
                    if (errorEl) errorEl.classList.remove('show');
                    // Show app
                    this.showApp();
                    // Initialize the app
                    App.init();
                    // Show success toast
                    Utils.showToast('Login successful', 'success');
                } else {
                    // Show inline error
                    if (errorEl) errorEl.classList.add('show');
                }
            });
        }

        // Password show/hide toggle
        const toggleBtn = document.getElementById('passwordToggle');
        const passwordInput = document.getElementById('loginPassword');
        if (toggleBtn && passwordInput) {
            toggleBtn.addEventListener('click', () => {
                const icon = toggleBtn.querySelector('i');
                if (passwordInput.type === 'password') {
                    passwordInput.type = 'text';
                    icon.classList.remove('bi-eye');
                    icon.classList.add('bi-eye-slash');
                } else {
                    passwordInput.type = 'password';
                    icon.classList.remove('bi-eye-slash');
                    icon.classList.add('bi-eye');
                }
            });
        }
    },

    /**
     * Set CURRENT_USER and update navbar display
     */
    setCurrentUser(user) {
        CURRENT_USER = user;
        // Update navbar with logged-in user info
        const navAvatar = document.getElementById('navAvatar');
        const navUserName = document.getElementById('navUserName');
        const navUserId = document.getElementById('navUserId');
        if (navAvatar) navAvatar.textContent = user.avatar;
        if (navUserName) navUserName.textContent = user.name;
        if (navUserId) navUserId.textContent = user.id;
    },

    /**
     * Restore CURRENT_USER from stored session
     */
    restoreCurrentUser() {
        const session = localStorage.getItem(this.STORAGE_KEY);
        if (session) {
            try {
                const data = JSON.parse(session);
                const user = MOCK_USERS.find(u => u.id === data.studentId);
                if (user) {
                    this.setCurrentUser(user);
                }
            } catch {
                // ignore
            }
        }
    },

    /**
     * Check auth state on page load and route accordingly
     */
    checkAuth() {
        if (this.isLoggedIn()) {
            this.restoreCurrentUser();
            this.showApp();
            App.init();
        } else {
            this.showLoginPage();
        }
    }
};
