/* ============================================
   PeerPulse - Give Feedback Module
   Handles anonymous feedback submission
   ============================================ */

const Feedback = {
    /**
     * Render the give feedback page
     */
    render() {
        const groups = Storage.getGroupsForStudent(CURRENT_USER.id);

        return `
            <div class="feedback-page">
                <h1 class="section-title">Anonymous Feedback <i class="bi bi-shield-check" style="color: var(--accent);"></i></h1>
                <p class="section-subtitle">Provide constructive feedback to your teammates</p>

                <!-- Anonymous Notice -->
                <div class="anonymous-notice">
                    <i class="bi bi-incognito"></i>
                    <p><strong>Your feedback is completely anonymous.</strong> Group members will see your ratings and comments, but will not know who submitted them.</p>
                </div>

                <!-- Feedback Form -->
                <div class="feedback-form">
                    <!-- Group & Teammate Selection -->
                    <div class="feedback-form-row">
                        <div>
                            <label class="form-label fw-semibold">Select Group</label>
                            <select class="form-select" id="feedbackGroup" onchange="Feedback.onGroupChange()">
                                <option value="">Choose a group...</option>
                                ${groups.map(g => `<option value="${g.id}">${g.name}</option>`).join('')}
                            </select>
                        </div>
                        <div>
                            <label class="form-label fw-semibold">Select Teammate</label>
                            <select class="form-select" id="feedbackTeammate" disabled>
                                <option value="">Choose a teammate...</option>
                            </select>
                        </div>
                    </div>

                    <!-- Ratings -->
                    <div class="rating-section">
                        <h6>Ratings</h6>
                        <div class="rating-item">
                            <div class="rating-item-header">
                                <span class="rating-item-label">Teamwork & Collaboration</span>
                                <span class="rating-item-value" id="teamworkValue">3</span>
                            </div>
                            <input type="range" min="1" max="5" value="3" id="teamworkSlider"
                                oninput="Feedback.updateSliderValue('teamwork')">
                        </div>
                        <div class="rating-item">
                            <div class="rating-item-header">
                                <span class="rating-item-label">Communication</span>
                                <span class="rating-item-value" id="communicationValue">3</span>
                            </div>
                            <input type="range" min="1" max="5" value="3" id="communicationSlider"
                                oninput="Feedback.updateSliderValue('communication')">
                        </div>
                        <div class="rating-item">
                            <div class="rating-item-header">
                                <span class="rating-item-label">Responsibility & Reliability</span>
                                <span class="rating-item-value" id="responsibilityValue">3</span>
                            </div>
                            <input type="range" min="1" max="5" value="3" id="responsibilitySlider"
                                oninput="Feedback.updateSliderValue('responsibility')">
                        </div>
                    </div>

                    <!-- Comment -->
                    <div class="comment-section">
                        <label>Anonymous Comment (Optional)</label>
                        <textarea class="form-control" id="feedbackComment" rows="3"
                            placeholder="Share your thoughts about this team member..."></textarea>
                    </div>

                    <!-- Submit -->
                    <button class="btn btn-primary-custom submit-feedback-btn" onclick="Feedback.submit()">
                        <i class="bi bi-send me-2"></i>Submit Feedback
                    </button>
                </div>
            </div>
        `;
    },

    /**
     * Handle group selection change
     */
    onGroupChange() {
        const groupId = document.getElementById('feedbackGroup').value;
        const teammateSelect = document.getElementById('feedbackTeammate');

        if (!groupId) {
            teammateSelect.disabled = true;
            teammateSelect.innerHTML = '<option value="">Choose a teammate...</option>';
            return;
        }

        const group = Utils.getGroupById(groupId);
        if (!group) return;

        // Filter out current user from members
        const teammates = group.members
            .filter(id => id !== CURRENT_USER.id)
            .map(id => Utils.getUserById(id))
            .filter(Boolean);

        teammateSelect.disabled = false;
        teammateSelect.innerHTML = `
            <option value="">Choose a teammate...</option>
            ${teammates.map(t => `<option value="${t.id}">${t.name}</option>`).join('')}
        `;
    },

    /**
     * Update slider display value
     */
    updateSliderValue(type) {
        const slider = document.getElementById(`${type}Slider`);
        const display = document.getElementById(`${type}Value`);
        display.textContent = slider.value;
    },

    /**
     * Submit feedback
     */
    submit() {
        const groupId = document.getElementById('feedbackGroup').value;
        const teammateId = document.getElementById('feedbackTeammate').value;
        const teamwork = parseInt(document.getElementById('teamworkSlider').value);
        const communication = parseInt(document.getElementById('communicationSlider').value);
        const responsibility = parseInt(document.getElementById('responsibilitySlider').value);
        const comment = document.getElementById('feedbackComment').value.trim();

        // Validation
        if (!groupId) {
            Utils.showToast('Please select a group.', 'error');
            return;
        }
        if (!teammateId) {
            Utils.showToast('Please select a teammate.', 'error');
            return;
        }

        // Create feedback object
        const feedback = {
            id: Utils.generateId('FB'),
            fromId: CURRENT_USER.id,
            toId: teammateId,
            groupId: groupId,
            teamwork,
            communication,
            responsibility,
            comment: comment || '',
            timestamp: new Date().toISOString()
        };

        // Save (add or update)
        Storage.addOrUpdateFeedback(feedback);

        // Reset form
        document.getElementById('feedbackGroup').value = '';
        document.getElementById('feedbackTeammate').value = '';
        document.getElementById('feedbackTeammate').disabled = true;
        document.getElementById('feedbackTeammate').innerHTML = '<option value="">Choose a teammate...</option>';
        document.getElementById('teamworkSlider').value = 3;
        document.getElementById('communicationSlider').value = 3;
        document.getElementById('responsibilitySlider').value = 3;
        document.getElementById('teamworkValue').textContent = '3';
        document.getElementById('communicationValue').textContent = '3';
        document.getElementById('responsibilityValue').textContent = '3';
        document.getElementById('feedbackComment').value = '';

        Utils.showToast('Feedback submitted successfully!', 'success');
    }
};
