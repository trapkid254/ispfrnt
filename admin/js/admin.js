// ── LINKNET FIBER ADMIN UTILITIES ──
const API = 'http://localhost:5000/api';

// ── AUTH ──
function getToken() { return localStorage.getItem('lnf_token'); }
function getAdmin() {
    try { return JSON.parse(localStorage.getItem('lnf_admin')) || {}; }
    catch { return {}; }
}
function requireAuth() {
    if (!getToken()) { window.location.href = 'login.html'; return false; }
    return true;
}
function logout() {
    localStorage.removeItem('lnf_token');
    localStorage.removeItem('lnf_admin');
    window.location.href = 'login.html';
}

// ── API CALLS ──
async function apiGet(path) {
    const res = await fetch(`${API}${path}`, {
        headers: { 'Authorization': `Bearer ${getToken()}` }
    });
    if (res.status === 401) { logout(); return null; }
    return res.json();
}

async function apiPost(path, body) {
    const res = await fetch(`${API}${path}`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${getToken()}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    });
    if (res.status === 401) { logout(); return null; }
    return res.json();
}

async function apiPut(path, body) {
    const res = await fetch(`${API}${path}`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${getToken()}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    });
    if (res.status === 401) { logout(); return null; }
    return res.json();
}

async function apiDelete(path) {
    const res = await fetch(`${API}${path}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${getToken()}` }
    });
    if (res.status === 401) { logout(); return null; }
    return res.json();
}

// ── TOAST ──
function showToast(message, type = 'success') {
    let t = document.getElementById('adminToast');
    if (!t) {
        t = document.createElement('div');
        t.id = 'adminToast'; t.className = 'toast';
        document.body.appendChild(t);
    }
    t.textContent = message;
    t.className = `toast toast-${type} show`;
    clearTimeout(t._t);
    t._t = setTimeout(() => t.classList.remove('show'), 3500);
}

// ── UTILS ──
function formatKES(n) { return `KES ${Number(n || 0).toLocaleString()}`; }
function formatDate(d) {
    if (!d) return '—';
    return new Date(d).toLocaleDateString('en-KE', { day: '2-digit', month: 'short', year: 'numeric' });
}
function formatDateTime(d) {
    if (!d) return '—';
    return new Date(d).toLocaleString('en-KE', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}
function timeAgo(d) {
    const diff = (Date.now() - new Date(d)) / 1000;
    if (diff < 60) return 'just now';
    if (diff < 3600) return `${Math.floor(diff/60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff/3600)}h ago`;
    return `${Math.floor(diff/86400)}d ago`;
}

const STATUS_LABELS = {
    pending: 'Pending', reviewing: 'Under Review', approved: 'Approved',
    scheduled: 'Scheduled', installed: 'Installed', completed: 'Completed',
    cancelled: 'Cancelled', on_hold: 'On Hold'
};

function statusBadge(status) {
    const label = STATUS_LABELS[status] || status;
    return `<span class="badge badge-${status}">${label}</span>`;
}

function priorityBadge(priority) {
    return `<span class="priority-${priority}">${priority?.toUpperCase() || '—'}</span>`;
}

// ── MODAL ──
function openModal(id) { document.getElementById(id)?.classList.add('open'); }
function closeModal(id) { document.getElementById(id)?.classList.remove('open'); }

// Close modal on backdrop click
document.addEventListener('click', e => {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('open');
    }
});

// ── SIDEBAR (mobile) ──
function toggleSidebar() {
    document.querySelector('.sidebar')?.classList.toggle('open');
}

// ── INIT NAV ──
function initNav() {
    const admin = getAdmin();
    const nameEl = document.getElementById('adminName');
    const roleEl = document.getElementById('adminRole');
    const avatarEl = document.getElementById('adminAvatar');
    if (nameEl) nameEl.textContent = admin.name || 'Admin';
    if (roleEl) roleEl.textContent = admin.role === 'super_admin' ? 'Super Admin' : (admin.role || 'Admin');
    if (avatarEl) avatarEl.textContent = (admin.name || 'A')[0].toUpperCase();

    // Active nav item
    const page = window.location.pathname.split('/').pop();
    document.querySelectorAll('.nav-item').forEach(item => {
        if (item.dataset.page === page) item.classList.add('active');
    });
}

// ── LOADING SCREEN ──
function hideLoader() {
    const loader = document.getElementById('loadingOverlay');
    if (loader) { loader.classList.add('hide'); setTimeout(() => loader.remove(), 400); }
}
