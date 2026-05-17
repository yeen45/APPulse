/* ============================================
   PeerPulse - Groups Module
   Handles group management functionality
   ============================================ */

const Groups = {
    /**
     * Render the groups page
     */
    render() {
        const groups = Storage.getGroupsForStudent(CURRENT_USER.id);

        return `
            <div class="groups-page">
                <h1 class="section-title">Group Management 👥</h1>
                <p class="section-subtitle">Manage your project groups and view members</p>

                <!-- Action Buttons -->
                <div class="group-actions">
                    <button class="btn btn-primary-custom" data-bs-toggle="modal" data-bs-target="#createGroupModal">
                        <i class="bi bi-plus-circle me-2"></i>Create New Group
                    </button>
                    <button class="btn btn-outline-custom" data-bs-toggle="modal" data-bs-target="#joinGroupModal">
                        <i class="bi bi-box-arrow-in-right me-2"></i>Join with Code
                    </button>
                </div>

                <!-- Groups Grid -->
                <div class="groups-grid">
                    ${groups.map(group => this.renderGroupCard(group)).join('')}
                </div>
            </div>
        `;
    },

    /**
     * Render a single group card
     */
    renderGroupCard(group) {
        const members = group.members.map(id => Utils.getUserById(id)).filter(Boolean);

        return `
            <div class="group-card">
                <span class="group-card-code">${group.code}</span>
                <h5 class="group-card-name">${group.name}</h5>
                <p class="group-card-subject">${group.subject}</p>
                <p class="group-card-members">${members.length} members</p>
                <div class="avatar-group mb-3">
                    ${members.slice(0, 4).map(m => `
                        <span class="avatar-sm" style="background: ${m.color};" title="${m.name}">${m.avatar}</span>
                    `).join('')}
                    ${members.length > 4 ? `<span class="avatar-sm" style="background: var(--gray-400);">+${members.length - 4}</span>` : ''}
                </div>
                <div class="group-card-footer">
                    <span>Members:</span>
                    <button class="view-members-btn" onclick="Groups.showMembers('${group.id}')">View All</button>
                </div>
            </div>
        `;
    },

    /**
     * Show members modal for a group
     */
    showMembers(groupId) {
        const group = Utils.getGroupById(groupId);
        if (!group) return;

        const members = group.members.map(id => Utils.getUserById(id)).filter(Boolean);
        const modalBody = document.getElementById('membersListBody');

        modalBody.innerHTML = `
            <h6 class="mb-3" style="font-weight: 700;">${group.name}</h6>
            <p class="text-muted mb-3" style="font-size: 0.85rem;">Code: ${group.code} • Subject: ${group.subject}</p>
            ${members.map(m => `
                <div class="member-list-item">
                    <span class="avatar-md" style="background: ${m.color};">${m.avatar}</span>
                    <div class="member-info">
                        <div class="member-name">${m.name}</div>
                        <div class="member-id">${m.id}</div>
                    </div>
                </div>
            `).join('')}
        `;

        const modal = new bootstrap.Modal(document.getElementById('viewMembersModal'));
        modal.show();
    },

    /**
     * Initialize group page event listeners
     */
    initEvents() {
        // Create Group
        const createBtn = document.getElementById('createGroupBtn');
        if (createBtn) {
            createBtn.onclick = () => this.createGroup();
        }

        // Join Group
        const joinBtn = document.getElementById('joinGroupBtn');
        if (joinBtn) {
            joinBtn.onclick = () => this.joinGroup();
        }

        // Populate member checkboxes in create modal
        this.populateMemberCheckboxes();
    },

    /**
     * Populate member checkboxes in the create group modal
     */
    populateMemberCheckboxes() {
        const container = document.getElementById('memberCheckboxes');
        if (!container) return;

        const users = Storage.getUsers();
        container.innerHTML = users.map(user => `
            <div class="form-check">
                <input class="form-check-input" type="checkbox" value="${user.id}" id="member_${user.id}"
                    ${user.id === CURRENT_USER.id ? 'checked disabled' : ''}>
                <label class="form-check-label" for="member_${user.id}">
                    ${user.name} (${user.id})
                </label>
            </div>
        `).join('');
    },

    /**
     * Create a new group
     */
    createGroup() {
        const name = document.getElementById('groupName').value.trim();
        const subject = document.getElementById('groupSubject').value.trim();
        const code = document.getElementById('groupCode').value.trim();

        // Validation
        if (!name || !subject || !code) {
            Utils.showToast('Please fill in all fields.', 'error');
            return;
        }

        // Check if code already exists
        const existingGroups = Storage.getGroups();
        if (existingGroups.some(g => g.code.toLowerCase() === code.toLowerCase())) {
            Utils.showToast('Group code already exists. Choose a different one.', 'error');
            return;
        }

        // Get selected members
        const checkboxes = document.querySelectorAll('#memberCheckboxes .form-check-input:checked');
        const members = Array.from(checkboxes).map(cb => cb.value);

        if (members.length < 2) {
            Utils.showToast('Please select at least 2 members.', 'error');
            return;
        }

        // Create group
        const newGroup = {
            id: Utils.generateId('GRP'),
            name,
            subject,
            code: code.toUpperCase(),
            members
        };

        Storage.addGroup(newGroup);

        // Close modal and refresh
        const modal = bootstrap.Modal.getInstance(document.getElementById('createGroupModal'));
        modal.hide();

        // Reset form
        document.getElementById('createGroupForm').reset();

        Utils.showToast('Group created successfully!', 'success');
        App.navigate('groups');
    },

    /**
     * Join a group using a code
     */
    joinGroup() {
        const code = document.getElementById('joinCode').value.trim().toUpperCase();

        if (!code) {
            Utils.showToast('Please enter a group code.', 'error');
            return;
        }

        const groups = Storage.getGroups();
        const group = groups.find(g => g.code.toUpperCase() === code);

        if (!group) {
            Utils.showToast('Group not found. Check the code and try again.', 'error');
            return;
        }

        if (group.members.includes(CURRENT_USER.id)) {
            Utils.showToast('You are already a member of this group.', 'info');
            return;
        }

        // Add current user to group
        group.members.push(CURRENT_USER.id);
        Storage.saveGroups(groups);

        // Close modal and refresh
        const modal = bootstrap.Modal.getInstance(document.getElementById('joinGroupModal'));
        modal.hide();

        document.getElementById('joinGroupForm').reset();

        Utils.showToast(`Joined "${group.name}" successfully!`, 'success');
        App.navigate('groups');
    }
};
