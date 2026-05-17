/* ============================================
   PeerPulse - Feedback Summary Module
   Displays aggregated feedback insights
   ============================================ */

const Summary = {
    /**
     * Render the summary page
     */
    render() {
        const users = Storage.getUsers().filter(u => u.id !== CURRENT_USER.id);
        const defaultUser = users.length > 0 ? users[0] : null;

        return `
            <div class="summary-page">
                <h1 class="section-title">Feedback Summary & Insights <i class="bi bi-graph-up-arrow" style="color: var(--primary);"></i></h1>
                <p class="section-subtitle">View aggregated feedback for each student</p>

                <!-- Student Selector -->
                <div class="student-selector">
                    <label>Select Student to View Summary</label>
                    <select class="form-select" id="summaryStudent" onchange="Summary.onStudentChange()">
                        ${users.map(u => `
                            <option value="${u.id}" ${defaultUser && u.id === defaultUser.id ? 'selected' : ''}>
                                ${u.name} (${u.id})
                            </option>
                        `).join('')}
                    </select>
                </div>

                <!-- Summary Content -->
                <div id="summaryContent">
                    ${defaultUser ? this.renderStudentSummary(defaultUser.id) : '<div class="no-data"><i class="bi bi-inbox"></i><p>No other students available.</p></div>'}
                </div>
            </div>
        `;
    },

    /**
     * Handle student selection change
     */
    onStudentChange() {
        const studentId = document.getElementById('summaryStudent').value;
        const container = document.getElementById('summaryContent');
        container.innerHTML = this.renderStudentSummary(studentId);
    },

    /**
     * Render summary for a specific student
     */
    renderStudentSummary(studentId) {
        const student = Utils.getUserById(studentId);
        if (!student) return '<div class="no-data"><i class="bi bi-person-x"></i><p>Student not found.</p></div>';

        const feedback = Storage.getFeedbackForStudent(studentId);

        if (feedback.length === 0) {
            return `
                <div class="no-data">
                    <i class="bi bi-inbox"></i>
                    <p>No feedback received yet for ${student.name}.</p>
                </div>
            `;
        }

        // Calculate averages
        const avgTeamwork = parseFloat(Utils.average(feedback.map(f => f.teamwork)));
        const avgCommunication = parseFloat(Utils.average(feedback.map(f => f.communication)));
        const avgResponsibility = parseFloat(Utils.average(feedback.map(f => f.responsibility)));
        const overallAvg = ((avgTeamwork + avgCommunication + avgResponsibility) / 3).toFixed(1);

        // Get strengths and improvements
        const strengths = Utils.getStrengths(avgTeamwork, avgCommunication, avgResponsibility);
        const improvements = Utils.getImprovements(avgTeamwork, avgCommunication, avgResponsibility);

        // Get student's groups
        const studentGroups = Storage.getGroupsForStudent(studentId);
        const groupNames = studentGroups.map(g => g.name).join(', ');

        // Get comments
        const comments = feedback.filter(f => f.comment && f.comment.trim() !== '').map(f => f.comment);

        return `
            <div class="summary-layout">
                <!-- Left Column: Profile & Ratings -->
                <div>
                    <div class="student-profile-card">
                        <div class="student-profile-header">
                            <span class="avatar-lg" style="background: ${student.color};">${student.avatar}</span>
                            <div class="student-profile-info">
                                <h5>${student.name}</h5>
                            </div>
                        </div>

                        <div class="average-ratings">
                            <h6>Average Ratings</h6>
                            ${this.renderRatingBar('Teamwork & Collaboration', avgTeamwork, '#6C63FF')}
                            ${this.renderRatingBar('Communication', avgCommunication, '#4ECDC4')}
                            ${this.renderRatingBar('Responsibility & Reliability', avgResponsibility, '#FF6B6B')}

                            <div class="overall-average">
                                <span>Overall Average</span>
                                <span class="overall-average-value">${overallAvg}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Right Column: Insights -->
                <div>
                    <!-- Strengths -->
                    <div class="insights-card">
                        <h6><i class="bi bi-trophy-fill" style="color: var(--warning);"></i> Common Strengths</h6>
                        <div>
                            ${strengths.map(s => `<span class="tag tag-success">${s}</span>`).join('')}
                        </div>
                    </div>

                    <!-- Areas to Improve -->
                    <div class="insights-card">
                        <h6><i class="bi bi-bullseye" style="color: var(--secondary);"></i> Areas to Improve</h6>
                        <div>
                            ${improvements.map(i => `<span class="tag tag-warning">${i}</span>`).join('')}
                        </div>
                    </div>

                    <!-- Feedback Comments -->
                    <div class="feedback-comments">
                        <h6><i class="bi bi-chat-quote-fill" style="color: var(--primary);"></i> Feedback Insights</h6>
                        ${comments.length > 0
                            ? comments.map(c => `<div class="comment-item">"${c}"</div>`).join('')
                            : '<p style="color: var(--gray-400); font-size: 0.9rem;">No comments yet.</p>'
                        }
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Render a single rating bar
     */
    renderRatingBar(label, value, color) {
        const percentage = (value / 5) * 100;
        return `
            <div class="rating-bar-item">
                <div class="rating-bar-header">
                    <span class="rating-bar-label">${label}</span>
                    <span class="rating-bar-value" style="color: ${color};">${value}</span>
                </div>
                <div class="rating-bar-track">
                    <div class="rating-bar-fill" style="width: ${percentage}%; background: ${color};"></div>
                </div>
            </div>
        `;
    }
};
