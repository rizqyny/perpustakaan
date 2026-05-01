class ReviewService {
    static getAllReviews(params = {}) {
        return $.ajax({
            url: `${API_BASE_URL}/reviews`,
            method: 'GET',
            headers: getAuthHeaders(),
            data: params
        });
    }

    static createReview(bookId, rating, comment) {
        return $.ajax({
            url: `${API_BASE_URL}/reviews`,
            method: 'POST',
            headers: getAuthHeaders(),
            contentType: 'application/json',
            data: JSON.stringify({ bookId, rating, comment })
        });
    }

    static updateReview(id, rating, comment) {
        return $.ajax({
            url: `${API_BASE_URL}/reviews/${id}`,
            method: 'PUT',
            headers: getAuthHeaders(),
            contentType: 'application/json',
            data: JSON.stringify({ rating, comment })
        });
    }

    static deleteReview(id) {
        return $.ajax({
            url: `${API_BASE_URL}/reviews/${id}`,
            method: 'DELETE',
            headers: getAuthHeaders()
        });
    }
}