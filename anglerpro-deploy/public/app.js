// ==========================================================================
// AnglerPro - Main App (Firebase Auth + Firestore)
// ==========================================================================
import {
    fetchProductsFromFirestore,
    seedProductsToFirestore,
    saveOrderToFirestore,
    registerUser,
    loginUser,
    logoutUser,
    onAuthChange
} from './firebase.js';

// ==========================================================================
// Application State
// ==========================================================================
let products = [];
let cartItems = [];     // [{ product, quantity }]
let currentUser = null;

const fallbackProducts = [
    {
        id: 101,
        category: 'rod',
        categoryName: 'คันเบ็ด',
        title: 'คันเบ็ดคาร์บอน Elite Pro',
        image: 'images/rod-telescopic-gold.png',
        originalPrice: 12900,
        discountedPrice: 9990,
        discountPct: 23,
        rating: 4.8,
        isNew: true,
        isHot: true,
        emoji: '🎣',
        gradient: 'linear-gradient(135deg, #0B2545 0%, #134074 100%)'
    },
    {
        id: 102,
        category: 'reel',
        categoryName: 'รอก',
        title: 'รอกสปินนิ่ง Smooth Cast',
        image: 'images/reel-baitcast-chrome.png',
        originalPrice: 8900,
        discountedPrice: 6990,
        discountPct: 21,
        rating: 4.7,
        isNew: true,
        isHot: false,
        emoji: '🪝',
        gradient: 'linear-gradient(135deg, #134074 0%, #0B2545 100%)'
    },
    {
        id: 103,
        category: 'lure',
        categoryName: 'เหยื่อปลอม',
        title: 'Crankbait Rainbow Runner',
        image: 'images/lure-crankbait-blue.png',
        originalPrice: 650,
        discountedPrice: 490,
        discountPct: 25,
        rating: 4.9,
        isNew: false,
        isHot: true,
        emoji: '🐟',
        gradient: 'linear-gradient(135deg, #EE9B00 0%, #CA7D00 100%)'
    },
    {
        id: 104,
        category: 'bait',
        categoryName: 'อาหารตกปลา',
        title: 'เหยื่อป่น น้องมายด์ ขนมปังกลิ่นกล้วย',
        image: 'images/bait-nongmind.jpg',
        originalPrice: 65,
        discountedPrice: 45,
        discountPct: 31,
        rating: 4.8,
        isNew: true,
        isHot: false,
        emoji: '🍌',
        gradient: 'linear-gradient(135deg, #10B981 0%, #059669 100%)'
    },
    {
        id: 105,
        category: 'rod',
        categoryName: 'คันเบ็ด',
        title: 'คันเบ็ดเทคโนโลยีแคบไลน์',
        image: 'images/rod-cork-spinning.png',
        originalPrice: 10900,
        discountedPrice: 7990,
        discountPct: 27,
        rating: 4.5,
        isNew: false,
        isHot: true,
        emoji: '🎣',
        gradient: 'linear-gradient(135deg, #1F2937 0%, #0B2545 100%)'
    },
    {
        id: 106,
        category: 'lure',
        categoryName: 'เหยื่อปลอม',
        title: 'Spinnerbait Glow Shiner',
        image: 'images/lure-jerkbait-green.png',
        originalPrice: 780,
        discountedPrice: 590,
        discountPct: 24,
        rating: 4.8,
        isNew: true,
        isHot: false,
        emoji: '✨',
        gradient: 'linear-gradient(135deg, #134074 0%, #1D4ED8 100%)'
    },
    {
        id: 107,
        category: 'reel',
        categoryName: 'รอก',
        title: 'รอกเบทคาสติ้ง Turbo X',
        image: 'images/reel-baitcast-chroma.png',
        originalPrice: 11500,
        discountedPrice: 8990,
        discountPct: 22,
        rating: 4.7,
        isNew: false,
        isHot: true,
        emoji: '⚙️',
        gradient: 'linear-gradient(135deg, #0F172A 0%, #334155 100%)'
    },
    {
        id: 108,
        category: 'bait',
        categoryName: 'อาหารตกปลา',
        title: 'เหยื่อตกปลา แปดแล้ว ไผ่เขียวสูตรเข้มข้น',
        image: 'images/bait-eightgreen.jpg',
        originalPrice: 95,
        discountedPrice: 69,
        discountPct: 27,
        rating: 4.7,
        isNew: true,
        isHot: true,
        emoji: '🎋',
        gradient: 'linear-gradient(135deg, #0F766E 0%, #14B8A6 100%)'
    },
    {
        id: 109,
        category: 'rod',
        categoryName: 'คันเบ็ด',
        title: 'คันเบ็ดทะเล Heavy-Duty Jigging',
        image: 'images/rod-baitcast-pro.png',
        originalPrice: 5500,
        discountedPrice: 4290,
        discountPct: 22,
        rating: 4.8,
        isNew: false,
        isHot: true,
        emoji: '🎣',
        gradient: 'linear-gradient(135deg, #1c3a6e 0%, #1e5799 100%)'
    },
    {
        id: 110,
        category: 'reel',
        categoryName: 'รอก',
        title: 'รอกสปินนิ่ง All-Alloy 3000',
        image: 'images/reel-electric-power.png',
        originalPrice: 1890,
        discountedPrice: 1450,
        discountPct: 23,
        rating: 4.8,
        isNew: false,
        isHot: true,
        emoji: '⚙️',
        gradient: 'linear-gradient(135deg, #2c3e50 0%, #3498db 100%)'
    },
    {
        id: 111,
        category: 'lure',
        categoryName: 'เหยื่อปลอม',
        title: 'เหยื่อช้อน Spoon Lure Silver Flash',
        image: 'images/lure-spoon-silver.png',
        originalPrice: 180,
        discountedPrice: 129,
        discountPct: 28,
        rating: 4.6,
        emoji: '🥄',
        gradient: 'linear-gradient(135deg, #37474f 0%, #78909c 100%)'
    },
    {
        id: 112,
        category: 'bait',
        categoryName: 'อาหารตกปลา',
        title: 'เหยื่อตกปลา OSAKA สูตรปลานิล',
        image: 'images/bait-osaka.png',
        originalPrice: 220,
        discountedPrice: 165,
        discountPct: 25,
        rating: 4.9,
        emoji: '🐟',
        gradient: 'linear-gradient(135deg, #f57f17 0%, #ffa000 100%)'
    }
];

