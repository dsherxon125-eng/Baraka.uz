// ======================================
// BARAKA.UZ — LISTINGS DATA & FUNCTIONS
// ======================================

// Global toast (available across all pages)
function showToast(msg, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');
    if (!toast || !toastMsg) return;
    toastMsg.textContent = msg;
    toast.querySelector('i').className = type === 'success' ? 'fas fa-check-circle' : 'fas fa-info-circle';
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2800);
}

const LISTINGS_DATA = [
    // Ko'chmas Mulk
    {
        id: 1, category: "kochmas-mulk", type: "vip",
        title: "3 xonali zamonaviy kvartira, Yunusobod tumani",
        price: "155 000 000", currency: "so'm", negotiable: false,
        img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&q=80",
        location: "Toshkent, Yunusobod", date: "Bugun", views: 342,
        badge: "vip"
    },
    {
        id: 2, category: "kochmas-mulk", type: "regular",
        title: "Ijaraga beriladi — 2 xonali kvartira, Chilonzor",
        price: "450 000", currency: "so'm/oy", negotiable: true,
        img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&q=80",
        location: "Toshkent, Chilonzor", date: "1 soat oldin", views: 89,
        badge: "new"
    },
    {
        id: 3, category: "kochmas-mulk", type: "regular",
        title: "Uy sotiladi — 4 xona, 280 kv.m, Mirzo Ulug'bek",
        price: "320 000 000", currency: "so'm", negotiable: false,
        img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&q=80",
        location: "Toshkent, Mirzo Ulug'bek", date: "3 soat oldin", views: 156,
        badge: null
    },

    // Transport
    {
        id: 4, category: "transport", type: "vip",
        title: "Chevrolet Equinox 2023 — To'liq jihozlangan",
        price: "39 000", currency: "$", negotiable: true,
        img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&q=80",
        location: "Toshkent", date: "Bugun", views: 521,
        badge: "vip"
    },
    {
        id: 5, category: "transport", type: "regular",
        title: "Nexia 3 2022 — Ideal holat, probeg 35 000 km",
        price: "13 500", currency: "$", negotiable: false,
        img: "https://images.unsplash.com/photo-1541443131876-44b03de101c5?w=400&q=80",
        location: "Samarqand", date: "2 soat oldin", views: 214,
        badge: null
    },
    {
        id: 6, category: "transport", type: "regular",
        title: "Malibu 2 2021, oq rang, 42 000 km",
        price: "18 000", currency: "$", negotiable: true,
        img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&q=80",
        location: "Toshkent, Shayxontohur", date: "5 soat oldin", views: 330,
        badge: "urgent"
    },

    // Elektronika
    {
        id: 7, category: "elektronika", type: "vip",
        title: "iPhone 15 Pro Max 256GB — Natural Titanium",
        price: "14 500 000", currency: "so'm", negotiable: false,
        img: "https://images.unsplash.com/photo-1697567065927-41a7ff5d52c3?w=400&q=80",
        location: "Toshkent, Sergeli", date: "Bugun", views: 891,
        badge: "vip"
    },
    {
        id: 8, category: "elektronika", type: "regular",
        title: 'Samsung 55" QLED 4K Smart TV 2023',
        price: "5 200 000", currency: "so'm", negotiable: true,
        img: "https://images.unsplash.com/photo-1593784991095-a205069533cd?w=400&q=80",
        location: "Andijon", date: "1 kun oldin", views: 167,
        badge: "new"
    },
    {
        id: 9, category: "elektronika", type: "regular",
        title: "MacBook Air M2 256GB, Space Grey, 2023",
        price: "12 800 000", currency: "so'm", negotiable: false,
        img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80",
        location: "Toshkent, Uchtepa", date: "3 soat oldin", views: 445,
        badge: null
    },

    // Ish va vakansiya
    {
        id: 10, category: "ish", type: "regular",
        title: "Frontend Dasturchi kerak (React, Vue)",
        price: "10 000 000", currency: "so'm/oy", negotiable: true,
        img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&q=80",
        location: "Toshkent (Remote)", date: "Bugun", views: 678,
        badge: "new"
    },
    {
        id: 11, category: "ish", type: "regular",
        title: "Oshpaz kerak — Restoran, tajribali",
        price: "4 500 000", currency: "so'm/oy", negotiable: false,
        img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80",
        location: "Toshkent, Yakkasaroy", date: "2 soat oldin", views: 123,
        badge: null
    },
    {
        id: 12, category: "ish", type: "regular",
        title: "Savdo vakili — Toshkent shahri bo'ylab",
        price: "Kelishiladi", currency: "", negotiable: true,
        img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&q=80",
        location: "Toshkent", date: "4 soat oldin", views: 201,
        badge: null
    },

    // Uy va Bog'
    {
        id: 13, category: "uy-bog", type: "regular",
        title: "Yumshoq divan — yangi, qora rang, Echo stili",
        price: "3 800 000", currency: "so'm", negotiable: true,
        img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80",
        location: "Toshkent, Olmazor", date: "Kecha", views: 95,
        badge: null
    },
    {
        id: 14, category: "uy-bog", type: "regular",
        title: "Poliz uchun ko'chat — pomidor, bodring, qalampir",
        price: "500 000", currency: "so'm", negotiable: true,
        img: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80",
        location: "Toshkent viloyati", date: "1 kun oldin", views: 67,
        badge: null
    },

    // Kiyim va Moda
    {
        id: 15, category: "shaxsiy", type: "regular",
        title: "Nike Air Force 1 — 43 razmer, original",
        price: "1 200 000", currency: "so'm", negotiable: false,
        img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
        location: "Toshkent, Yakkasaroy", date: "3 soat oldin", views: 340,
        badge: "new"
    },
    {
        id: 16, category: "shaxsiy", type: "regular",
        title: "Erkaklar uchun klassik kostyum — M razmer",
        price: "850 000", currency: "so'm", negotiable: true,
        img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
        location: "Namangan", date: "Bugun", views: 88,
        badge: null
    }
];

