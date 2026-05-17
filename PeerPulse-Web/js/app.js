/* ============================================
   PeerPulse - Main Application Controller
   Handles navigation and app initialization
   ============================================ */

const App = {
    currentPage: 'dashboard',

    /**
     * Initialize the application
     */
    init() {
        // Initialize storage with mock data
        Storage.init();

        // Set up navigation
        this.setupNavigation();

        // Set up mobile sidebar toggle
        this.setupMobileMenu();

        // Render initial page
        this.navigate('dashboard');

        // Initialize group modal events
        Groups.initEvents();
    },

    /**
     * Set up sidebar navigation click handlers
     */
    setupNavigation() {
        const navLinks = document.querySelectorAll('.sidebar-nav .nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.getAttribute('data-page');
                this.navigate(page);
            });
        });
    },

    /**
     * Navigate to a specific page
     */
    navigate(page) {
        this.currentPage = page;

        // Update active nav link
        document.querySelectorAll('.sidebar-nav .nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === page) {
                link.classList.add('active');
            }
        });

        // Render page content
        const content = document.getElementById('pageContent');
        switch (page) {
            case 'dashboard':
                content.innerHTML = Dashboard.render();
                break;
            case 'groups':
                content.innerHTML = Groups.render();
                break;
            case 'feedback':
                content.innerHTML = Feedback.render();
                break;
            case 'myfeedback':
                content.innerHTML = MySummary.render();
                break;
            case 'summary':
                content.innerHTML = Summary.render();
                break;
            default:
                content.innerHTML = Dashboard.render();
        }

        // Close mobile sidebar after navigation
        this.closeMobileSidebar();

        // Scroll to top
        window.scrollTo(0, 0);
    },

    /**
     * Set up mobile menu toggle
     */
    setupMobileMenu() {
        const toggle = document.getElementById('mobileToggle');
        const overlay = document.getElementById('sidebarOverlay');

        if (toggle) {
            toggle.addEventListener('click', () => {
                document.getElementById('sidebar').classList.toggle('active');
                overlay.classList.toggle('active');
            });
        }

        if (overlay) {
            overlay.addEventListener('click', () => {
                this.closeMobileSidebar();
            });
        }
    },

    /**
     * Close mobile sidebar
     */
    closeMobileSidebar() {
        document.getElementById('sidebar').classList.remove('active');
        document.getElementById('sidebarOverlay').classList.remove('active');
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Set up login form listeners
    Auth.initLoginForm();

    // Set up logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            Auth.logout();
        });
    }

    // Check auth state and route accordingly
    Auth.checkAuth();
});
