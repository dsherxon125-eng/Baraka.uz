// ======================================
// BARAKA.UZ — LISTING DETAIL PAGE JS
// ======================================

const LISTING_DETAILS = {
    1: {
        title: "3 xonali zamonaviy kvartira, Yunusobod tumani",
        price: "155 000 000 so'm",
        location: "Toshkent, Yunusobod tumani",
        date: "Bugun, 10:32",
        views: 342,
        seller: "Sherxon Davronov",
        phone: "+998 91 034 67 77",
        badge: "VIP",
        badgeClass: "badge-vip",
        category: "Ko'chmas mulk",
        desc: `📍 Yunusobod tumani, 7-mavze, 5-qavat/9 qavatli uy.

Kvartira toza holatda, ta'mir qilingan. Iqtisodiy ta'mir, barcha qulayliklari bor.

✅ 3 ta yotoq xona
✅ Keng salon
✅ Zamonaviy oshxona
✅ 2 ta hammom
✅ Balkon bor
✅ Lift ishlaydi
✅ Qo'riqlanadigan parkovka
✅ Metro yaqin (5 daqiqa)

Ko'chmas mulk agentligi bilan ishlamaymiz. Faqat egasi!`,
        params: [
            ["Xona soni", "3 xona"],
            ["Maydon", "82 kv.m"],
            ["Qavat", "5 / 9"],
            ["Holati", "Ta'mirlangan"],
            ["Isinish", "Markaziy"],
            ["Hammom", "2 ta"],
            ["Balkon", "Bor"],
            ["Mebel", "Yo'q"],
        ],
        images: [
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
            "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
            "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
        ]
    },
    7: {
        title: "iPhone 15 Pro Max 256GB — Natural Titanium",
        price: "14 500 000 so'm",
        location: "Toshkent, Sergeli tumani",
        date: "Bugun, 09:15",
        views: 891,
        seller: "Tech Shop UZ",
        phone: "+998 93 456 78 90",
        badge: "VIP",
        badgeClass: "badge-vip",
        category: "Elektronika",
        desc: `📱 iPhone 15 Pro Max 256GB, Natural Titanium rangida. 

Hujjatlari to'liq bor. Xarid cheki mavjud. 

✅ 100% original APPLE mahsulot
✅ Garantiyasi: 1 yil
✅ Quti va barcha aksessuarlar bor
✅ Qoʻshimcha silikone cover bor
✅ Face ID ishlaydi
✅ Akkumulyator salomatligi: 100%

Savdolashamiz. Almashtirish yo'q.`,
        params: [
            ["Model", "iPhone 15 Pro Max"],
            ["Xotira", "256 GB"],
            ["RAM", "8 GB"],
            ["Rang", "Natural Titanium"],
            ["Holat", "Yangi"],
            ["Akkumulyator", "100%"],
            ["Garantiya", "1 yil"],
            ["Xarid yili", "2024"],
        ],
        images: [
            "https://images.unsplash.com/photo-1697567065927-41a7ff5d52c3?w=800&q=80",
            "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80",
            "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&q=80",
        ]
    }
};

// Default detail for any listing not found
const DEFAULT_DETAIL = {
    title: "Mahsulot nomlanmagan",
    price: "Narx kelishiladi",
    location: "Toshkent",
    date: "Bugun",
    views: 0,
    seller: "Foydalanuvchi",
    phone: "+998 91 034 67 77",
    badge: null,
    badgeClass: "",
    category: "Boshqa",
    desc: "Bu e'lon haqida ma'lumot mavjud emas.",
    params: [],
    images: ["https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=80"]
};

