// UI Components and Utilities

// Show toast notification
function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toastContainer');
    const toastId = 'toast-' + Date.now();
    
    const bgColor = {
        success: 'bg-success',
        error: 'bg-danger',
        warning: 'bg-warning',
        info: 'bg-info'
    }[type] || 'bg-info';

    const icon = {
        success: 'bi-check-circle',
        error: 'bi-x-circle',
        warning: 'bi-exclamation-triangle',
        info: 'bi-info-circle'
    }[type] || 'bi-info-circle';

    const toast = document.createElement('div');
    toast.id = toastId;
    toast.className = 'toast align-items-center text-white border-0';
    toast.classList.add(bgColor);
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                <i class="bi ${icon} me-2"></i>${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    `;

    toastContainer.appendChild(toast);
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();

    toast.addEventListener('hidden.bs.toast', () => {
        toast.remove();
    });
}

// Show/hide loading spinner
function showLoading() {
    document.getElementById('loadingSpinner')?.classList.remove('hidden');
}

function hideLoading() {
    document.getElementById('loadingSpinner')?.classList.add('hidden');
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Format relative time
function formatRelativeTime(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);

    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
    return formatDate(dateString);
}

// Generate login page
function renderLoginPage() {
    return `
        <div class="auth-container">
            <div class="auth-card">
                <div class="auth-header">
                    <div class="auth-logo">🔐</div>
                    <h1 class="auth-title">Welcome Back</h1>
                    <p class="auth-subtitle">Sign in to your account</p>
                </div>
                <form id="loginForm">
                    <div class="mb-3">
                        <label class="form-label">Email</label>
                        <input type="email" class="form-control" name="email" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Password</label>
                        <input type="password" class="form-control" name="password" required>
                    </div>
                    <button type="submit" class="btn btn-primary w-100 mb-3">Sign In</button>
                    <div class="text-center">
                        <a href="#" id="showRegister" class="text-decoration-none">Don't have an account? Sign up</a>
                    </div>
                </form>
            </div>
        </div>
    `;
}

// Generate register page
function renderRegisterPage() {
    return `
        <div class="auth-container">
            <div class="auth-card">
                <div class="auth-header">
                    <div class="auth-logo">🔐</div>
                    <h1 class="auth-title">Create Account</h1>
                    <p class="auth-subtitle">Join us today</p>
                </div>
                <form id="registerForm">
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
                        <label class="form-label">Username</label>
                        <input type="text" class="form-control" name="username" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Email</label>
                        <input type="email" class="form-control" name="email" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Password</label>
                        <input type="password" class="form-control" name="password" required minlength="6">
                        <small class="text-muted">Min 6 characters, 1 uppercase, 1 lowercase, 1 number</small>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Confirm Password</label>
                        <input type="password" class="form-control" name="confirmPassword" required minlength="6">
                    </div>
                    <button type="submit" class="btn btn-primary w-100 mb-3">Create Account</button>
                    <div class="text-center">
                        <a href="#" id="showLogin" class="text-decoration-none">Already have an account? Sign in</a>
                    </div>
                </form>
            </div>
        </div>
    `;
}

// Generate 2FA verification modal
function render2FAModal(tempToken) {
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.id = 'twoFactorModal';
    modal.innerHTML = `
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Two-Factor Authentication</h5>
                </div>
                <div class="modal-body">
                    <p class="text-center mb-3">Enter the 6-digit code from your authenticator app</p>
                    <form id="verify2FAForm">
                        <input type="hidden" name="tempToken" value="${tempToken}">
                        <div class="mb-3">
                            <input type="text" class="form-control form-control-lg text-center" name="token" 
                                   placeholder="000000" maxlength="6" pattern="[0-9]{6}" required>
                        </div>
                        <button type="submit" class="btn btn-primary w-100">Verify</button>
                    </form>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    return new bootstrap.Modal(modal);
}

// Generate sidebar
function renderSidebar() {
    const user = auth.getUser();
    const isAdmin = auth.isAdmin();
    const isModerator = auth.isModerator();

    return `
        <div class="sidebar">
            <div class="sidebar-header">
                <div class="sidebar-logo">🔐</div>
                <div class="sidebar-title">Auth Dashboard</div>
            </div>
            <ul class="sidebar-menu">
                <li class="sidebar-menu-item">
                    <a href="#" class="sidebar-menu-link active" data-page="dashboard">
                        <i class="bi bi-speedometer2"></i>
                        <span>Dashboard</span>
                    </a>
                </li>
                <li class="sidebar-menu-item">
                    <a href="#" class="sidebar-menu-link" data-page="profile">
                        <i class="bi bi-person-circle"></i>
                        <span>My Profile</span>
                    </a>
                </li>
                <li class="sidebar-menu-item">
                    <a href="#" class="sidebar-menu-link" data-page="security">
                        <i class="bi bi-shield-lock"></i>
                        <span>Security</span>
                    </a>
                </li>
                <li class="sidebar-menu-item">
                    <a href="#" class="sidebar-menu-link" data-page="activity">
                        <i class="bi bi-clock-history"></i>
                        <span>Activity Log</span>
                    </a>
                </li>
                ${isModerator ? `
                <li class="sidebar-menu-item">
                    <a href="#" class="sidebar-menu-link" data-page="users">
                        <i class="bi bi-people"></i>
                        <span>User Management</span>
                    </a>
                </li>
                ` : ''}
            </ul>
            <div class="mt-auto pt-3" style="border-top: 1px solid var(--border-color);">
                <a href="#" class="sidebar-menu-link" id="logoutBtn">
                    <i class="bi bi-box-arrow-right"></i>
                    <span>Logout</span>
                </a>
            </div>
        </div>
    `;
}

// Generate header
function renderHeader(title) {
    const user = auth.getUser();
    return `
        <div class="top-header">
            <h1 class="header-title">${title}</h1>
            <div class="header-actions">
                <div class="user-profile">
                    <div class="user-avatar">${auth.getUserInitials()}</div>
                    <div class="user-info">
                        <div class="user-name">${user.firstName} ${user.lastName}</div>
                        <div class="user-role">${user.role}</div>
                    </div>
                </div>
            </div>
        </div>
    `;
}