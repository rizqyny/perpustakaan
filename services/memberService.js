class MemberService {
    static getAllMembers(params = {}) {
        return $.ajax({
            url: `${API_BASE_URL}/members`,
            method: 'GET',
            headers: getAuthHeaders(),
            data: params
        });
    }

    static getMemberById(id) {
        return $.ajax({
            url: `${API_BASE_URL}/members/${id}`,
            method: 'GET',
            headers: getAuthHeaders()
        });
    }

    static updateMember(id, data) {
        return $.ajax({
            url: `${API_BASE_URL}/members/${id}`,
            method: 'PUT',
            headers: getAuthHeaders(),
            contentType: 'application/json',
            data: JSON.stringify(data)
        });
    }

    static updateProfile(profileData) {
        return $.ajax({
            url: `${API_BASE_URL}/members/profile`,
            method: 'PUT',
            headers: getAuthHeaders(),
            contentType: 'application/json',
            data: JSON.stringify(profileData)
        });
    }

    static getDashboardStats() {
        return $.ajax({
            url: `${API_BASE_URL}/members/dashboard`,
            method: 'GET',
            headers: getAuthHeaders()
        });
    }
}