document.addEventListener('DOMContentLoaded', function () {
    // Get listing id from URL
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id')) || 1;

    // Find listing from flat data + details
    const listingBase = LISTINGS_DATA.find(l => l.id === id) || LISTINGS_DATA[0];
    const detail = LISTING_DETAILS[id] || { ...DEFAULT_DETAIL, ...listingBase, images: [listingBase.img || DEFAULT_DETAIL.images[0]] };

    // Populate page title
    document.title = `${detail.title} | Baraka.uz`;

    // Breadcrumb
    document.getElementById('breadCat').textContent = detail.category;
    document.getElementById('breadTitle').textContent = detail.title.substring(0, 40) + '...';

    // Sidebar info
    document.getElementById('detailPrice').textContent = detail.price;
    document.getElementById('detailTitle').textContent = detail.title;
    document.getElementById('detailLocation').textContent = detail.location;
    document.getElementById('detailDate').textContent = detail.date;
    document.getElementById('detailViews').textContent = detail.views;
    document.getElementById('detailId').textContent = `100${id}`;
    document.getElementById('sellerName').textContent = detail.seller;
    document.getElementById('mapLocation').textContent = detail.location;

    // Description
    document.getElementById('listingDesc').textContent = detail.desc;

    // Badge
    const badge = document.getElementById('listingBadge');
    if (detail.badge) {
        badge.textContent = detail.badge === 'VIP' ? '⭐ VIP' : detail.badge;
        badge.className = `gallery-overlay-badge card-badge ${detail.badgeClass}`;
    }

    // GALLERY
    let currentImg = 0;
    const images = detail.images;

    function updateGallery(idx) {
        currentImg = idx;
        document.getElementById('mainPhoto').src = images[idx];
        document.getElementById('galleryCounter').textContent = `${idx + 1} / ${images.length}`;
        document.querySelectorAll('.gallery-thumb').forEach((t, i) => {
            t.classList.toggle('active', i === idx);
        });
    }

    // Thumbs
    const thumbsContainer = document.getElementById('galleryThumbs');
    images.forEach((img, i) => {
        const div = document.createElement('div');
        div.className = `gallery-thumb ${i === 0 ? 'active' : ''}`;
        div.innerHTML = `<img src="${img}" alt="photo ${i+1}" loading="lazy">`;
        div.onclick = () => updateGallery(i);
        thumbsContainer.appendChild(div);
    });

    updateGallery(0);

    document.getElementById('galleryPrev').onclick = () => updateGallery((currentImg - 1 + images.length) % images.length);
    document.getElementById('galleryNext').onclick = () => updateGallery((currentImg + 1) % images.length);

    // Keyboard navigation
    document.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') document.getElementById('galleryPrev').click();
        if (e.key === 'ArrowRight') document.getElementById('galleryNext').click();
    });

    // Params
    const paramsContainer = document.getElementById('listingParams');
    if (detail.params && detail.params.length) {
        paramsContainer.innerHTML = detail.params.map(([label, value]) =>
            `<div class="param-row">
                <span class="param-label">${label}</span>
                <span class="param-value">${value}</span>
            </div>`
        ).join('');
    } else {
        paramsContainer.innerHTML = '<p style="color:var(--text-light)">Parametrlar mavjud emas</p>';
    }

    // Phone button
    let phoneRevealed = false;
    document.getElementById('phoneBtn').addEventListener('click', function () {
        if (!phoneRevealed) {
            document.getElementById('phoneText').textContent = detail.phone;
            phoneRevealed = true;
            this.style.background = '#1a7a30';
        } else {
            window.location.href = `tel:${detail.phone}`;
        }
    });

    // Favorite button (top)
    const favBtnTop = document.getElementById('favBtnTop');
    let isFaved = isFav(id);
    updateFavBtn();

    favBtnTop.addEventListener('click', function () {
        isFaved = !isFaved;
        let favs = getFavs();
        if (isFaved) {
            favs.push(id);
            showToast("Saralanganlarga qo'shildi!");
        } else {
            favs = favs.filter(f => f !== id);
            showToast("Saralanganlardan o'chirildi", 'info');
        }
        localStorage.setItem('baraka_favs', JSON.stringify(favs));
        updateFavBtn();
    });

    function updateFavBtn() {
        favBtnTop.innerHTML = isFaved
            ? '<i class="fas fa-heart"></i> Saralangan'
            : '<i class="far fa-heart"></i> Saralash';
        favBtnTop.classList.toggle('fav-active', isFaved);
    }

    // Share
    document.getElementById('shareBtn').addEventListener('click', function () {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(window.location.href);
            showToast("Havola nusxalandi!");
        }
    });

    // Message / Chat modal
    const chatModal = document.getElementById('chatModal');
    document.getElementById('msgBtn').addEventListener('click', () => chatModal.classList.add('open'));
    document.getElementById('closeChatModal').addEventListener('click', () => chatModal.classList.remove('open'));
    chatModal.addEventListener('click', e => { if (e.target === chatModal) chatModal.classList.remove('open'); });

    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');

    document.getElementById('chatSendBtn').addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', e => { if (e.key === 'Enter') sendMessage(); });

    function sendMessage() {
        const msg = chatInput.value.trim();
        if (!msg) return;
        const div = document.createElement('div');
        div.className = 'chat-msg sent';
        div.textContent = msg;
        chatMessages.appendChild(div);
        chatInput.value = '';
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Auto-reply
        setTimeout(() => {
            const reply = document.createElement('div');
            reply.className = 'chat-msg received';
            reply.textContent = 'Ha, mahsulot mavjud. Qachon ko\'rishimiz mumkin?';
            chatMessages.appendChild(reply);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 1200);
    }

    // Similar listings
    const similarContainer = document.getElementById('similarListings');
    if (similarContainer) {
        const similar = LISTINGS_DATA.filter(l => l.id !== id).slice(0, 4);
        similarContainer.innerHTML = similar.map(createListingCard).join('');
    }
});