// Format price
function formatPrice(price, currency, negotiable) {
    if (price === "Kelishiladi") return price;
    return `${price} ${currency}`;
}

// Create listing card HTML
function createListingCard(listing) {
    const badgeHTML = listing.badge
        ? `<span class="card-badge badge-${listing.badge}">${listing.badge === 'vip' ? '⭐ VIP' : listing.badge === 'new' ? 'Yangi' : '🔥 Shoshilinch'}</span>`
        : '';
    return `
    <div class="listing-card ${listing.badge === 'vip' ? 'vip' : ''}" onclick="window.location.href='listing.html?id=${listing.id}'" id="card-${listing.id}">
        <div class="card-img-wrap">
            <img src="${listing.img}" alt="${listing.title}" loading="lazy">
            ${badgeHTML}
            <button class="fav-btn" onclick="toggleFav(event, ${listing.id})" id="fav-${listing.id}" title="Saralanganlarga qo'shish">
                <i class="${isFav(listing.id) ? 'fas' : 'far'} fa-heart"></i>
            </button>
        </div>
        <div class="card-body">
            <div class="card-price ${listing.negotiable ? 'negotiable' : ''}">${formatPrice(listing.price, listing.currency, listing.negotiable)}</div>
            <div class="card-title">${listing.title}</div>
            <div class="card-meta">
                <span class="card-location"><i class="fas fa-map-marker-alt"></i> ${listing.location}</span>
                <span class="card-date">${listing.date}</span>
            </div>
        </div>
    </div>`;
}

// Favorites (localStorage)
function getFavs() {
    return JSON.parse(localStorage.getItem('baraka_favs') || '[]');
}
function isFav(id) {
    return getFavs().includes(id);
}
function toggleFav(event, id) {
    event.stopPropagation();
    let favs = getFavs();
    const btn = document.getElementById(`fav-${id}`);
    if (favs.includes(id)) {
        favs = favs.filter(f => f !== id);
        if (btn) { btn.innerHTML = '<i class="far fa-heart"></i>'; btn.classList.remove('active'); }
        showToast("Saralanganlardan o'chirildi", 'info');
    } else {
        favs.push(id);
        if (btn) { btn.innerHTML = '<i class="fas fa-heart"></i>'; btn.classList.add('active'); }
        showToast("Saralanganlarga qo'shildi!");
    }
    localStorage.setItem('baraka_favs', JSON.stringify(favs));
}

// Toast notification
function showToast(msg, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');
    if (!toast || !toastMsg) return;
    toastMsg.textContent = msg;
    toast.querySelector('i').className = type === 'success' ? 'fas fa-check-circle' : 'fas fa-info-circle';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2800);
}

// Render VIP listings
function renderVIPListings() {
    const container = document.getElementById('vipListings');
    if (!container) return;
    const vip = LISTINGS_DATA.filter(l => l.badge === 'vip');
    container.innerHTML = vip.map(createListingCard).join('');
}

// Render main listings with tab filtering
let currentTab = 'all';
let visibleCount = 8;

function renderMainListings(tab = 'all', count = 8) {
    const container = document.getElementById('mainListings');
    if (!container) return;

    let filtered = tab === 'all'
        ? LISTINGS_DATA.filter(l => l.badge !== 'vip')
        : LISTINGS_DATA.filter(l => l.category === tab);

    container.innerHTML = '';

    if (filtered.length === 0) {
        container.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text-light)"><i class="fas fa-search" style="font-size:40px;margin-bottom:12px;display:block"></i>Bu kategoriyada e\'lonlar topilmadi</div>';
        return;
    }

    container.innerHTML = filtered.slice(0, count).map(createListingCard).join('');

    const loadBtn = document.getElementById('loadMoreBtn');
    if (loadBtn) {
        loadBtn.style.display = filtered.length > count ? 'inline-flex' : 'none';
    }
}
