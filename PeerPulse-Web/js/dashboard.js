/* ============================================
   PeerPulse - Dashboard Module
   Renders the main dashboard view
   ============================================ */

const Dashboard = {
    /**
     * Render the dashboard page
     */
    render() {
        const groups = Storage.getGroupsForStudent(CURRENT_USER.id);
        const givenFeedback = Storage.getFeedbackByStudent(CURRENT_USER.id);
        const receivedFeedback = Storage.getFeedbackForStudent(CURRENT_USER.id);
        const pendingCount = Utils.getPendingFeedbackCount();

        // Calculate average rating received
        let avgRating = 0;
        if (receivedFeedback.length > 0) {
            const allRatings = receivedFeedback.map(f => (f.teamwork + f.communication + f.responsibility) / 3);
            avgRating = Utils.average(allRatings);
        }

        // Build recent activity
        const recentActivity = this.getRecentActivity(givenFeedback, receivedFeedback);

        return `
            <div class="dashboard-page">
                <!-- Welcome Section -->
                <div class="welcome-section">
                    <h1>Welcome back, <span>${CURRENT_USER.name.split(' ')[0]}</span> 👋</h1>
                    <p>Here's your peer feedback overview</p>
                </div>

                <!-- Stat Cards -->
                <div class="stat-cards">
                    <div class="stat-card">
                        <div class="stat-card-icon purple">
                            <i class="bi bi-people-fill"></i>
                        </div>
                        <div class="stat-card-value">${groups.length}</div>
                        <div class="stat-card-label">Total Groups</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-card-icon red">
                            <i class="bi bi-clock-fill"></i>
                        </div>
                        <div class="stat-card-value">${pendingCount}</div>
                        <div class="stat-card-label">Pending Feedback</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-card-icon green">
                            <i class="bi bi-check-circle-fill"></i>
                        </div>
                        <div class="stat-card-value">${givenFeedback.length}</div>
                        <div class="stat-card-label">Submitted Feedback</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-card-icon orange">
                            <i class="bi bi-star-fill"></i>
                        </div>
                        <div class="stat-card-value">${avgRating}</div>
                        <div class="stat-card-label">Your Average Rating</div>
                    </div>
                </div>

                <!-- Bottom Section -->
                <div class="dashboard-bottom">
                    <!-- Recent Activity -->
                    <div class="card-custom">
                        <h6 style="font-weight: 700; margin-bottom: 16px;">
                            <i class="bi bi-activity me-2" style="color: var(--primary);"></i>Recent Activity
                        </h6>
                        <ul class="activity-list">
                            ${recentActivity}
                        </ul>
                    </div>

                    <!-- Quick Actions -->
                    <div class="card-custom">
                        <h6 style="font-weight: 700; margin-bottom: 16px;">
                            <i class="bi bi-lightning-fill me-2" style="color: var(--warning);"></i>Quick Actions
                        </h6>
                        <div class="quick-actions">
                            <button class="quick-action-btn primary" onclick="App.navigate('feedback')">
                                <i class="bi bi-pencil-square"></i> Give Feedback
                            </button>
                            <button class="quick-action-btn outline" onclick="App.navigate('summary')">
                                <i class="bi bi-eye"></i> View Summary
                            </button>
                            <button class="quick-action-btn outline" onclick="App.navigate('groups')">
                                <i class="bi bi-plus-circle"></i> Manage Groups
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Build recent activity list HTML
     */
    getRecentActivity(given, received) {
        const activities = [];

        // Add received feedback as activities
        received.forEach(f => {
            const group = Utils.getGroupById(f.groupId);
            const avg = ((f.teamwork + f.communication + f.responsibility) / 3).toFixed(1);
            activities.push({
                type: 'received',
                text: 'You received feedback',
                detail: `in ${group ? group.name : 'Unknown Group'} • Avg Rating: ${avg}/5`,
                timestamp: f.timestamp
            });
        });

        // Add given feedback as activities
        given.forEach(f => {
            const toUser = Utils.getUserById(f.toId);
            activities.push({
                type: 'given',
                text: `You gave feedback to ${toUser ? toUser.name : 'Unknown'}`,
                detail: `on ${Utils.formatDate(f.timestamp)}`,
                timestamp: f.timestamp
            });
        });

        // Sort by timestamp descending and take top 6
        activities.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        const topActivities = activities.slice(0, 6);

        if (topActivities.length === 0) {
            return '<li class="activity-item"><span style="color: var(--gray-400);">No recent activity</span></li>';
        }

        return topActivities.map(a => `
            <li class="activity-item">
                <div class="activity-icon ${a.type}">
                    <i class="bi ${a.type === 'received' ? 'bi-arrow-down-circle-fill' : 'bi-arrow-up-circle-fill'}"></i>
                </div>
                <div class="activity-text">
                    <strong>${a.text}</strong>
                    <p>${a.detail}</p>
                </div>
            </li>
        `).join('');
    }
};
