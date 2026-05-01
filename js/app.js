let currentUserRole = null;
let currentPage = 1;
const perPage = 10;

function checkAuth() {
    const token = localStorage.getItem('accessToken');
    if (!token) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

async function loadCurrentUserRole() {
    try {
        const user = await AuthService.getMe();
        currentUserRole = user.role;
        localStorage.setItem('userRole', currentUserRole);
        return currentUserRole;
    } catch (err) {
        console.error('Gagal ambil role', err);
        return null;
    }
}

function isAdmin() {
    return currentUserRole === 'admin';
}

function logout() {
    AuthService.logout().always(() => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('userRole');
        window.location.href = 'login.html';
    });
}

function renderTable(columns, data, containerId, rowActions = null) {
    let html = '<table border="1" cellpadding="5" cellspacing="0" style="border-collapse: collapse; width: 100%">';
    html += '<thead><tr>';
    columns.forEach(col => html += `<th>${col.title}</th>`);
    if (rowActions) html += '<th>Aksi</th>';
    html += '</tr></thead><tbody>';
    
    data.forEach(row => {
        html += '<tr>';
        columns.forEach(col => {
            let value = col.key.split('.').reduce((obj, k) => obj?.[k], row);
            if (value === undefined) value = '-';
            html += `<td>${value}</td>`;
        });
        if (rowActions) {
            html += '<td>';
            rowActions.forEach(action => {
                let handler = action.handler.replace(/\{id\}/g, row._id);
                html += `<button onclick="${handler}">${action.label}</button> `;
            });
            html += '</td>';
        }
        html += '</tr>';
    });
    html += '</tbody></table>';
    $(containerId).html(html);
}

function updatePaginationButtons(totalItems, containerId, loadCallback) {
    const totalPages = Math.ceil(totalItems / perPage);
    let btnHtml = `<button onclick="changePage('prev', ${loadCallback.name})" ${currentPage === 1 ? 'disabled' : ''}>Prev</button> `;
    btnHtml += `Halaman ${currentPage} dari ${totalPages} `;
    btnHtml += `<button onclick="changePage('next', ${loadCallback.name})" ${currentPage === totalPages ? 'disabled' : ''}>Next</button>`;
    $(containerId).html(btnHtml);
}

function changePage(direction, loadCallback) {
    if (direction === 'prev' && currentPage > 1) currentPage--;
    else if (direction === 'next') currentPage++;
    if (typeof loadCallback === 'function') loadCallback();
}

function resetPage() {
    currentPage = 1;
}