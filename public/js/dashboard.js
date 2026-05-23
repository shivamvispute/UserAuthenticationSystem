// Dashboard Pages
const DashboardPages = {
    async renderDashboard() {
        const content = `
            ${renderHeader('Dashboard')}
            <div id="dashboardContent">
                <div class="stats-grid" id="statsGrid"></div>
                <div class="content-card">
                    <div class="content-card-header">
                        <h3 class="content-card-title">Recent Activity</h3>
                    </div>
                    <div id="recentActivity"></div>
                </div>
            </div>
        `;
        
        document.getElementById('mainContent').innerHTML = content;
        await this.loadDashboardData();
    },

    async loadDashboardData() {
        try {
            if (auth.isAdmin()) {
                const { stats, recentActivity } = await api.getDashboardStats();
                this.renderStats(stats);
                this.renderRecentActivity(recentActivity);
            } else {
                this.renderUserStats();
                const { logs } = await api.getActivityLogs();
                this.renderRecentActivity(logs.slice(0, 5));
            }
        } catch (error) {
            showToast(error.message, 'error');
        }
    },

    renderStats(stats) {
        const statsHtml = `
            <div class="stat-card">
                <div class="stat-header">
                    <div class="stat-icon primary"><i class="bi bi-people-fill"></i></div>
                </div>
                <div class="stat-value">${stats.totalUsers}</div>
                <div class="stat-label">Total Users</div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <div class="stat-icon success"><i class="bi bi-check-circle-fill"></i></div>
                </div>
                <div class="stat-value">${stats.activeUsers}</div>
                <div class="stat-label">Active Users</div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <div class="stat-icon warning"><i class="bi bi-person-plus-fill"></i></div>
                </div>
                <div class="stat-value">${stats.newUsers}</div>
                <div class="stat-label">New Users (30d)</div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <div class="stat-icon info"><i class="bi bi-shield-check"></i></div>
                </div>
                <div class="stat-value">${stats.verifiedUsers}</div>
                <div class="stat-label">Verified Users</div>
            </div>
        `;
        document.getElementById('statsGrid').innerHTML = statsHtml;
    },

    renderUserStats() {
        const user = auth.getUser();
        const statsHtml = `
            <div class="stat-card">
                <div class="stat-header">
                    <div class="stat-icon primary"><i class="bi bi-person-circle"></i></div>
                </div>
                <div class="stat-value">${user.firstName}</div>
                <div class="stat-label">Welcome!</div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <div class="stat-icon ${user.isEmailVerified ? 'success' : 'warning'}">
                        <i class="bi bi-${user.isEmailVerified ? 'check-circle' : 'exclamation-circle'}"></i>
                    </div>
                </div>
                <div class="stat-value">${user.isEmailVerified ? 'Verified' : 'Pending'}</div>
                <div class="stat-label">Email Status</div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <div class="stat-icon info"><i class="bi bi-shield-lock"></i></div>
                </div>
                <div class="stat-value">${user.twoFactorEnabled ? 'Enabled' : 'Disabled'}</div>
                <div class="stat-label">2FA Status</div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <div class="stat-icon success"><i class="bi bi-award"></i></div>
                </div>
                <div class="stat-value">${user.role}</div>
                <div class="stat-label">Your Role</div>
            </div>
        `;
        document.getElementById('statsGrid').innerHTML = statsHtml;
    },

    renderRecentActivity(activities) {
        const activityHtml = activities.map(activity => {
            const iconMap = {
                login: 'box-arrow-in-right',
                logout: 'box-arrow-right',
                register: 'person-plus',
                '2fa_enabled': 'shield-check',
                profile_update: 'pencil-square',
                default: 'activity'
            };
            const icon = iconMap[activity.action] || iconMap.default;
            
            return `
                <div class="activity-item">
                    <div class="activity-icon bg-light">
                        <i class="bi bi-${icon}"></i>
                    </div>
                    <div class="activity-content">
                        <div class="activity-title">${activity.description}</div>
                        <div class="activity-time">${formatRelativeTime(activity.createdAt)}</div>
                    </div>
                </div>
            `;
        }).join('');
        
        document.getElementById('recentActivity').innerHTML = activityHtml || '<p class="text-center text-muted">No recent activity</p>';
    },

    async renderProfile() {
        const content = `
            ${renderHeader('My Profile')}
            <div class="content-card">
                <form id="profileForm">
                    <div class="profile-image-container">
                        <div class="profile-image-placeholder" id="profileImageDisplay">
                            ${auth.getUserInitials()}
                        </div>
                    </div>
                    <div class="mb-3 text-center">
                        <input type="file" id="profileImageInput" accept="image/*" class="d-none">
                        <button type="button" class="btn btn-sm btn-outline-primary" onclick="document.getElementById('profileImageInput').click()">
                            <i class="bi bi-upload"></i> Upload Photo
                        </button>
                    </div>
                    <div class="row mb-3">
                        <div class="col-md-6">
                            <label class="form-label">First Name</label>
                            <input type="text" class="form-control" name="firstName" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">Last Name</label>
                            <input type="text" class="form-control" name="lastName" required>
                        </div>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Email</label>
                        <input type="email" class="form-control" name="email" required>
                    </div>
                    <button type="submit" class="btn btn-primary">Update Profile</button>
                </form>
            </div>
        `;
        
        document.getElementById('mainContent').innerHTML = content;
        await this.loadProfileData();
    },

    async loadProfileData() {
        try {
            const { user } = await api.getProfile();
            document.querySelector('[name="firstName"]').value = user.firstName;
            document.querySelector('[name="lastName"]').value = user.lastName;
            document.querySelector('[name="email"]').value = user.email;
            
            if (user.profileImage) {
                document.getElementById('profileImageDisplay').innerHTML = 
                    `<img src="${user.profileImage}" class="profile-image">`;
            }
        } catch (error) {
            showToast(error.message, 'error');
        }
    },

    async renderSecurity() {
        const content = `
            ${renderHeader('Security Settings')}
            <div class="content-card">
                <h4 class="mb-4">Change Password</h4>
                <form id="changePasswordForm">
                    <div class="mb-3">
                        <label class="form-label">Current Password</label>
                        <input type="password" class="form-control" name="currentPassword" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">New Password</label>
                        <input type="password" class="form-control" name="newPassword" required minlength="8">
                        <small class="text-muted">Min 8 characters, 1 uppercase, 1 lowercase, 1 number</small>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Confirm New Password</label>
                        <input type="password" class="form-control" name="confirmNewPassword" required minlength="8">
                    </div>
                    <button type="submit" class="btn btn-primary">Update Password</button>
                </form>
            </div>
            <div class="content-card">
                <h4 class="mb-4">Two-Factor Authentication</h4>
                <div id="2faContent"></div>
            </div>
        `;
        
        document.getElementById('mainContent').innerHTML = content;
        await this.load2FAStatus();
    },

    async load2FAStatus() {
        try {
            const { twoFactorEnabled } = await api.get2FAStatus();
            const content = twoFactorEnabled ? `
                <p class="text-success"><i class="bi bi-check-circle"></i> 2FA is enabled</p>
                <button class="btn btn-danger" id="disable2FABtn">Disable 2FA</button>
            ` : `
                <p class="text-muted">2FA is not enabled. Add an extra layer of security.</p>
                <button class="btn btn-primary" id="setup2FABtn">Setup 2FA</button>
            `;
            document.getElementById('2faContent').innerHTML = content;
        } catch (error) {
            showToast(error.message, 'error');
        }
    },

    async renderActivity() {
        const content = `
            ${renderHeader('Activity Log')}
            <div class="content-card">
                <div id="activityList"></div>
            </div>
        `;
        
        document.getElementById('mainContent').innerHTML = content;
        await this.loadActivity();
    },

    async loadActivity() {
        try {
            const { logs } = await api.getActivityLogs();
            const html = logs.map(log => `
                <div class="activity-item">
                    <div class="activity-icon bg-light">
                        <i class="bi bi-activity"></i>
                    </div>
                    <div class="activity-content">
                        <div class="activity-title">${log.description}</div>
                        <div class="activity-time">${formatDate(log.createdAt)}</div>
                    </div>
                </div>
            `).join('');
            document.getElementById('activityList').innerHTML = html;
        } catch (error) {
            showToast(error.message, 'error');
        }
    },

    async renderUsers() {
        const content = `
            ${renderHeader('User Management')}
            <div class="content-card">
                <div class="content-card-header">
                    <h3 class="content-card-title">All Users</h3>
                    <input type="search" class="form-control w-auto" id="userSearch" placeholder="Search users...">
                </div>
                <div class="table-responsive">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>User</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody id="usersTableBody"></tbody>
                    </table>
                </div>
            </div>
        `;
        
        document.getElementById('mainContent').innerHTML = content;
        await this.loadUsers();
    },

    async loadUsers() {
        try {
            const { users } = await api.getAllUsers();
            const html = users.map(user => `
                <tr>
                    <td>
                        <strong>${user.firstName} ${user.lastName}</strong><br>
                        <small class="text-muted">@${user.username}</small>
                    </td>
                    <td>${user.email}</td>
                    <td><span class="badge bg-primary">${user.role}</span></td>
                    <td><span class="badge bg-${user.isActive ? 'success' : 'danger'}">${user.isActive ? 'Active' : 'Inactive'}</span></td>
                    <td>
                        ${auth.isAdmin() ? `<button class="btn btn-sm btn-danger" onclick="deleteUser('${user._id}')">Delete</button>` : ''}
                    </td>
                </tr>
            `).join('');
            document.getElementById('usersTableBody').innerHTML = html;
        } catch (error) {
            showToast(error.message, 'error');
        }
    }
};

async function deleteUser(userId) {
    if (!confirm('Are you sure you want to delete this user?')) return;
    
    try {
        await api.deleteUser(userId);
        showToast('User deleted successfully', 'success');
        DashboardPages.loadUsers();
    } catch (error) {
        showToast(error.message, 'error');
    }
}