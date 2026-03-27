// ======================================
// BARAKA.UZ — ADMIN PANEL JAVASCRIPT
// ======================================

document.addEventListener('DOMContentLoaded', function () {

    const ADMIN_CREDENTIALS = { username: 'Sherxon', password: 'sherxon0706' };
    const loginOverlay = document.getElementById('adminLoginOverlay');
    const loginForm = document.getElementById('adminLoginForm');
    const loginUser = document.getElementById('adminLoginUser');
    const loginPass = document.getElementById('adminLoginPass');
    const loginError = document.getElementById('adminLoginError');
    const adminSidebar = document.getElementById('adminSidebar');
    const adminMain = document.querySelector('.admin-main');

    function setAuth(value) {
        localStorage.setItem('mangaAdminAuth', value ? 'true' : 'false');
    }

    function getAuth() {
        return localStorage.getItem('mangaAdminAuth') === 'true';
    }

    function showAdmin() {
        if (loginOverlay) loginOverlay.classList.add('hidden');
        if (adminSidebar) adminSidebar.style.display = 'flex';
        if (adminMain) adminMain.style.display = 'flex';
    }

    function hideAdmin() {
        if (loginOverlay) loginOverlay.classList.remove('hidden');
        if (adminSidebar) adminSidebar.style.display = 'none';
        if (adminMain) adminMain.style.display = 'none';
    }

    function handleLogout(event) {
        if (event) event.preventDefault();
        setAuth(false);
        hideAdmin();
        if (loginError) loginError.textContent = '';
        if (loginUser) loginUser.value = '';
        if (loginPass) loginPass.value = '';
        showToast('Chiqildi. Iltimos qaytadan kiring.', 'info');
    }

    if (getAuth()) {
        showAdmin();
    } else {
        hideAdmin();
    }

    if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const username = loginUser?.value.trim();
            const password = loginPass?.value;
            if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
                setAuth(true);
                showAdmin();
                if (loginError) loginError.textContent = '';
                showToast('Xush kelibsiz, ' + ADMIN_CREDENTIALS.username + '!', 'success');
            } else {
                if (loginError) loginError.textContent = 'Login yoki parol xato. Iltimos qayta urinib ko‘ring.';
                showToast('Login yoki parol xato.', 'danger');
            }
        });
    }

    const logoutLink = document.querySelector('.admin-nav-item.logout');
    if (logoutLink) {
        logoutLink.addEventListener('click', handleLogout);
    }

    if (!getAuth()) {
        // skip rest of admin initialization until auth is successful
        return;
    }

    // ---- Section Navigation ----
    const navItems = document.querySelectorAll('.admin-nav-item[data-section]');
    const sections = document.querySelectorAll('.admin-section');
    const pageTitle = document.getElementById('pageTitle');

    const sectionTitles = {
        'dashboard': 'Dashboard',
        'moderation': 'Moderatsiya',
        'listings': 'E\'lonlar',
        'users': 'Foydalanuvchilar',
        'categories': 'Kategoriyalar',
        'banners': 'Bannerlar',
        'settings': 'Sozlamalar'
    };

    navItems.forEach(item => {
        item.addEventListener('click', function (e) {
            e.preventDefault();
            const target = this.dataset.section;
            navItems.forEach(n => n.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            this.classList.add('active');
            const section = document.getElementById(`section-${target}`);
            if (section) section.classList.add('active');
            if (pageTitle) pageTitle.textContent = sectionTitles[target] || 'Admin';
        });
    });

    // ---- Sidebar Toggle (mobile) ----
    const sidebarToggle = document.getElementById('sidebarToggle');
    if (sidebarToggle && adminSidebar) {
        sidebarToggle.addEventListener('click', () => adminSidebar.classList.toggle('open'));
        document.addEventListener('click', e => {
            if (!adminSidebar.contains(e.target) && e.target !== sidebarToggle) {
                adminSidebar.classList.remove('open');
            }
        });
    }

    // ---- MODERATION LIST ----
    const MOD_LISTINGS = [
        { id: 201, title: "Samsung S24 Ultra 256GB, qora rang", price: "16 000 000 so'm", seller: "Jasur T.", category: "Elektronika", img: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=200&q=80" },
        { id: 202, title: "Arendaga — 1 xonali kvartira, Sergeli", price: "300 000 so'm/oy", seller: "Nilufar M.", category: "Ko'chmas mulk", img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=200&q=80" },
        { id: 203, title: "Nexia 2 — 2020, probeg 50 000 km", price: "9 500 $", seller: "Sherzod K.", category: "Transport", img: "https://images.unsplash.com/photo-1541443131876-44b03de101c5?w=200&q=80" },
        { id: 204, title: "MacBook Pro M3 16GB 512GB", price: "22 000 000 so'm", seller: "Zulfiya A.", category: "Elektronika", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200&q=80" },
        { id: 205, title: "Yuk mashina ijaraga — KamAZ", price: "800 000 so'm/kun", seller: "Sanjar R.", category: "Transport", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80" },
    ];

    const modList = document.getElementById('modList');
    if (modList) {
        modList.innerHTML = MOD_LISTINGS.map(item => `
        <div class="mod-item" id="mod-${item.id}">
            <div class="mod-img"><img src="${item.img}" alt="${item.title}"></div>
            <div class="mod-info">
                <div class="mod-title">${item.title}</div>
                <div class="mod-meta">
                    <strong style="color:var(--primary)">${item.price}</strong> &nbsp;•&nbsp;
                    <i class="fas fa-user"></i> ${item.seller} &nbsp;•&nbsp;
                    <i class="fas fa-tag"></i> ${item.category}
                </div>
            </div>
            <div class="mod-actions">
                <button class="btn-approve" onclick="approveItem(${item.id})"><i class="fas fa-check"></i> Tasdiqlash</button>
                <button class="btn-reject" onclick="rejectItem(${item.id})"><i class="fas fa-times"></i> Rad etish</button>
            </div>
        </div>`).join('');
    }

    window.approveItem = function (id) {
        const el = document.getElementById(`mod-${id}`);
        if (!el) return;
        el.style.transition = 'all 0.35s ease';
        el.style.opacity = '0';
        el.style.transform = 'translateX(20px)';
        el.innerHTML = `<div style="padding:10px 14px;color:var(--success);font-weight:700;display:flex;align-items:center;gap:8px"><i class="fas fa-check-circle"></i> Tasdiqlandi va e'lon chiqarildi</div>`;
        el.style.opacity = '1';
        el.style.transform = 'none';
        el.style.background = '#d1fae5';
        setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 400); }, 1800);
        showToast("E'lon tasdiqlandi!");
        updateModBadge(-1);
    };

    window.rejectItem = function (id) {
        const el = document.getElementById(`mod-${id}`);
        if (!el) return;
        el.innerHTML = `<div style="padding:10px 14px;color:var(--danger);font-weight:700;display:flex;align-items:center;gap:8px"><i class="fas fa-times-circle"></i> Rad etildi va foydalanuvchiga xabar yuborildi</div>`;
        el.style.background = '#fee2e2';
        setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 400); }, 1800);
        updateModBadge(-1);
    };

    function updateModBadge(delta) {
        const badge = document.querySelector('.admin-badge');
        if (badge) {
            const current = parseInt(badge.textContent) || 0;
            const newVal = Math.max(0, current + delta);
            badge.textContent = newVal;
            if (newVal === 0) badge.style.display = 'none';
        }
    }

    // ---- USERS TABLE ----
    const USERS_DATA = [
        { id: 1, name: "Sherxon Davronov", email: "sherxon@email.com", phone: "+998 91 034 67 77", listings: 12, joined: "12.03.2024", status: "active", vip: true, avatar: "S" },
        { id: 2, name: "Nilufar Yusupova", email: "nilufar@email.com", phone: "+998 91 234 56 78", listings: 5, joined: "28.01.2024", status: "active", vip: false, avatar: "N" },
        { id: 3, name: "Sherzod Toshmatov", email: "sherzod@email.com", phone: "+998 93 345 67 89", listings: 23, joined: "05.11.2023", status: "blocked", vip: false, avatar: "S" },
        { id: 4, name: "Gulnora Hasanova", email: "gulnora@email.com", phone: "+998 99 456 78 90", listings: 8, joined: "17.05.2023", status: "active", vip: true, avatar: "G" },
        { id: 5, name: "Bobur Ergashev", email: "bobur@email.com", phone: "+998 90 567 89 01", listings: 1, joined: "03.03.2025", status: "active", vip: false, avatar: "B" },
        { id: 6, name: "Murod Sobirov", email: "murod@email.com", phone: "+998 97 678 90 12", listings: 0, joined: "19.03.2025", status: "active", vip: false, avatar: "M" },
    ];

    const avatarColors = { A: '', N: 'green', S: 'red', G: 'gold', B: '', M: 'green' };

    function renderUsersTable(data) {
        const tbody = document.getElementById('usersTableBody');
        if (!tbody) return;
        tbody.innerHTML = data.map((u, i) => `
        <tr id="user-row-${u.id}">
            <td>${i + 1}</td>
            <td>
                <div class="table-user">
                    <div class="table-avatar ${avatarColors[u.avatar] || ''}">${u.avatar}</div>
                    <div>
                        <div class="table-user-name">${u.name}</div>
                        <div class="table-user-email">${u.email}</div>
                    </div>
                </div>
            </td>
            <td>${u.phone}</td>
            <td><strong>${u.listings}</strong></td>
            <td>${u.joined}</td>
            <td>
                <span class="status-pill ${u.status === 'blocked' ? 'pill-blocked' : u.vip ? 'pill-vip' : 'pill-active'}">
                    <i class="fas fa-${u.status === 'blocked' ? 'ban' : u.vip ? 'crown' : 'check'}"></i>
                    ${u.status === 'blocked' ? 'Bloklangan' : u.vip ? 'VIP' : 'Faol'}
                </span>
            </td>
            <td>
                <div class="table-actions">
                    <button class="btn-sm" onclick="showToast('Tahrirlash ochildi')"><i class="fas fa-edit"></i></button>
                    <button class="btn-sm" onclick="toggleBlockUser(${u.id}, '${u.status}', this)">
                        <i class="fas fa-${u.status === 'blocked' ? 'unlock' : 'ban'}"></i>
                    </button>
                    <button class="btn-sm del" onclick="deleteUser(${u.id})"><i class="fas fa-trash"></i></button>
                </div>
            </td>
        </tr>`).join('');
    }

    renderUsersTable(USERS_DATA);

    // User search
    const userSearch = document.getElementById('userSearch');
    if (userSearch) {
        userSearch.addEventListener('input', function () {
            const q = this.value.toLowerCase();
            const filtered = USERS_DATA.filter(u =>
                u.name.toLowerCase().includes(q) ||
                u.phone.includes(q) ||
                u.email.toLowerCase().includes(q)
            );
            renderUsersTable(filtered);
        });
    }

    window.toggleBlockUser = function (id, currentStatus, btn) {
        const row = document.getElementById(`user-row-${id}`);
        const isBlocked = currentStatus === 'blocked';
        const msg = isBlocked ? 'Foydalanuvchi blokdan chiqarildi' : 'Foydalanuvchi bloklandi';
        showToast(msg, isBlocked ? 'success' : 'info');
        btn.innerHTML = `<i class="fas fa-${isBlocked ? 'ban' : 'unlock'}"></i>`;
        if (row) {
            const pill = row.querySelector('.status-pill');
            if (pill) {
                pill.className = `status-pill ${isBlocked ? 'pill-active' : 'pill-blocked'}`;
                pill.innerHTML = `<i class="fas fa-${isBlocked ? 'check' : 'ban'}"></i> ${isBlocked ? 'Faol' : 'Bloklangan'}`;
            }
        }
    };

    window.deleteUser = function (id) {
        const row = document.getElementById(`user-row-${id}`);
        if (row) {
            row.style.transition = 'all 0.3s ease';
            row.style.opacity = '0';
            row.style.transform = 'translateX(-10px)';
            setTimeout(() => row.remove(), 300);
            showToast("Foydalanuvchi o'chirildi", 'info');
        }
    };

    // ---- LISTINGS TABLE ----
    const listingsBody = document.getElementById('listingsTableBody');
    if (listingsBody) {
        listingsBody.innerHTML = LISTINGS_DATA.slice(0, 10).map(l => `
        <tr>
            <td>#${1000 + l.id}</td>
            <td>
                <div class="table-user" style="gap:8px">
                    <img src="${l.img}" style="width:40px;height:32px;border-radius:6px;object-fit:cover">
                    <span style="font-weight:600;font-size:13px">${l.title.substring(0, 38)}...</span>
                </div>
            </td>
            <td><strong style="color:var(--primary)">${l.price} ${l.currency}</strong></td>
            <td>Sotuvchi</td>
            <td>${l.views}</td>
            <td>${l.date}</td>
            <td>
                <span class="status-pill ${l.badge === 'vip' ? 'pill-vip' : 'pill-active'}">
                    <i class="fas fa-${l.badge === 'vip' ? 'crown' : 'check'}"></i>
                    ${l.badge === 'vip' ? 'VIP' : 'Faol'}
                </span>
            </td>
            <td>
                <div class="table-actions">
                    <button class="btn-sm" onclick="window.open('listing.html?id=${l.id}')"><i class="fas fa-eye"></i></button>
                    <button class="btn-sm del" onclick="this.closest('tr').remove();showToast('O\'chirildi','info')"><i class="fas fa-trash"></i></button>
                </div>
            </td>
        </tr>`).join('');
    }

    // ---- CATEGORIES MANAGEMENT ----
    const CATS_ADMIN = [
        { name: "Ko'chmas Mulk", icon: "fas fa-home", color: "linear-gradient(135deg,#667eea,#764ba2)", count: 12450 },
        { name: "Transport", icon: "fas fa-car", color: "linear-gradient(135deg,#f093fb,#f5576c)", count: 8320 },
        { name: "Elektronika", icon: "fas fa-laptop", color: "linear-gradient(135deg,#4facfe,#00f2fe)", count: 35100 },
        { name: "Ish va Vakansiya", icon: "fas fa-briefcase", color: "linear-gradient(135deg,#43e97b,#38f9d7)", count: 5780 },
        { name: "Uy va Bog'", icon: "fas fa-couch", color: "linear-gradient(135deg,#fa709a,#fee140)", count: 9640 },
        { name: "Kiyim va Moda", icon: "fas fa-tshirt", color: "linear-gradient(135deg,#a18cd1,#fbc2eb)", count: 18200 },
        { name: "Sport", icon: "fas fa-futbol", color: "linear-gradient(135deg,#fccb90,#d57eeb)", count: 4190 },
        { name: "Bolalar Uchun", icon: "fas fa-baby", color: "linear-gradient(135deg,#fddb92,#d1fdff)", count: 7350 },
        { name: "Xizmatlar", icon: "fas fa-tools", color: "linear-gradient(135deg,#89f7fe,#66a6ff)", count: 11030 },
        { name: "Boshqalar", icon: "fas fa-th-large", color: "linear-gradient(135deg,#96fbc4,#f9f586)", count: 6900 },
    ];

    const catGrid = document.getElementById('catManagementGrid');
    if (catGrid) {
        catGrid.innerHTML = CATS_ADMIN.map(cat => `
        <div class="cat-manage-item">
            <div class="cat-manage-icon" style="background:${cat.color}">
                <i class="${cat.icon}"></i>
            </div>
            <h4>${cat.name}</h4>
            <small>${cat.count.toLocaleString()} ta e'lon</small>
            <div class="cat-manage-actions">
                <button class="btn-sm"><i class="fas fa-edit"></i></button>
                <button class="btn-sm del"><i class="fas fa-trash"></i></button>
            </div>
        </div>`).join('');
    }

    // Add category button
    const addCatBtn = document.getElementById('addCatBtn');
    const addCatForm = document.getElementById('addCatForm');
    if (addCatBtn && addCatForm) {
        addCatBtn.addEventListener('click', () => {
            addCatForm.style.display = addCatForm.style.display === 'none' ? 'block' : 'none';
        });
    }

    // ---- Notification bell ----
    const notifBtn = document.getElementById('notifBtn');
    if (notifBtn) {
        notifBtn.addEventListener('click', () => {
            showToast('5 ta yangi xabarnoma bor');
        });
    }

    // Settings forms - auto save
    document.querySelectorAll('.admin-input').forEach(input => {
        input.addEventListener('change', () => {
            // Could be saved immediately
        });
    });

    // Settings forms submit
    document.querySelectorAll('.settings-form').forEach(form => {
        form.addEventListener('submit', e => {
            e.preventDefault();
            showToast('Sozlamalar saqlandi!');
        });
    });

});