// Preference helper to ensure product cards show fishing-gear images
function normalizeProductImage(product) {
    const map = {
        rod: 'images/rod-telescopic-gold.png',
        reel: 'images/reel-baitcast-chrome.png',
        lure: 'images/lure-crankbait-blue.png',
        bait: 'images/bait-groundbait.png'
    };
    const imageById = {
        1: 'images/rod-telescopic-gold.png',
        2: 'images/rod-cork-spinning.png',
        3: 'images/rod-baitcast-pro.png',
        6: 'images/reel-baitcast-chrome.png',
        7: 'images/reel-electric-power.png',
        8: 'images/reel-baitcast-chroma.png',
        11: 'images/lure-crankbait-blue.png',
        12: 'images/lure-jerkbait-green.png',
        13: 'images/lure-spoon-silver.png',
        101: 'images/rod-telescopic-gold.png',
        102: 'images/reel-baitcast-chrome.png',
        103: 'images/lure-crankbait-blue.png',
        105: 'images/rod-cork-spinning.png',
        106: 'images/lure-jerkbait-green.png',
        107: 'images/reel-baitcast-chroma.png',
        109: 'images/rod-baitcast-pro.png',
        110: 'images/reel-electric-power.png',
        111: 'images/lure-spoon-silver.png'
    };
    if (!product) return map.rod;
    const cat = (product.category || '').toLowerCase();
    if (imageById[product.id]) {
        const img = (product.image || '').toLowerCase();
        // Prefer product-specific local art over generic/external URLs
        if (!img || img.startsWith('http') || img.includes('unsplash') ||
            img === 'images/lure-crankbait.png' || img === 'images/rod-premium.png' ||
            img === 'images/reel-spinning.png') {
            return imageById[product.id];
        }
    }
    if (product.image && typeof product.image === 'string') {
        const img = product.image.toLowerCase();
        // If the image filename already references a fishing asset, keep it
        if (img.includes('rod') || img.includes('reel') || img.includes('lure') || img.includes('bait') || img.includes('เหยื่อ') || img.includes('คัน')) {
            return product.image;
        }
        // If it's a local images/ path that doesn't reference gear, still prefer category map
        if (img.startsWith('images/')) {
            return map[cat] || product.image;
        }
        // For external photos (unsplash/pexels) prefer the local category mapping
        if (img.startsWith('http') || img.includes('unsplash') || img.includes('pexels') || img.includes('pixabay')) {
            return map[cat] || map.rod;
        }
    }
    return map[cat] || map.rod;
}

// ==========================================================================
// DOM Elements - Header
// ==========================================================================
const cartCountBadge   = document.getElementById('cart-count');
const toastNotification = document.getElementById('cart-toast');
const productsGrid     = document.getElementById('products-grid');
const openLoginBtn     = document.getElementById('open-login-btn');
const openRegisterBtn  = document.getElementById('open-register-btn');
const authGuestBtns    = document.getElementById('auth-guest-btns');
const authUserMenu     = document.getElementById('auth-user-menu');
const userDisplayName  = document.getElementById('user-display-name');
const dropdownUserEmail= document.getElementById('dropdown-user-email');
const userAvatarBtn    = document.getElementById('user-avatar-btn');
const userDropdown     = document.getElementById('user-dropdown');
const logoutBtn        = document.getElementById('logout-btn');

