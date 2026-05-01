class LoanService {
    static borrowBook(bookId, notes = '') {
        return $.ajax({
            url: `${API_BASE_URL}/loans/borrow`,
            method: 'POST',
            headers: getAuthHeaders(),
            contentType: 'application/json',
            data: JSON.stringify({ bookId, notes })
        });
    }

    static getUserLoans(params = {}) {
        return $.ajax({
            url: `${API_BASE_URL}/loans`,
            method: 'GET',
            headers: getAuthHeaders(),
            data: params
        });
    }

    static returnBook(loanId) {
        return $.ajax({
            url: `${API_BASE_URL}/loans/${loanId}/return`,
            method: 'PUT',
            headers: getAuthHeaders()
        });
    }

    static getLoanHistory(params = {}) {
        return $.ajax({
            url: `${API_BASE_URL}/loans/history`,
            method: 'GET',
            headers: getAuthHeaders(),
            data: params
        });
    }
}