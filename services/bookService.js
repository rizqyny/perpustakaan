class BookService {
    static getAllBooks(params = {}) {
        return $.ajax({
            url: `${API_BASE_URL}/books`,
            method: 'GET',
            headers: getAuthHeaders(),
            data: params
        });
    }

    static getBookById(id) {
        return $.ajax({
            url: `${API_BASE_URL}/books/${id}`,
            method: 'GET',
            headers: getAuthHeaders()
        });
    }

    static createBook(bookData) {
        return $.ajax({
            url: `${API_BASE_URL}/books`,
            method: 'POST',
            headers: getAuthHeaders(),
            contentType: 'application/json',
            data: JSON.stringify(bookData)
        });
    }

    static updateBook(id, bookData) {
        return $.ajax({
            url: `${API_BASE_URL}/books/${id}`,
            method: 'PUT',
            headers: getAuthHeaders(),
            contentType: 'application/json',
            data: JSON.stringify(bookData)
        });
    }

    static deleteBook(id) {
        return $.ajax({
            url: `${API_BASE_URL}/books/${id}`,
            method: 'DELETE',
            headers: getAuthHeaders()
        });
    }

    static getCategories() {
        return $.ajax({
            url: `${API_BASE_URL}/books/categories`,
            method: 'GET',
            headers: getAuthHeaders()
        });
    }
}