// DOM - Quick View Modal
const quickViewModal       = document.getElementById('quick-view-modal');
const modalCloseBtn        = document.getElementById('modal-close-btn');
const modalProductImg      = document.getElementById('modal-product-img');
const modalProductCat      = document.getElementById('modal-product-cat');
const modalProductTitle    = document.getElementById('modal-product-title');
const modalProductDiscounted = document.getElementById('modal-product-discounted');
const modalProductOriginal = document.getElementById('modal-product-original');
const modalProductDiscountPct = document.getElementById('modal-product-discount-pct');
const modalProductDesc     = document.getElementById('modal-product-desc');
const modalProductSpecs    = document.getElementById('modal-product-specs');
const modalAddToCartBtn    = document.getElementById('modal-add-to-cart-btn');
const qtyInput             = document.getElementById('qty-input');
const qtyPlusBtn           = document.getElementById('qty-plus');
const qtyMinusBtn          = document.getElementById('qty-minus');
let   selectedProductId    = null;

// DOM - Auth Modal
const authModal            = document.getElementById('auth-modal');
const authModalClose       = document.getElementById('auth-modal-close');
const authLoginPanel       = document.getElementById('auth-login-panel');
const authRegisterPanel    = document.getElementById('auth-register-panel');
const loginForm            = document.getElementById('login-form');
const registerForm         = document.getElementById('register-form');
const switchToRegisterBtn  = document.getElementById('switch-to-register');
const switchToLoginBtn     = document.getElementById('switch-to-login');
const loginError           = document.getElementById('login-error');
const registerError        = document.getElementById('register-error');

// DOM - Cart Sidebar
const cartBtn              = document.getElementById('cart-btn');
const cartSidebar          = document.getElementById('cart-sidebar');
const cartOverlay          = document.getElementById('cart-overlay');
const cartCloseBtn         = document.getElementById('cart-close-btn');
const cartItemsList        = document.getElementById('cart-items-list');
const cartItemCount        = document.getElementById('cart-item-count');
const cartTotalPrice       = document.getElementById('cart-total-price');
const checkoutBtn          = document.getElementById('checkout-btn');
const continueShoppingBtn  = document.getElementById('continue-shopping-btn');

// DOM - Checkout Modal
const checkoutModal        = document.getElementById('checkout-modal');
const checkoutModalClose   = document.getElementById('checkout-modal-close');
const checkoutForm         = document.getElementById('checkout-form');
const checkoutOrderSummary = document.getElementById('checkout-order-summary');
const coSubtotal           = document.getElementById('co-subtotal');
const coTotal              = document.getElementById('co-total');
const checkoutPanel        = document.getElementById('checkout-panel');
const orderSuccessPanel    = document.getElementById('order-success-panel');
const orderIdText          = document.getElementById('order-id-text');
const orderDoneBtn         = document.getElementById('order-done-btn');
const checkoutError        = document.getElementById('checkout-error');

// DOM - Mobile Nav
const mobileMenuBtn    = document.getElementById('mobile-menu-btn');
const mobileNavDrawer  = document.getElementById('mobile-nav-drawer');
const mobileNavClose   = document.getElementById('mobile-nav-close');
const mobileNavOverlay = document.getElementById('mobile-nav-overlay');
const searchInput      = document.getElementById('search-input');
const searchBtn        = document.getElementById('search-btn');

// ==========================================================================
// Expose functions globally (for inline onclick)
// ==========================================================================
window.openQuickView = openQuickView;
window.addToCart = addToCart;
window.initApp = initApp;

// ==========================================================================
// Bootstrap
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    initApp();
    setupEventListeners();
    setupAuthListeners();
    loadCartFromStorage();
});

// ==========================================================================
// Initialize App (Firestore)
// ==========================================================================
async function initApp() {
    try {
        showProductsLoading();
        await seedProductsToFirestore();
        const firestoreProducts = await fetchProductsFromFirestore();
        products = firestoreProducts.length > 0 ? firestoreProducts : fallbackProducts;
        renderProductCards(products);
    } catch (error) {
        console.error('❌ Firestore error:', error);
        showProductsError(`ไม่สามารถโหลดสินค้าได้<br><small>${error.message}</small>`);
    }
}

