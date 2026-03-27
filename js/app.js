// ======================================
// BARAKA.UZ — MAIN APP JAVASCRIPT
// ======================================

document.addEventListener('DOMContentLoaded', function () {

    // ---- Render listings on home page ----
    if (document.getElementById('vipListings')) {
        renderVIPListings();
    }
    if (document.getElementById('mainListings')) {
        renderMainListings('all', 8);
    }

    // ---- Tab buttons ----
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentTab = this.dataset.tab;
            visibleCount = 8;
            renderMainListings(currentTab, visibleCount);
        });
    });

    // ---- Load more ----
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function () {
            this.classList.add('loading');
            this.innerHTML = '<i class="fas fa-sync-alt"></i> Yuklanmoqda...';
            setTimeout(() => {
                visibleCount += 8;
                renderMainListings(currentTab, visibleCount);
                this.classList.remove('loading');
                this.innerHTML = '<i class="fas fa-sync-alt"></i> Ko\'proq ko\'rsatish';
            }, 600);
        });
    }

    // ---- City Modal ----
    const citySelector = document.querySelector('.header-location');
    const cityModal = document.getElementById('cityModal');
    const closeCityModal = document.getElementById('closeCityModal');

    if (citySelector && cityModal) {
        citySelector.addEventListener('click', () => cityModal.classList.add('open'));
        closeCityModal.addEventListener('click', () => cityModal.classList.remove('open'));
        cityModal.addEventListener('click', (e) => { if (e.target === cityModal) cityModal.classList.remove('open'); });

        document.querySelectorAll('.city-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                document.querySelectorAll('.city-btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                const city = this.dataset.city;
                document.getElementById('selectedCity').textContent = city;
                cityModal.classList.remove('open');
                showToast(`Shahar: ${city}`);
            });
        });
    }

    // ---- Search ----
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') performSearch();
        });
    }

    function performSearch() {
        const query = searchInput.value.trim().toLowerCase();
        if (!query) {
            renderMainListings(currentTab, visibleCount);
            return;
        }
        const results = LISTINGS_DATA.filter(l =>
            l.title.toLowerCase().includes(query) ||
            l.location.toLowerCase().includes(query) ||
            l.category.includes(query)
        );
        const container = document.getElementById('mainListings');
        if (container) {
            if (results.length === 0) {
                container.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text-light)">
                    <i class="fas fa-search" style="font-size:40px;margin-bottom:12px;display:block"></i>
                    "<strong>${query}</strong>" bo'yicha hech narsa topilmadi</div>`;
            } else {
                container.innerHTML = results.map(createListingCard).join('');
                showToast(`${results.length} ta e'lon topildi`);
            }
        }
    }

    // ---- Sticky header ----
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', () => {
            header.style.boxShadow = window.scrollY > 10
                ? '0 4px 20px rgba(0,0,0,0.15)'
                : '0 1px 3px rgba(0,0,0,0.08)';
        });
    }

    // ---- Category card click -> scroll to listings ----
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function (e) {
            e.preventDefault();
            const cat = this.dataset.cat;
            currentTab = cat;
            document.querySelectorAll('.tab-btn').forEach(b => {
                b.classList.toggle('active', b.dataset.tab === cat);
            });
            renderMainListings(cat, 8);
            const listingsSection = document.getElementById('listings');
            if (listingsSection) listingsSection.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // ---- Animate on scroll ----
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.category-card, .listing-card, .section-header').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

});
