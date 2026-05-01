class AuthService {
    static register(userData) {
        return $.ajax({
            url: `${API_BASE_URL}/auth/register`,
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify(userData)
        });
    }

    static login(email, password) {
        return $.ajax({
            url: `${API_BASE_URL}/auth/login`,
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify({ email, password })
        });
    }

    static getMe() {
        return $.ajax({
            url: `${API_BASE_URL}/auth/me`,
            method: 'GET',
            headers: getAuthHeaders()
        });
    }

    static refreshToken(refreshToken) {
        return $.ajax({
            url: `${API_BASE_URL}/auth/refresh`,
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify({ refreshToken })
        });
    }

    static logout() {
        return $.ajax({
            url: `${API_BASE_URL}/auth/logout`,
            method: 'POST',
            headers: getAuthHeaders()
        });
    }

    static updatePassword(currentPassword, newPassword) {
        return $.ajax({
            url: `${API_BASE_URL}/auth/update-password`,
            method: 'PUT',
            headers: getAuthHeaders(),
            contentType: 'application/json',
            data: JSON.stringify({ currentPassword, newPassword })
        });
    }
}