// ==========================================================================
// Loading / Error UI
// ==========================================================================
function showProductsLoading() {
    if (!productsGrid) return;
    productsGrid.innerHTML = `
        <div style="grid-column:1/-1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:80px 20px;gap:18px;">
            <div style="width:52px;height:52px;border:4px solid rgba(255,255,255,0.1);border-top-color:#f59e0b;border-radius:50%;animation:spin 0.8s linear infinite;"></div>
            <p style="color:rgba(255,255,255,0.55);font-size:0.95rem;margin:0;">กำลังโหลดสินค้าจาก Firebase Firestore...</p>
        </div>`;
    if (!document.getElementById('spin-style')) {
        const s = document.createElement('style');
        s.id = 'spin-style';
        s.textContent = '@keyframes spin{to{transform:rotate(360deg)}}';
        document.head.appendChild(s);
    }
}

function showProductsError(msg) {
    if (!productsGrid) return;
    productsGrid.innerHTML = `
        <div style="grid-column:1/-1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:80px 20px;gap:14px;">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            <p style="color:#ef4444;font-size:0.95rem;text-align:center;margin:0;">${msg}</p>
            <button onclick="initApp()" style="padding:9px 22px;border:1px solid #f59e0b;background:transparent;color:#f59e0b;border-radius:8px;cursor:pointer;font-size:0.875rem;">ลองใหม่</button>
        </div>`;
}

// ==========================================================================
// Render Product Cards
// ==========================================================================
function renderStars(rating) {
    const r = rating || 4.5;
    const full = Math.floor(r);
    const half = r % 1 >= 0.5;
    let stars = '';
    for (let i = 0; i < full; i++) stars += '★';
    if (half) stars += '★';
    while (stars.length < 5) stars += '☆';
    return stars;
}

function renderProductCards(productsData) {
    if (!productsGrid) return;
    productsGrid.innerHTML = '';

    const countEl = document.getElementById('product-count');
    if (countEl) countEl.textContent = productsData.length;

    productsData.forEach((product, index) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.setAttribute('data-category', product.category);
        card.setAttribute('data-id', product.id);
        card.style.animationDelay = `${(index % 12) * 0.05}s`;

        const gradient = product.gradient || 'linear-gradient(135deg, #0B2545 0%, #134074 100%)';
        const emoji = product.emoji || '🎣';
        const imgSrc = normalizeProductImage(product);
        const badges = [
            product.isNew ? '<span class="product-badge product-badge-new">NEW</span>' : '',
            product.isHot ? '<span class="product-badge product-badge-hot">HOT</span>' : '',
            `<span class="product-badge product-badge-sale">-${product.discountPct}%</span>`
        ].filter(Boolean).join('');

        card.innerHTML = `
             <div class="product-image-wrapper" style="background:${gradient}">
                <span class="product-emoji" aria-hidden="true">${emoji}</span>
             <img src="${imgSrc}" alt="${product.title}" class="product-img" loading="lazy"
                     onerror="this.classList.add('img-failed')">
                <div class="product-badges">${badges}</div>
                <div class="product-overlay">
                    <button class="btn-overlay-view" onclick="openQuickView(${product.id})">ดูสินค้า</button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-meta-row">
                    <span class="product-category product-cat-${product.category}">${product.categoryName}</span>
                    ${product.rating ? `<span class="product-rating" title="${product.rating}/5">${renderStars(product.rating)}</span>` : ''}
                </div>
                <h3 class="product-title">${product.title}</h3>
                <div class="product-price">
                    <span class="price-discounted">฿${product.discountedPrice.toLocaleString()}</span>
                    <span class="price-original">฿${product.originalPrice.toLocaleString()}</span>
                </div>
                <div class="product-actions">
                    <button class="btn btn-secondary btn-quick-view" onclick="openQuickView(${product.id})">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                        ดูรายละเอียด
                    </button>
                    <button class="btn btn-primary btn-add-cart-quick" onclick="addToCart(${product.id}, 1)" aria-label="Add to cart">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                    </button>
                </div>
            </div>`;
        productsGrid.appendChild(card);
    });
}

// ==========================================================================
// Auth State Listener
// ==========================================================================
function setupAuthListeners() {
    onAuthChange((user) => {
        currentUser = user;
        if (user) {
            // ล็อกอินแล้ว
            authGuestBtns.classList.add('hidden');
            authUserMenu.classList.remove('hidden');
            userDisplayName.textContent = user.displayName || user.email.split('@')[0];
            dropdownUserEmail.textContent = user.email;
        } else {
            // ออกจากระบบ
            authGuestBtns.classList.remove('hidden');
            authUserMenu.classList.add('hidden');
        }
    });
}

