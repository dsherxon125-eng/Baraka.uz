/* ======================================
   BARAKA.UZ — POST AD PAGE JS
   ====================================== */

document.addEventListener('DOMContentLoaded', function () {

    const form = document.getElementById('postAdForm');
    const steps = document.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.p-step');
    const progressLines = document.querySelectorAll('.p-step-line');

    let currentStep = 1;

    // ---- STEP 1: CATEGORY PICKER ----
    const catItems = document.querySelectorAll('.cat-pick-item');
    const nextStep1 = document.getElementById('nextStep1');
    const catError = document.getElementById('catError');

    catItems.forEach(item => {
        item.addEventListener('click', () => {
            catError.style.display = 'none';
        });
    });

    nextStep1.addEventListener('click', () => {
        const selectedCat = document.querySelector('input[name="adCategory"]:checked');
        if (!selectedCat) {
            catError.style.display = 'flex';
            return;
        }
        goToStep(2);
    });

    // ---- STEP 2: MA'LUMOTLAR ----
    const nextStep2 = document.getElementById('nextStep2');
    const backStep2 = document.getElementById('backStep2');
    
    // Character counters
    const titleInput = document.getElementById('adTitle');
    const titleCount = document.getElementById('titleCount');
    titleInput.addEventListener('input', () => {
        titleCount.textContent = titleInput.value.length;
    });

    const descInput = document.getElementById('adDesc');
    const descCount = document.getElementById('descCount');
    descInput.addEventListener('input', () => {
        descCount.textContent = descInput.value.length;
    });

    // Price formatting (allow only numbers)
    const priceInput = document.getElementById('adPrice');
    priceInput.addEventListener('input', function() {
        this.value = this.value.replace(/[^0-9]/g, '');
    });

    backStep2.addEventListener('click', () => goToStep(1));
    nextStep2.addEventListener('click', () => {
        if (validateStep2()) {
            goToStep(3);
        }
    });

    function validateStep2() {
        let isValid = true;
        const requiredFields = [
            { id: 'adTitle', errorId: 'titleError' },
            { id: 'adDesc', errorId: 'descError' },
            { id: 'adPrice', errorId: 'priceError' },
            { id: 'adCity', errorId: 'cityError' },
            { id: 'adPhone', errorId: 'phoneError' },
            { id: 'adSellerName', errorId: 'sellerNameError' }
        ];

        requiredFields.forEach(field => {
            const el = document.getElementById(field.id);
            const errorEl = document.getElementById(field.errorId);
            if (!el.value.trim()) {
                errorEl.style.display = 'flex';
                el.classList.add('is-invalid');
                isValid = false;
            } else {
                errorEl.style.display = 'none';
                el.classList.remove('is-invalid');
            }
        });

        // Phone specific check
        const phone = document.getElementById('adPhone').value.trim();
        if (phone && phone.length < 9) {
            document.getElementById('phoneError').textContent = "Raqamni to'liq kiriting (9 xona)";
            document.getElementById('phoneError').style.display = 'flex';
            isValid = false;
        }

        if (!isValid) {
            const firstError = document.querySelector('.form-error[style*="flex"]');
            if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return isValid;
    }

    // ---- STEP 3: PHOTOS ----
    const backStep3 = document.getElementById('backStep3');
    const photoInput = document.getElementById('photoInput');
    const uploadArea = document.getElementById('photoUploadArea');
    const previewGrid = document.getElementById('photoPreviewGrid');

    let uploadedPhotos = [];

    uploadArea.addEventListener('click', () => photoInput.click());
    
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--primary)';
        uploadArea.style.background = '#eff6ff';
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.borderColor = '#cbd5e1';
        uploadArea.style.background = '#f8fafc';
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#cbd5e1';
        uploadArea.style.background = '#f8fafc';
        handlePhotos(e.dataTransfer.files);
    });

    photoInput.addEventListener('change', () => {
        handlePhotos(photoInput.files);
    });

    function handlePhotos(files) {
        if (uploadedPhotos.length + files.length > 8) {
            showToast("Maksimal 8 ta rasm qo'shish mumkin", 'info');
            return;
        }

        Array.from(files).forEach(file => {
            if (!file.type.startsWith('image/')) return;
            
            const reader = new FileReader();
            reader.onload = (e) => {
                const id = Date.now() + Math.random();
                const photoData = { id, src: e.target.result };
                uploadedPhotos.push(photoData);
                renderPhotos();
            };
            reader.readAsDataURL(file);
        });
    }

    function renderPhotos() {
        previewGrid.innerHTML = uploadedPhotos.map(photo => `
            <div class="photo-thumb">
                <img src="${photo.src}" alt="preview">
                <button type="button" class="photo-remove" onclick="removePhoto(${photo.id})">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `).join('');
    }

    window.removePhoto = (id) => {
        uploadedPhotos = uploadedPhotos.filter(p => p.id !== id);
        renderPhotos();
    };

    backStep3.addEventListener('click', () => goToStep(2));

    // ---- FINAL SUBMIT ----
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Show loading state
        const submitBtn = document.getElementById('submitBtn');
        const oldHtml = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-sync-alt fa-spin"></i> Yuklanmoqda...';

        setTimeout(() => {
            // Fill preview mini
            const miniPreview = document.getElementById('adPreviewMini');
            const title = document.getElementById('adTitle').value;
            const price = document.getElementById('adPrice').value;
            const currency = document.getElementById('adCurrency').value;
            const mainImg = uploadedPhotos.length > 0 ? uploadedPhotos[0].src : 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=200&q=80';

            miniPreview.innerHTML = `
                <img src="${mainImg}" alt="Ad preview">
                <div class="ad-preview-info">
                    <h4>${title}</h4>
                    <div class="ad-preview-price">${price} ${currency}</div>
                </div>
            `;

            goToStep(4);
            window.scrollTo({ top: 0, behavior: 'smooth' });
            showToast("E'loningiz qabul qilindi!", 'success');
        }, 1500);
    });

    // ---- NAVIGATION LOGIC ----
    function goToStep(step) {
        steps.forEach(s => s.classList.remove('active'));
        document.getElementById(`step${step}`).classList.add('active');

        // Update progress bar
        progressSteps.forEach((ps, idx) => {
            const stepNum = idx + 1;
            ps.classList.remove('active', 'done');
            if (stepNum < step) ps.classList.add('done');
            if (stepNum === step) ps.classList.add('active');
        });

        progressLines.forEach((pl, idx) => {
            const lineNum = idx + 1;
            pl.classList.remove('active');
            if (lineNum < step) pl.classList.add('active');
        });

        currentStep = step;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // "Post another" button
    document.getElementById('postAnotherBtn').addEventListener('click', () => {
        form.reset();
        uploadedPhotos = [];
        renderPhotos();
        titleCount.textContent = '0';
        descCount.textContent = '0';
        goToStep(1);
    });

    // Global toast placeholder (real toast is in listings.js)
    if (typeof showToast !== 'function') {
        window.showToast = (msg, type = 'success') => {
            const toast = document.getElementById('toast');
            const toastMsg = document.getElementById('toastMsg');
            if (!toast || !toastMsg) return;
            toastMsg.textContent = msg;
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 3000);
        };
    }
});
