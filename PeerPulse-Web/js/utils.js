/* ============================================
   PeerPulse - Utility Functions
   ============================================ */

const Utils = {
    /**
     * Get user object by ID
     */
    getUserById(userId) {
        const users = Storage.getUsers();
        return users.find(u => u.id === userId) || null;
    },

    /**
     * Get group object by ID
     */
    getGroupById(groupId) {
        const groups = Storage.getGroups();
        return groups.find(g => g.id === groupId) || null;
    },

    /**
     * Generate initials from a name
     */
    getInitials(name) {
        return name.split(' ').map(n => n[0]).join('').toUpperCase();
    },

    /**
     * Generate a unique ID
     */
    generateId(prefix = 'ID') {
        return `${prefix}${Date.now().toString(36)}${Math.random().toString(36).substr(2, 5)}`.toUpperCase();
    },

    /**
     * Calculate average of an array of numbers
     */
    average(numbers) {
        if (numbers.length === 0) return 0;
        const sum = numbers.reduce((a, b) => a + b, 0);
        return (sum / numbers.length).toFixed(1);
    },

    /**
     * Show a toast notification
     */
    showToast(message, type = 'success') {
        const container = document.getElementById('toastContainer');
        const icons = {
            success: 'bi-check-circle-fill',
            error: 'bi-exclamation-circle-fill',
            info: 'bi-info-circle-fill',
            warning: 'bi-exclamation-triangle-fill'
        };
        const colors = {
            success: '#10B981',
            error: '#EF4444',
            info: '#3B82F6',
            warning: '#F59E0B'
        };

        const toastEl = document.createElement('div');
        toastEl.className = 'toast toast-custom show';
        toastEl.setAttribute('role', 'alert');
        toastEl.innerHTML = `
            <div class="toast-body">
                <i class="bi ${icons[type]}" style="color: ${colors[type]}; font-size: 1.2rem;"></i>
                <span>${message}</span>
            </div>
        `;

        container.appendChild(toastEl);

        // Auto-remove after 3 seconds
        setTimeout(() => {
            toastEl.classList.remove('show');
            setTimeout(() => toastEl.remove(), 300);
        }, 3000);
    },

    /**
     * Format timestamp to readable date
     */
    formatDate(timestamp) {
        const date = new Date(timestamp);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    },

    /**
     * Get avatar colors array for consistent coloring
     */
    getAvatarColors() {
        return ['#6C63FF', '#4ECDC4', '#FF6B6B', '#F59E0B', '#10B981', '#8B5CF6', '#EC4899', '#06B6D4'];
    },

    /**
     * Determine strengths based on ratings
     */
    getStrengths(avgTeamwork, avgCommunication, avgResponsibility) {
        const strengths = [];
        if (avgTeamwork >= 4) strengths.push('Great Teamwork');
        if (avgCommunication >= 4) strengths.push('Excellent Communication');
        if (avgResponsibility >= 4) strengths.push('Highly Responsible');
        if (avgTeamwork >= 4.5) strengths.push('Supportive');
        if (avgResponsibility >= 4.5) strengths.push('Dependable');
        if (avgCommunication >= 4.5) strengths.push('Clear Communicator');
        return strengths.length > 0 ? strengths : ['Developing Skills'];
    },

    /**
     * Determine areas to improve based on ratings
     */
    getImprovements(avgTeamwork, avgCommunication, avgResponsibility) {
        const improvements = [];
        if (avgResponsibility < 4) improvements.push('Time Management');
        if (avgTeamwork < 4) improvements.push('More Participation');
        if (avgCommunication < 4) improvements.push('Communication Skills');
        if (avgResponsibility < 3.5) improvements.push('Meeting Deadlines');
        if (avgTeamwork < 3.5) improvements.push('Team Collaboration');
        return improvements.length > 0 ? improvements : ['Keep Up the Good Work!'];
    },

    /**
     * Get pending feedback count for current user
     * (teammates in groups that haven't received feedback yet)
     */
    getPendingFeedbackCount() {
        const groups = Storage.getGroupsForStudent(CURRENT_USER.id);
        const givenFeedback = Storage.getFeedbackByStudent(CURRENT_USER.id);
        let pending = 0;

        groups.forEach(group => {
            group.members.forEach(memberId => {
                if (memberId !== CURRENT_USER.id) {
                    const hasGiven = givenFeedback.some(
                        f => f.toId === memberId && f.groupId === group.id
                    );
                    if (!hasGiven) pending++;
                }
            });
        });

        return pending;
    }
};