// ==========================================================================
// Event Listeners
// ==========================================================================
function setupEventListeners() {
    // --- Auth Buttons ---
    openLoginBtn?.addEventListener('click', () => openAuthModal('login'));
    openRegisterBtn?.addEventListener('click', () => openAuthModal('register'));
    authModalClose?.addEventListener('click', closeAuthModal);
    authModal?.addEventListener('click', (e) => { if (e.target === authModal) closeAuthModal(); });
    switchToRegisterBtn?.addEventListener('click', () => showAuthPanel('register'));
    switchToLoginBtn?.addEventListener('click', () => showAuthPanel('login'));

    // --- Login Form ---
    loginForm?.addEventListener('submit', handleLogin);

    // --- Register Form ---
    registerForm?.addEventListener('submit', handleRegister);

    // --- Logout ---
    logoutBtn?.addEventListener('click', handleLogout);

    // --- User Dropdown Toggle ---
    userAvatarBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        userDropdown?.classList.toggle('open');
    });
    document.addEventListener('click', () => {
        userDropdown?.classList.remove('open');
    });

    // --- Cart Sidebar ---
    cartBtn?.addEventListener('click', openCartSidebar);
    cartCloseBtn?.addEventListener('click', closeCartSidebar);
    cartOverlay?.addEventListener('click', closeCartSidebar);
    continueShoppingBtn?.addEventListener('click', closeCartSidebar);
    checkoutBtn?.addEventListener('click', openCheckoutModal);

    // --- Checkout Modal ---
    checkoutModalClose?.addEventListener('click', closeCheckoutModal);
    checkoutModal?.addEventListener('click', (e) => { if (e.target === checkoutModal) closeCheckoutModal(); });
    checkoutForm?.addEventListener('submit', handlePlaceOrder);
    orderDoneBtn?.addEventListener('click', () => {
        closeCheckoutModal();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // --- Quick View Modal ---
    modalCloseBtn?.addEventListener('click', closeQuickView);
    quickViewModal?.addEventListener('click', (e) => { if (e.target === quickViewModal) closeQuickView(); });
    modalAddToCartBtn?.addEventListener('click', () => {
        if (selectedProductId) {
            addToCart(selectedProductId, parseInt(qtyInput?.value) || 1);
            closeQuickView();
        }
    });
    qtyPlusBtn?.addEventListener('click', () => {
        qtyInput.value = (parseInt(qtyInput.value) || 1) + 1;
    });
    qtyMinusBtn?.addEventListener('click', () => {
        const v = parseInt(qtyInput.value) || 1;
        if (v > 1) qtyInput.value = v - 1;
    });

    // --- Mobile Menu ---
    mobileMenuBtn?.addEventListener('click', () => toggleMobileMenu(true));
    mobileNavClose?.addEventListener('click', () => toggleMobileMenu(false));
    mobileNavOverlay?.addEventListener('click', () => toggleMobileMenu(false));

    // --- Nav Filter Links ---
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const filter = link.getAttribute('data-filter');
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            syncFilterTabs(filter);
            filterProducts(filter);
        });
    });
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const filter = tab.getAttribute('data-filter');
            document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            syncNavLinks(filter);
            filterProducts(filter);
        });
    });
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const filter = card.getAttribute('data-category');
            syncFilterTabs(filter);
            syncNavLinks(filter);
            filterProducts(filter);
            document.getElementById('new-arrivals')?.scrollIntoView({ behavior: 'smooth' });
        });
    });
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const filter = link.getAttribute('data-filter');
            document.querySelectorAll('.mobile-nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            toggleMobileMenu(false);
            syncFilterTabs(filter);
            syncNavLinks(filter);
            filterProducts(filter);
            document.getElementById('new-arrivals')?.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // --- Search ---
    searchBtn?.addEventListener('click', performSearch);
    searchInput?.addEventListener('keypress', (e) => { if (e.key === 'Enter') performSearch(); });
}

// ==========================================================================
// Auth Handlers
// ==========================================================================
function openAuthModal(panel = 'login') {
    authModal?.classList.add('open');
    document.body.style.overflow = 'hidden';
    showAuthPanel(panel);
    clearAuthErrors();
}
function closeAuthModal() {
    authModal?.classList.remove('open');
    document.body.style.overflow = '';
    clearAuthErrors();
    loginForm?.reset();
    registerForm?.reset();
}
function showAuthPanel(panel) {
    if (panel === 'login') {
        authLoginPanel?.classList.remove('hidden');
        authRegisterPanel?.classList.add('hidden');
    } else {
        authLoginPanel?.classList.add('hidden');
        authRegisterPanel?.classList.remove('hidden');
    }
}
function clearAuthErrors() {
    if (loginError) { loginError.textContent = ''; loginError.classList.add('hidden'); }
    if (registerError) { registerError.textContent = ''; registerError.classList.add('hidden'); }
}

