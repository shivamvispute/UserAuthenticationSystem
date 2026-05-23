// API Configuration and HTTP Client
const API_BASE_URL = window.location.origin + '/api';

class APIClient {
    constructor() {
        this.token = localStorage.getItem('accessToken');
    }

    setToken(token) {
        this.token = token;
        if (token) {
            localStorage.setItem('accessToken', token);
        } else {
            localStorage.removeItem('accessToken');
        }
    }

    getHeaders(includeAuth = true) {
        const headers = {
            'Content-Type': 'application/json'
        };
        
        if (includeAuth && this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }
        
        return headers;
    }

    async request(endpoint, options = {}) {
        const url = `${API_BASE_URL}${endpoint}`;
        const config = {
            ...options,
            headers: this.getHeaders(options.auth !== false)
        };

        try {
            const response = await fetch(url, config);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Request failed');
            }

            return data;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    // Auth endpoints
    async register(userData) {
        return this.request('/auth/register', {
            method: 'POST',
            body: JSON.stringify(userData),
            auth: false
        });
    }

    async login(credentials) {
        return this.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify(credentials),
            auth: false
        });
    }

    async logout() {
        return this.request('/auth/logout', {
            method: 'POST'
        });
    }

    async verify2FA(token, tempToken) {
        return this.request('/auth/2fa/verify', {
            method: 'POST',
            body: JSON.stringify({ token, tempToken }),
            auth: false
        });
    }

    // User endpoints
    async getProfile() {
        return this.request('/users/profile');
    }

    async updateProfile(data) {
        return this.request('/users/profile', {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }

    async changePassword(data) {
        return this.request('/users/change-password', {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }

    async uploadProfileImage(file) {
        const formData = new FormData();
        formData.append('profileImage', file);

        const response = await fetch(`${API_BASE_URL}/users/profile/image`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${this.token}`
            },
            body: formData
        });

        return response.json();
    }

    async getActivityLogs() {
        return this.request('/users/activity');
    }

    // 2FA endpoints
    async get2FAStatus() {
        return this.request('/users/2fa/status');
    }

    async generate2FASecret() {
        return this.request('/users/2fa/generate', {
            method: 'POST'
        });
    }

    async enable2FA(token) {
        return this.request('/users/2fa/enable', {
            method: 'POST',
            body: JSON.stringify({ token })
        });
    }

    async disable2FA(password, token) {
        return this.request('/users/2fa/disable', {
            method: 'POST',
            body: JSON.stringify({ password, token })
        });
    }

    // Admin endpoints
    async getAllUsers(params = {}) {
        const queryString = new URLSearchParams(params).toString();
        return this.request(`/users${queryString ? '?' + queryString : ''}`);
    }

    async getDashboardStats() {
        return this.request('/users/stats');
    }

    async updateUser(userId, data) {
        return this.request(`/users/${userId}`, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }

    async deleteUser(userId) {
        return this.request(`/users/${userId}`, {
            method: 'DELETE'
        });
    }
}

const api = new APIClient();