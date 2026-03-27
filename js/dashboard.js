// ======================================
// BARAKA.UZ — DASHBOARD JAVASCRIPT
// ======================================

document.addEventListener('DOMContentLoaded', function () {

    // ---- Panel Navigation ----
    const navItems = document.querySelectorAll('.dash-nav-item[data-panel]');
    const panels = document.querySelectorAll('.dash-panel');

    navItems.forEach(item => {
        item.addEventListener('click', function (e) {
            e.preventDefault();
            navItems.forEach(n => n.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));
            this.classList.add('active');
            const panelId = `panel-${this.dataset.panel}`;
            const panel = document.getElementById(panelId);
            if (panel) panel.classList.add('active');
        });
    });

    // ---- My Listings ----
    const MY_LISTINGS = [
        { id: 7, status: 'active', title: "iPhone 15 Pro Max 256GB", price: "14 500 000 so'm", img: "https://images.unsplash.com/photo-1697567065927-41a7ff5d52c3?w=200&q=80", views: 891, date: "Bugun" },
        { id: 4, status: 'active', title: "Chevrolet Equinox 2023", price: "39 000 $", img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=200&q=80", views: 521, date: "Kecha" },
        { id: 1, status: 'active', title: "3 xonali kvartira, Yunusobod", price: "155 000 000 so'm", img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=200&q=80", views: 342, date: "3 kun oldin" },
        { id: 13, status: 'archived', title: "Yumshoq divan", price: "3 800 000 so'm", img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=200&q=80", views: 95, date: "1 hafta oldin" },
        { id: 99, status: 'rejected', title: "Samsung telefon", price: "2 500 000 so'm", img: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=200&q=80", views: 0, date: "3 kun oldin" },
    ];

    let currentFilter = 'all';

    function renderMyListings(filter) {
        const container = document.getElementById('myListingsList');
        const filtered = filter === 'all' ? MY_LISTINGS : MY_LISTINGS.filter(l => l.status === filter);

        if (filtered.length === 0) {
            container.innerHTML = `<div style="text-align:center;padding:60px;color:var(--text-light)">
                <i class="fas fa-list" style="font-size:40px;display:block;margin-bottom:12px;opacity:0.3"></i>
                Bu kategoriyada e'lonlar yo'q</div>`;
            return;
        }

        container.innerHTML = filtered.map(l => {
            const statusMap = { active: ['status-active', 'Faol'], archived: ['status-archived', 'Arxivda'], rejected: ['status-rejected', 'Rad etilgan'] };
            const [cls, lbl] = statusMap[l.status];
            return `
            <div class="my-listing-row ${l.status}" onclick="window.location='listing.html?id=${l.id}'" style="cursor:pointer">
                <div class="ml-img"><img src="${l.img}" alt="${l.title}"></div>
                <div class="ml-info">
                    <div class="ml-title">${l.title}</div>
                    <div class="ml-price">${l.price}</div>
                    <div class="ml-meta">
                        <span><i class="fas fa-eye"></i> ${l.views} ko'rildi</span>
                        <span><i class="fas fa-clock"></i> ${l.date}</span>
                        ${l.status === 'rejected' ? '<span style="color:var(--danger)"><i class="fas fa-times-circle"></i> Qoidalar buzilgani uchun rad etildi</span>' : ''}
                    </div>
                </div>
                <div class="ml-status ${cls}">${lbl}</div>
                <div class="ml-actions" onclick="event.stopPropagation()">
                    <button class="ml-btn"><i class="fas fa-edit"></i> Tahrirlash</button>
                    <button class="ml-btn"><i class="fas fa-arrow-up"></i> Yuqori ko'tar</button>
                    <button class="ml-btn del" onclick="deleteMyListing(${l.id}, this)"><i class="fas fa-trash"></i> O'chirish</button>
                </div>
            </div>`;
        }).join('');
    }

    renderMyListings('all');

    document.querySelectorAll('.panel-tab').forEach(btn => {
        btn.addEventListener('click', function () {
            document.querySelectorAll('.panel-tab').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.dataset.filter;
            renderMyListings(currentFilter);
        });
    });

    // ---- Favorites Panel ----
    function renderFavorites() {
        const favs = getFavs();
        const container = document.getElementById('favListings');
        const noFavs = document.getElementById('noFavs');

        // Update nav count
        const favCountNav = document.getElementById('favCountNav');
        if (favCountNav) favCountNav.textContent = favs.length;

        if (favs.length === 0) {
            container.style.display = 'none';
            noFavs.style.display = 'block';
        } else {
            noFavs.style.display = 'none';
            container.style.display = 'grid';
            const favListings = LISTINGS_DATA.filter(l => favs.includes(l.id));
            container.innerHTML = favListings.map(createListingCard).join('');
        }
    }

    renderFavorites();

    // ---- Chat ----
    const dashChatSend = document.getElementById('dashChatSend');
    const dashChatInput = document.getElementById('dashChatInput');
    const chatWindowBody = document.getElementById('chatWindowBody');

    if (dashChatSend && dashChatInput) {
        dashChatSend.addEventListener('click', sendDashMessage);
        dashChatInput.addEventListener('keypress', e => { if (e.key === 'Enter') sendDashMessage(); });
    }

    function sendDashMessage() {
        const msg = dashChatInput.value.trim();
        if (!msg) return;
        const div = document.createElement('div');
        div.className = 'chat-bubble sent';
        const now = new Date();
        div.innerHTML = `<p>${msg}</p><time>${now.getHours()}:${String(now.getMinutes()).padStart(2,'0')}</time>`;
        chatWindowBody.appendChild(div);
        dashChatInput.value = '';
        chatWindowBody.scrollTop = chatWindowBody.scrollHeight;
    }

    // Contact items switch
    document.querySelectorAll('.contact-item').forEach(item => {
        item.addEventListener('click', function () {
            document.querySelectorAll('.contact-item').forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            this.querySelector('.contact-unread')?.remove();
        });
    });

    // ---- Settings form ----
    const settingsForm = document.getElementById('settingsForm');
    if (settingsForm) {
        settingsForm.addEventListener('submit', function (e) {
            e.preventDefault();
            showToast('Ma\'lumotlar saqlandi!');
        });
    }

    // Password show/hide
    document.querySelectorAll('.show-pw').forEach(btn => {
        btn.addEventListener('click', function () {
            const input = this.parentElement.querySelector('input');
            const isPassword = input.type === 'password';
            input.type = isPassword ? 'text' : 'password';
            this.innerHTML = isPassword ? '<i class="fas fa-eye-slash"></i>' : '<i class="fas fa-eye"></i>';
        });
    });

    // Delete listing
    window.deleteMyListing = function (id, btn) {
        const row = btn.closest('.my-listing-row');
        row.style.opacity = '0';
        row.style.transform = 'translateX(-20px)';
        row.style.transition = 'all 0.3s ease';
        setTimeout(() => { row.remove(); showToast("E'lon o'chirildi", 'info'); }, 300);
    };

});