async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email')?.value.trim();
    const password = document.getElementById('login-password')?.value;
    const submitBtn = document.getElementById('login-submit-btn');
    setButtonLoading(submitBtn, true);
    loginError?.classList.add('hidden');
    try {
        await loginUser(email, password);
        closeAuthModal();
        showToast('✅ เข้าสู่ระบบสำเร็จ! ยินดีต้อนรับกลับ');
    } catch (err) {
        showAuthError(loginError, translateFirebaseError(err.code));
    } finally {
        setButtonLoading(submitBtn, false);
    }
}

async function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('register-name')?.value.trim();
    const email = document.getElementById('register-email')?.value.trim();
    const password = document.getElementById('register-password')?.value;
    const confirm = document.getElementById('register-confirm')?.value;
    const submitBtn = document.getElementById('register-submit-btn');

    if (password !== confirm) {
        showAuthError(registerError, 'รหัสผ่านไม่ตรงกัน กรุณาตรวจสอบอีกครั้ง');
        return;
    }
    setButtonLoading(submitBtn, true);
    registerError?.classList.add('hidden');
    try {
        await registerUser(email, password, name);
        closeAuthModal();
        showToast(`🎉 สมัครสมาชิกสำเร็จ! ยินดีต้อนรับ ${name}`);
    } catch (err) {
        showAuthError(registerError, translateFirebaseError(err.code));
    } finally {
        setButtonLoading(submitBtn, false);
    }
}

async function handleLogout() {
    try {
        await logoutUser();
        showToast('ออกจากระบบเรียบร้อยแล้ว');
    } catch (err) {
        console.error('Logout error:', err);
    }
}

function showAuthError(el, msg) {
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
}

function translateFirebaseError(code) {
    const errors = {
        'auth/email-already-in-use': 'อีเมลนี้มีผู้ใช้งานแล้ว กรุณาใช้อีเมลอื่น',
        'auth/invalid-email': 'รูปแบบอีเมลไม่ถูกต้อง',
        'auth/weak-password': 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร',
        'auth/user-not-found': 'ไม่พบบัญชีนี้ในระบบ',
        'auth/wrong-password': 'รหัสผ่านไม่ถูกต้อง',
        'auth/invalid-credential': 'อีเมลหรือรหัสผ่านไม่ถูกต้อง',
        'auth/too-many-requests': 'พยายามเข้าสู่ระบบบ่อยเกินไป กรุณาลองใหม่ภายหลัง',
        'auth/network-request-failed': 'เกิดข้อผิดพลาดของเครือข่าย กรุณาตรวจสอบอินเทอร์เน็ต',
    };
    return errors[code] || `เกิดข้อผิดพลาด: ${code}`;
}

function setButtonLoading(btn, loading) {
    if (!btn) return;
    const text = btn.querySelector('.btn-text');
    const load = btn.querySelector('.btn-loading');
    btn.disabled = loading;
    if (loading) {
        text?.classList.add('hidden');
        load?.classList.remove('hidden');
    } else {
        text?.classList.remove('hidden');
        load?.classList.add('hidden');
    }
}

// ==========================================================================
// Cart
// ==========================================================================
function loadCartFromStorage() {
    try {
        const saved = localStorage.getItem('anglerpro_cart_v2');
        if (saved) cartItems = JSON.parse(saved);
    } catch { cartItems = []; }
    updateCartUI();
}
function saveCartToStorage() {
    localStorage.setItem('anglerpro_cart_v2', JSON.stringify(cartItems));
}

function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existing = cartItems.find(i => i.product.id === productId);
    if (existing) {
        existing.quantity += quantity;
    } else {
        cartItems.push({ product, quantity });
    }
    saveCartToStorage();
    updateCartUI();

    // Animate badge
    cartCountBadge?.classList.add('pop');
    setTimeout(() => cartCountBadge?.classList.remove('pop'), 300);

    const name = product.title.split(' (')[0];
    showToast(`🛒 หยิบใส่ตะกร้า: ${name} (${quantity} ชิ้น)`);
}

function removeFromCart(productId) {
    cartItems = cartItems.filter(i => i.product.id !== productId);
    saveCartToStorage();
    updateCartUI();
    renderCartSidebar();
}

function updateCartQty(productId, qty) {
    const item = cartItems.find(i => i.product.id === productId);
    if (item) {
        item.quantity = Math.max(1, qty);
        saveCartToStorage();
        updateCartUI();
        renderCartSidebar();
    }
}

function updateCartUI() {
    const totalQty = cartItems.reduce((s, i) => s + i.quantity, 0);
    const totalPrice = cartItems.reduce((s, i) => s + i.product.discountedPrice * i.quantity, 0);

    // Badge
    if (cartCountBadge) {
        cartCountBadge.textContent = totalQty;
        cartCountBadge.style.display = totalQty > 0 ? 'flex' : 'none';
    }
    // Sidebar counters
    if (cartItemCount) cartItemCount.textContent = totalQty;
    if (cartTotalPrice) cartTotalPrice.textContent = `฿${totalPrice.toLocaleString()}`;
}

