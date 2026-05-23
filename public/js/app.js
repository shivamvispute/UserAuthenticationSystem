// Main Application Controller
class App {
    constructor() {
        this.currentPage = 'dashboard';
        this.init();
    }

    init() {
        hideLoading();
        if (auth.isAuthenticated()) {
            this.renderDashboard();
        } else {
            this.renderLogin();
        }
    }

    renderLogin() {
        const app = document.getElementById('app');
        app.innerHTML = renderLoginPage();
        
        // Login form handler
        document.getElementById('loginForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            const email = formData.get('email');
            const password = formData.get('password');

            try {
                showLoading();
                const result = await auth.login(email, password);
                
                if (result.requiresTwoFactor) {
                    hideLoading();
                    this.show2FAModal(result.tempToken);
                } else {
                    hideLoading();
                    showToast('Login successful!', 'success');
                    this.renderDashboard();
                }
            } catch (error) {
                hideLoading();
                showToast(error.message, 'error');
            }
        });

        // Show register link
        document.getElementById('showRegister').addEventListener('click', (e) => {
            e.preventDefault();
            this.renderRegister();
        });
    }

    renderRegister() {
        const app = document.getElementById('app');
        app.innerHTML = renderRegisterPage();
        
        // Register form handler
        document.getElementById('registerForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            const userData = {
                firstName: formData.get('firstName'),
                lastName: formData.get('lastName'),
                username: formData.get('username'),
                email: formData.get('email'),
                password: formData.get('password'),
                confirmPassword: formData.get('confirmPassword')
            };

            try {
                showLoading();
                await auth.register(userData);
                hideLoading();
                showToast('Registration successful! Please check your email.', 'success');
                this.renderLogin();
            } catch (error) {
                hideLoading();
                showToast(error.message, 'error');
            }
        });

        // Show login link
        document.getElementById('showLogin').addEventListener('click', (e) => {
            e.preventDefault();
            this.renderLogin();
        });
    }

    show2FAModal(tempToken) {
        const modal = render2FAModal(tempToken);
        modal.show();

        document.getElementById('verify2FAForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            const token = formData.get('token');
            const tempToken = formData.get('tempToken');

            try {
                showLoading();
                await auth.verify2FA(token, tempToken);
                hideLoading();
                modal.hide();
                showToast('2FA verification successful!', 'success');
                this.renderDashboard();
            } catch (error) {
                hideLoading();
                showToast(error.message, 'error');
            }
        });
    }

    renderDashboard() {
        const app = document.getElementById('app');
        app.innerHTML = `
            <div class="dashboard-wrapper">
                ${renderSidebar()}
                <div class="main-content">
                    <div id="mainContent"></div>
                </div>
            </div>
        `;

        this.setupNavigationHandlers();
        this.loadPage('dashboard');
    }

    setupNavigationHandlers() {
        // Sidebar navigation
        document.querySelectorAll('.sidebar-menu-link[data-page]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.currentTarget.dataset.page;
                this.loadPage(page);
                
                // Update active state
                document.querySelectorAll('.sidebar-menu-link').forEach(l => l.classList.remove('active'));
                e.currentTarget.classList.add('active');
            });
        });

        // Logout handler
        document.getElementById('logoutBtn').addEventListener('click', async (e) => {
            e.preventDefault();
            try {
                showLoading();
                await auth.logout();
                hideLoading();
                showToast('Logged out successfully', 'success');
                this.renderLogin();
            } catch (error) {
                hideLoading();
                showToast(error.message, 'error');
            }
        });
    }

    async loadPage(pageName) {
        this.currentPage = pageName;
        
        try {
            showLoading();
            
            switch (pageName) {
                case 'dashboard':
                    await DashboardPages.renderDashboard();
                    break;
                case 'profile':
                    await DashboardPages.renderProfile();
                    this.setupProfileHandlers();
                    break;
                case 'security':
                    await DashboardPages.renderSecurity();
                    this.setupSecurityHandlers();
                    break;
                case 'activity':
                    await DashboardPages.renderActivity();
                    break;
                case 'users':
                    if (auth.isModerator()) {
                        await DashboardPages.renderUsers();
                    }
                    break;
                default:
                    await DashboardPages.renderDashboard();
            }
            
            hideLoading();
        } catch (error) {
            hideLoading();
            showToast(error.message, 'error');
        }
    }

    setupProfileHandlers() {
        // Profile form submit
        document.getElementById('profileForm')?.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            const data = {
                firstName: formData.get('firstName'),
                lastName: formData.get('lastName'),
                email: formData.get('email')
            };

            try {
                showLoading();
                await api.updateProfile(data);
                
                // Update local user data
                const updatedUser = { ...auth.getUser(), ...data };
                auth.saveUser(updatedUser);
                
                hideLoading();
                showToast('Profile updated successfully', 'success');
                this.renderDashboard();
            } catch (error) {
                hideLoading();
                showToast(error.message, 'error');
            }
        });

        // Profile image upload
        document.getElementById('profileImageInput')?.addEventListener('change', async (e) => {
            const file = e.target.files[0];
            if (!file) return;

            try {
                showLoading();
                await api.uploadProfileImage(file);
                hideLoading();
                showToast('Profile image updated successfully', 'success');
                await DashboardPages.loadProfileData();
            } catch (error) {
                hideLoading();
                showToast(error.message, 'error');
            }
        });
    }

    setupSecurityHandlers() {
        // Change password form
        document.getElementById('changePasswordForm')?.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            const data = {
                currentPassword: formData.get('currentPassword'),
                newPassword: formData.get('newPassword'),
                confirmNewPassword: formData.get('confirmNewPassword')
            };

            try {
                showLoading();
                await api.changePassword(data);
                hideLoading();
                showToast('Password changed successfully', 'success');
                e.target.reset();
            } catch (error) {
                hideLoading();
                showToast(error.message, 'error');
            }
        });

        // Setup 2FA button
        document.getElementById('setup2FABtn')?.addEventListener('click', async () => {
            try {
                showLoading();
                const { qrCode, secret } = await api.generate2FASecret();
                hideLoading();
                this.show2FASetupModal(qrCode, secret);
            } catch (error) {
                hideLoading();
                showToast(error.message, 'error');
            }
        });

        // Disable 2FA button
        document.getElementById('disable2FABtn')?.addEventListener('click', () => {
            this.showDisable2FAModal();
        });
    }

    show2FASetupModal(qrCode, secret) {
        const modal = document.createElement('div');
        modal.className = 'modal fade';
        modal.innerHTML = `
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Setup Two-Factor Authentication</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="qr-code-container">
                            <p>Scan this QR code with your authenticator app:</p>
                            <img src="${qrCode}" alt="QR Code">
                            <p class="text-muted small">Or enter this secret manually: <code>${secret}</code></p>
                        </div>
                        <form id="enable2FAForm">
                            <div class="mb-3">
                                <label class="form-label">Enter verification code:</label>
                                <input type="text" class="form-control text-center" name="token" 
                                       placeholder="000000" maxlength="6" pattern="[0-9]{6}" required>
                            </div>
                            <button type="submit" class="btn btn-primary w-100">Enable 2FA</button>
                        </form>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        const bsModal = new bootstrap.Modal(modal);
        bsModal.show();

        document.getElementById('enable2FAForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const token = e.target.token.value;

            try {
                showLoading();
                await api.enable2FA(token);
                hideLoading();
                bsModal.hide();
                showToast('2FA enabled successfully', 'success');
                await DashboardPages.load2FAStatus();
            } catch (error) {
                hideLoading();
                showToast(error.message, 'error');
            }
        });

        modal.addEventListener('hidden.bs.modal', () => {
            modal.remove();
        });
    }

    showDisable2FAModal() {
        const modal = document.createElement('div');
        modal.className = 'modal fade';
        modal.innerHTML = `
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Disable Two-Factor Authentication</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <p class="text-warning">Are you sure you want to disable 2FA? This will reduce your account security.</p>
                        <form id="disable2FAForm">
                            <div class="mb-3">
                                <label class="form-label">Password:</label>
                                <input type="password" class="form-control" name="password" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">2FA Code:</label>
                                <input type="text" class="form-control" name="token" 
                                       placeholder="000000" maxlength="6" pattern="[0-9]{6}" required>
                            </div>
                            <button type="submit" class="btn btn-danger w-100">Disable 2FA</button>
                        </form>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        const bsModal = new bootstrap.Modal(modal);
        bsModal.show();

        document.getElementById('disable2FAForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);

            try {
                showLoading();
                await api.disable2FA(formData.get('password'), formData.get('token'));
                hideLoading();
                bsModal.hide();
                showToast('2FA disabled successfully', 'success');
                await DashboardPages.load2FAStatus();
            } catch (error) {
                hideLoading();
                showToast(error.message, 'error');
            }
        });

        modal.addEventListener('hidden.bs.modal', () => {
            modal.remove();
        });
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});