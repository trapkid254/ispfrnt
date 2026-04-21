// Linknet Fiber — Global Config
const CONFIG = {
    API_URL: 'http://localhost:5000/api',
    APP_NAME: 'Linknet Fiber'
};

// Toast notification utility
function showToast(message, type = 'success', duration = 4000) {
    let toast = document.getElementById('globalToast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'globalToast';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.className = `toast toast-${type} show`;
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => toast.classList.remove('show'), duration);
}

// Format currency KES
function formatKES(amount) {
    return `KES ${Number(amount).toLocaleString()}`;
}

// Format date
function formatDate(dateStr) {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString('en-KE', {
        day: '2-digit', month: 'short', year: 'numeric'
    });
}

// Status label map
const STATUS_LABELS = {
    pending: 'Pending', reviewing: 'Under Review',
    approved: 'Approved', scheduled: 'Scheduled',
    installed: 'Installed', completed: 'Completed',
    cancelled: 'Cancelled', on_hold: 'On Hold'
};