function renderCartSidebar() {
    if (!cartItemsList) return;
    if (cartItems.length === 0) {
        cartItemsList.innerHTML = `
            <div class="cart-empty">
                <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                <p>ตะกร้าว่างเปล่า</p>
                <small>เพิ่มสินค้าที่ต้องการลงในตะกร้า</small>
            </div>`;
        return;
    }
    cartItemsList.innerHTML = cartItems.map(({ product, quantity }) => `
        <div class="cart-item" data-id="${product.id}">
            <img src="${normalizeProductImage(product)}" alt="${product.title}" class="cart-item-img" onerror="this.style.background='rgba(255,255,255,0.05)'">
            <div class="cart-item-info">
                <p class="cart-item-name">${product.title.split(' (')[0]}</p>
                <p class="cart-item-price">฿${product.discountedPrice.toLocaleString()}</p>
                <div class="cart-item-qty">
                    <button class="qty-mini-btn" onclick="updateCartQty(${product.id}, ${quantity - 1})">-</button>
                    <span>${quantity}</span>
                    <button class="qty-mini-btn" onclick="updateCartQty(${product.id}, ${quantity + 1})">+</button>
                </div>
            </div>
            <div class="cart-item-right">
                <p class="cart-item-subtotal">฿${(product.discountedPrice * quantity).toLocaleString()}</p>
                <button class="cart-item-remove" onclick="removeFromCart(${product.id})" aria-label="Remove">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>
                </button>
            </div>
        </div>`).join('');
}

