class FineService {
    static getAllFines(params = {}) {
        return $.ajax({
            url: `${API_BASE_URL}/fines`,
            method: 'GET',
            headers: getAuthHeaders(),
            data: params
        });
    }

    static getFineById(id) {
        return $.ajax({
            url: `${API_BASE_URL}/fines/${id}`,
            method: 'GET',
            headers: getAuthHeaders()
        });
    }

    static payFine(fineId, paymentMethod, notes = '') {
        return $.ajax({
            url: `${API_BASE_URL}/fines/${fineId}/pay`,
            method: 'PUT',
            headers: getAuthHeaders(),
            contentType: 'application/json',
            data: JSON.stringify({ paymentMethod, notes })
        });
    }

    static getFineStats() {
        return $.ajax({
            url: `${API_BASE_URL}/fines/stats`,
            method: 'GET',
            headers: getAuthHeaders()
        });
    }
}