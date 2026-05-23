// Authentication Manager
class AuthManager {
    constructor() {
        this.currentUser = null;
        this.loadUser();
    }

    loadUser() {
        const userStr = localStorage.getItem('currentUser');
        if (userStr) {
            this.currentUser = JSON.parse(userStr);
        }
    }

    saveUser(user) {
        this.currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
    }

    clearUser() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
    }

    isAuthenticated() {
        return !!this.currentUser && !!localStorage.getItem('accessToken');
    }

    hasRole(role) {
        return this.currentUser && this.currentUser.role === role;
    }

    isAdmin() {
        return this.hasRole('admin');
    }

    isModerator() {
        return this.hasRole('moderator') || this.hasRole('admin');
    }

    async login(email, password) {
        try {
            const response = await api.login({ email, password });
            
            if (response.requiresTwoFactor) {
                return { requiresTwoFactor: true, tempToken: response.tempToken };
            }

            this.saveUser(response.user);
            api.setToken(response.tokens.accessToken);
            localStorage.setItem('refreshToken', response.tokens.refreshToken);
            
            return { success: true };
        } catch (error) {
            throw error;
        }
    }

    async verify2FA(token, tempToken) {
        try {
            const response = await api.verify2FA(token, tempToken);
            
            this.saveUser(response.user);
            api.setToken(response.tokens.accessToken);
            localStorage.setItem('refreshToken', response.tokens.refreshToken);
            
            return { success: true };
        } catch (error) {
            throw error;
        }
    }

    async register(userData) {
        try {
            const response = await api.register(userData);
            return response;
        } catch (error) {
            throw error;
        }
    }

    async logout() {
        try {
            await api.logout();
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            this.clearUser();
        }
    }

    getUser() {
        return this.currentUser;
    }

    getUserInitials() {
        if (!this.currentUser) return '?';
        return `${this.currentUser.firstName?.charAt(0) || ''}${this.currentUser.lastName?.charAt(0) || ''}`.toUpperCase();
    }
}

const auth = new AuthManager();