// ── NAV SCROLL ──
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
});

navToggle?.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.classList.toggle('open');
});

navLinks?.addEventListener('click', e => {
    if (e.target.tagName === 'A') navLinks.classList.remove('open');
});

// ── PACKAGES ──
let allPackages = [];

async function loadPackages(category = 'home') {
    const grid = document.getElementById('packagesGrid');
    if (!grid) return;
    grid.innerHTML = '<div class="pkg-loading"><div class="spinner"></div><p>Loading packages...</p></div>';
    try {
        const res = await fetch(`${CONFIG.API_URL}/packages?category=${category}`);
        const data = await res.json();
        if (data.success && data.data.length) {
            allPackages = data.data;
            renderPackages(data.data);
        } else {
            grid.innerHTML = '<div class="pkg-loading"><p>No packages available at the moment.</p></div>';
        }
    } catch {
        // Fallback demo packages if API is offline
        renderPackages(getDemoPackages(category));
    }
}

function renderPackages(packages) {
    const grid = document.getElementById('packagesGrid');
    if (!grid) return;
    grid.innerHTML = packages.map(pkg => `
        <div class="package-card${pkg.isFeatured ? ' featured' : ''}" style="--card-color: ${pkg.color || '#00D4FF'}">
            ${pkg.isFeatured ? '<div class="featured-badge">POPULAR</div>' : ''}
            <div class="pkg-name">${pkg.name}</div>
            <div class="pkg-speed">${pkg.speedValue || pkg.speed.replace(/[^0-9]/g, '')}</div>
            <div class="pkg-speed-label">Mbps download speed</div>
            <div class="pkg-desc">${pkg.description || ''}</div>
            <div class="pkg-price">
                <span class="currency">KES</span>
                <span class="amount">${Number(pkg.price).toLocaleString()}</span>
                <span class="period">/month</span>
            </div>
            <ul class="pkg-features">
                ${(pkg.features || []).map(f => `<li>${f}</li>`).join('')}
            </ul>
            <a href="apply.html?pkg=${pkg._id}" class="btn btn-primary pkg-cta">Get This Package</a>
        </div>
    `).join('');
}

function getDemoPackages(cat) {
    const home = [
        { name: 'Home Basic', speedValue: 10, speed: '10 Mbps', price: 1500, description: 'Light browsing & streaming.', features: ['10 Mbps Download','Unlimited Data','24/7 Support'], color: '#3B82F6', isFeatured: false, _id: 'demo1' },
        { name: 'Home Standard', speedValue: 20, speed: '20 Mbps', price: 2500, description: 'Perfect for families.', features: ['20 Mbps Download','Unlimited Data','Free Router','24/7 Support'], color: '#10B981', isFeatured: true, _id: 'demo2' },
        { name: 'Home Premium', speedValue: 50, speed: '50 Mbps', price: 4500, description: 'Power users & gamers.', features: ['50 Mbps Download','Unlimited Data','Free Router','Static IP','Priority Support'], color: '#8B5CF6', isFeatured: false, _id: 'demo3' }
    ];
    const biz = [
        { name: 'Business Starter', speedValue: 30, speed: '30 Mbps', price: 5000, description: 'Reliable for small teams.', features: ['30 Mbps Download','Unlimited Data','Static IP','SLA Support','Business Portal'], color: '#F59E0B', isFeatured: false, _id: 'demo4' },
        { name: 'Business Pro', speedValue: 100, speed: '100 Mbps', price: 9500, description: 'Enterprise-grade speed.', features: ['100 Mbps Download','Unlimited Data','2 Static IPs','Dedicated Support','Monthly Reports'], color: '#EF4444', isFeatured: true, _id: 'demo5' }
    ];
    return cat === 'business' ? biz : home;
}

// ── TABS ──
document.querySelectorAll('.pkg-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.pkg-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        loadPackages(tab.dataset.cat);
    });
});

// ── COVERAGE CHECK ──
const coveredCounties = ['Nairobi', 'Kiambu', 'Machakos', 'Kajiado', 'Nakuru', 'Muranga'];
function checkCoverage() {
    const sel = document.getElementById('countySelect');
    const result = document.getElementById('coverageResult');
    if (!sel.value) { showToast('Please select a county', 'error'); return; }
    result.classList.remove('hidden', 'covered', 'not-covered');
    if (coveredCounties.includes(sel.value)) {
        result.className = 'coverage-result covered';
        result.innerHTML = `✅ Great news! We cover <strong>${sel.value}</strong>. <a href="apply.html" style="color:inherit;text-decoration:underline">Apply now →</a>`;
    } else {
        result.className = 'coverage-result not-covered';
        result.innerHTML = `⚠️ We're expanding to <strong>${sel.value}</strong> soon! <a href="apply.html" style="color:inherit;text-decoration:underline">Register your interest →</a>`;
    }
}

// Init
loadPackages('home');
