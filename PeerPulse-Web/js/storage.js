/* ============================================
   PeerPulse - LocalStorage Service
   Handles all data persistence operations
   ============================================ */

const Storage = {
    KEYS: {
        GROUPS: 'peerpulse_groups',
        FEEDBACK: 'peerpulse_feedback',
        USERS: 'peerpulse_users'
    },

    /**
     * Initialize storage with mock data if empty
     */
    init() {
        if (!localStorage.getItem(this.KEYS.GROUPS)) {
            localStorage.setItem(this.KEYS.GROUPS, JSON.stringify(MOCK_GROUPS));
        }
        if (!localStorage.getItem(this.KEYS.FEEDBACK)) {
            localStorage.setItem(this.KEYS.FEEDBACK, JSON.stringify(MOCK_FEEDBACK));
        }
        if (!localStorage.getItem(this.KEYS.USERS)) {
            localStorage.setItem(this.KEYS.USERS, JSON.stringify(MOCK_USERS));
        }
    },

    /**
     * Get all groups from storage
     */
    getGroups() {
        const data = localStorage.getItem(this.KEYS.GROUPS);
        return data ? JSON.parse(data) : [];
    },

    /**
     * Save groups to storage
     */
    saveGroups(groups) {
        localStorage.setItem(this.KEYS.GROUPS, JSON.stringify(groups));
    },

    /**
     * Add a new group
     */
    addGroup(group) {
        const groups = this.getGroups();
        groups.push(group);
        this.saveGroups(groups);
        return group;
    },

    /**
     * Get all feedback from storage
     */
    getFeedback() {
        const data = localStorage.getItem(this.KEYS.FEEDBACK);
        return data ? JSON.parse(data) : [];
    },

    /**
     * Save feedback to storage
     */
    saveFeedback(feedbackList) {
        localStorage.setItem(this.KEYS.FEEDBACK, JSON.stringify(feedbackList));
    },

    /**
     * Add or update feedback
     * If feedback exists for same from/to/group, update it
     */
    addOrUpdateFeedback(feedback) {
        const allFeedback = this.getFeedback();
        const existingIndex = allFeedback.findIndex(
            f => f.fromId === feedback.fromId &&
                 f.toId === feedback.toId &&
                 f.groupId === feedback.groupId
        );

        if (existingIndex !== -1) {
            // Update existing feedback
            allFeedback[existingIndex] = { ...allFeedback[existingIndex], ...feedback };
        } else {
            // Add new feedback
            allFeedback.push(feedback);
        }

        this.saveFeedback(allFeedback);
        return feedback;
    },

    /**
     * Get feedback for a specific student (received)
     */
    getFeedbackForStudent(studentId) {
        return this.getFeedback().filter(f => f.toId === studentId);
    },

    /**
     * Get feedback given by a specific student
     */
    getFeedbackByStudent(studentId) {
        return this.getFeedback().filter(f => f.fromId === studentId);
    },

    /**
     * Get groups for a specific student
     */
    getGroupsForStudent(studentId) {
        return this.getGroups().filter(g => g.members.includes(studentId));
    },

    /**
     * Get all users
     */
    getUsers() {
        const data = localStorage.getItem(this.KEYS.USERS);
        return data ? JSON.parse(data) : [];
    },

    /**
     * Reset all data to mock defaults
     */
    reset() {
        localStorage.removeItem(this.KEYS.GROUPS);
        localStorage.removeItem(this.KEYS.FEEDBACK);
        localStorage.removeItem(this.KEYS.USERS);
        this.init();
    }
};
