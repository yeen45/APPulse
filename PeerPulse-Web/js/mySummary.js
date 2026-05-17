/* ============================================
   PeerPulse - My Feedback Module
   Shows the logged-in user's own feedback summary
   ============================================ */

const MySummary = {
    /**
     * Render the My Feedback page
     */
    render() {
        const receivedFeedback = Storage.getFeedbackForStudent(CURRENT_USER.id);

        if (receivedFeedback.length === 0) {
            return `
                <div class="my-summary-page">
                    <h1 class="section-title">My Feedback <i class="bi bi-person-check-fill" style="color: var(--primary);"></i></h1>
                    <p class="section-subtitle">Your personal feedback summary</p>
                    <div class="no-data">
                        <i class="bi bi-inbox"></i>
                        <p>No feedback received yet.</p>
                    </div>
                </div>
            `;
        }

        // Calculate averages
        const avgTeamwork = parseFloat(Utils.average(receivedFeedback.map(f => f.teamwork)));
        const avgCommunication = parseFloat(Utils.average(receivedFeedback.map(f => f.communication)));
        const avgResponsibility = parseFloat(Utils.average(receivedFeedback.map(f => f.responsibility)));
        const overallAvg = ((avgTeamwork + avgCommunication + avgResponsibility) / 3).toFixed(1);

        // Get strengths and improvements
        const strengths = Utils.getStrengths(avgTeamwork, avgCommunication, avgResponsibility);
        const improvements = Utils.getImprovements(avgTeamwork, avgCommunication, avgResponsibility);

        // Get comments
        const comments = receivedFeedback.filter(f => f.comment && f.comment.trim() !== '').map(f => f.comment);

        return `
            <div class="my-summary-page">
                <h1 class="section-title">My Feedback <i class="bi bi-person-check-fill" style="color: var(--primary);"></i></h1>
                <p class="section-subtitle">Your personal feedback summary</p>

                <div class="my-summary-grid">
                    <!-- Ratings Column -->
                    <div class="card-custom">
                        <h6 style="font-weight: 700; margin-bottom: 20px;">
                            <i class="bi bi-bar-chart-line-fill me-2" style="color: var(--primary);"></i>Ratings Overview
                        </h6>

                        <div class="my-summary-overall">
                            <span class="my-summary-overall-label">Overall Average</span>
                            <span class="my-summary-overall-value">${overallAvg}</span>
                        </div>

                        <div class="my-summary-bar">
                            <div class="my-summary-bar-header">
                                <span>Teamwork & Collaboration</span>
                                <span style="color: #6C63FF; font-weight: 600;">${avgTeamwork}</span>
                            </div>
                            <div class="my-summary-bar-track">
                                <div class="my-summary-bar-fill" style="width: ${(avgTeamwork / 5) * 100}%; background: #6C63FF;"></div>
                            </div>
                        </div>
                        <div class="my-summary-bar">
                            <div class="my-summary-bar-header">
                                <span>Communication</span>
                                <span style="color: #4ECDC4; font-weight: 600;">${avgCommunication}</span>
                            </div>
                            <div class="my-summary-bar-track">
                                <div class="my-summary-bar-fill" style="width: ${(avgCommunication / 5) * 100}%; background: #4ECDC4;"></div>
                            </div>
                        </div>
                        <div class="my-summary-bar">
                            <div class="my-summary-bar-header">
                                <span>Responsibility & Reliability</span>
                                <span style="color: #FF6B6B; font-weight: 600;">${avgResponsibility}</span>
                            </div>
                            <div class="my-summary-bar-track">
                                <div class="my-summary-bar-fill" style="width: ${(avgResponsibility / 5) * 100}%; background: #FF6B6B;"></div>
                            </div>
                        </div>
                    </div>

                    <!-- Insights Column -->
                    <div>
                        <!-- Strengths -->
                        <div class="card-custom" style="margin-bottom: 16px;">
                            <h6 style="font-weight: 700; margin-bottom: 12px;">
                                <i class="bi bi-trophy-fill me-2" style="color: var(--warning);"></i>Common Strengths
                            </h6>
                            <div class="my-summary-tags">
                                ${strengths.map(s => `<span class="tag tag-success">${s}</span>`).join('')}
                            </div>
                        </div>

                        <!-- Areas to Improve -->
                        <div class="card-custom" style="margin-bottom: 16px;">
                            <h6 style="font-weight: 700; margin-bottom: 12px;">
                                <i class="bi bi-bullseye me-2" style="color: var(--secondary);"></i>Areas to Improve
                            </h6>
                            <div class="my-summary-tags">
                                ${improvements.map(i => `<span class="tag tag-warning">${i}</span>`).join('')}
                            </div>
                        </div>

                        <!-- Comments -->
                        <div class="card-custom">
                            <h6 style="font-weight: 700; margin-bottom: 12px;">
                                <i class="bi bi-chat-quote-fill me-2" style="color: var(--primary);"></i>Anonymous Comments
                            </h6>
                            ${comments.length > 0
                                ? comments.map(c => `<div class="my-summary-comment">"${c}"</div>`).join('')
                                : '<p style="color: var(--gray-400); font-size: 0.9rem;">No comments yet.</p>'
                            }
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
};