function openCartSidebar() {
    renderCartSidebar();
    cartSidebar?.classList.add('open');
    cartOverlay?.classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closeCartSidebar() {
    cartSidebar?.classList.remove('open');
    cartOverlay?.classList.remove('open');
    document.body.style.overflow = '';
}

// Expose to global for inline onclick in cart render
window.removeFromCart = removeFromCart;
window.updateCartQty = updateCartQty;

// ==========================================================================
// Checkout
// ==========================================================================
function openCheckoutModal() {
    if (cartItems.length === 0) {
        showToast('⚠️ ตะกร้าว่างเปล่า กรุณาเพิ่มสินค้าก่อน');
        return;
    }
    if (!currentUser) {
        closeCartSidebar();
        showToast('🔐 กรุณาเข้าสู่ระบบก่อนสั่งซื้อ');
        setTimeout(() => openAuthModal('login'), 600);
        return;
    }
    closeCartSidebar();

    // Pre-fill user name
    const shipNameInput = document.getElementById('ship-name');
    if (shipNameInput && currentUser.displayName) {
        shipNameInput.value = currentUser.displayName;
    }

    // Render summary
    renderCheckoutSummary();

    checkoutPanel?.classList.remove('hidden');
    orderSuccessPanel?.classList.add('hidden');
    checkoutModal?.classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closeCheckoutModal() {
    checkoutModal?.classList.remove('open');
    document.body.style.overflow = '';
    checkoutError?.classList.add('hidden');
}

function renderCheckoutSummary() {
    const subtotal = cartItems.reduce((s, i) => s + i.product.discountedPrice * i.quantity, 0);
    if (checkoutOrderSummary) {
        checkoutOrderSummary.innerHTML = cartItems.map(({ product, quantity }) => `
            <div class="co-item">
                <span class="co-item-name">${product.title.split(' (')[0]} <span class="co-qty">x${quantity}</span></span>
                <span class="co-item-price">฿${(product.discountedPrice * quantity).toLocaleString()}</span>
            </div>`).join('');
    }
    if (coSubtotal) coSubtotal.textContent = `฿${subtotal.toLocaleString()}`;
    if (coTotal) coTotal.textContent = `฿${subtotal.toLocaleString()}`;
}

async function handlePlaceOrder(e) {
    e.preventDefault();
    const submitBtn = document.getElementById('place-order-btn');
    const shipName    = document.getElementById('ship-name')?.value.trim();
    const shipPhone   = document.getElementById('ship-phone')?.value.trim();
    const shipAddress = document.getElementById('ship-address')?.value.trim();
    const payment     = document.querySelector('input[name="payment"]:checked')?.value;

    if (!shipName || !shipPhone || !shipAddress) {
        showCheckoutError('กรุณากรอกข้อมูลการจัดส่งให้ครบถ้วน');
        return;
    }

    setButtonLoading(submitBtn, true);
    checkoutError?.classList.add('hidden');

    try {
        const subtotal = cartItems.reduce((s, i) => s + i.product.discountedPrice * i.quantity, 0);
        const orderId = await saveOrderToFirestore({
            userId: currentUser?.uid || 'guest',
            userEmail: currentUser?.email || '',
            userName: currentUser?.displayName || shipName,
            items: cartItems.map(({ product, quantity }) => ({
                productId: product.id,
                title: product.title,
                price: product.discountedPrice,
                quantity,
                subtotal: product.discountedPrice * quantity,
            })),
            shipping: { name: shipName, phone: shipPhone, address: shipAddress },
            payment,
            subtotal,
            total: subtotal,
            shippingFee: 0,
        });

        // Clear cart
        cartItems = [];
        saveCartToStorage();
        updateCartUI();

        // Show success
        if (orderIdText) orderIdText.textContent = orderId.slice(0, 12).toUpperCase();
        checkoutPanel?.classList.add('hidden');
        orderSuccessPanel?.classList.remove('hidden');
        checkoutForm?.reset();

    } catch (err) {
        console.error('Order error:', err);
        showCheckoutError(`ไม่สามารถบันทึกคำสั่งซื้อได้: ${err.message}`);
    } finally {
        setButtonLoading(submitBtn, false);
    }
}

function showCheckoutError(msg) {
    if (!checkoutError) return;
    checkoutError.textContent = msg;
    checkoutError.classList.remove('hidden');
}

// ==========================================================================
// Quick View
// ==========================================================================
function openQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    selectedProductId = productId;
    if (qtyInput) qtyInput.value = 1;

    if (modalProductImg) { modalProductImg.src = normalizeProductImage(product); modalProductImg.alt = product.title; }
    if (modalProductCat) modalProductCat.textContent = product.categoryName;
    if (modalProductTitle) modalProductTitle.textContent = product.title;
    if (modalProductDiscounted) modalProductDiscounted.textContent = `฿${product.discountedPrice.toLocaleString()}`;
    if (modalProductOriginal) modalProductOriginal.textContent = `฿${product.originalPrice.toLocaleString()}`;
    if (modalProductDiscountPct) modalProductDiscountPct.textContent = `ลด ${product.discountPct}%`;
    if (modalProductDesc) modalProductDesc.textContent = product.description;

    if (modalProductSpecs) {
        modalProductSpecs.innerHTML = (product.specs || []).map(s => `<li>${s}</li>`).join('');
    }

    quickViewModal?.classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closeQuickView() {
    quickViewModal?.classList.remove('open');
    selectedProductId = null;
    document.body.style.overflow = '';
}

// ==========================================================================
// Filter / Search
// ==========================================================================
function filterProducts(category) {
    document.querySelectorAll('.product-card').forEach(card => {
        const cat = card.getAttribute('data-category');
        const show = category === 'all' || cat === category;
        card.style.display = show ? 'flex' : 'none';
        if (show) {
            card.style.opacity = '0';
            card.style.transform = 'translateY(10px)';
            setTimeout(() => {
                card.style.transition = 'all 0.3s cubic-bezier(0.4,0,0.2,1)';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 50);
        }
    });
}
function syncNavLinks(filter) {
    document.querySelectorAll('.nav-link').forEach(l => {
        l.classList.toggle('active', l.getAttribute('data-filter') === filter);
    });
}
function syncFilterTabs(filter) {
    document.querySelectorAll('.filter-tab').forEach(t => {
        t.classList.toggle('active', t.getAttribute('data-filter') === filter);
    });
}
function performSearch() {
    const q = searchInput?.value.trim().toLowerCase();
    if (!q) { filterProducts('all'); syncFilterTabs('all'); syncNavLinks('all'); return; }

    document.querySelectorAll('.filter-tab, .nav-link').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.product-card').forEach(card => {
        const id = parseInt(card.getAttribute('data-id'));
        const product = products.find(p => p.id === id);
        if (!product) { card.style.display = 'none'; return; }
        const match = product.title.toLowerCase().includes(q)
                   || product.description.toLowerCase().includes(q)
                   || product.categoryName.toLowerCase().includes(q);
        card.style.display = match ? 'flex' : 'none';
        if (match) { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; }
    });
    document.getElementById('new-arrivals')?.scrollIntoView({ behavior: 'smooth' });
}

// ==========================================================================
// Mobile Nav
// ==========================================================================
function toggleMobileMenu(open) {
    mobileNavDrawer?.classList.toggle('open', open);
    mobileNavOverlay?.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
}

// ==========================================================================
// Toast
// ==========================================================================
function showToast(msg) {
    if (!toastNotification) return;
    toastNotification.textContent = msg;
    toastNotification.classList.add('show');
    setTimeout(() => toastNotification.classList.remove('show'), 3200);
}
