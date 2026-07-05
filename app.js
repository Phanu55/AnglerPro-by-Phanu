// ==========================================================================
// Product Data Store
// ==========================================================================
const products = [
    {
        id: 1,
        title: "คันเบ็ดตกปลาคาร์บอนพรีเมียม (Premium Carbon Rod)",
        category: "rod",
        categoryName: "คันเบ็ด",
        originalPrice: 3200,
        discountedPrice: 2590,
        discountPct: 19,
        image: "images/rod-premium.png",
        description: "คันเบ็ดไฮคาร์บอนน้ำหนักเบาพิเศษ ผลิตจากวัสดุคาร์บอนไฟเบอร์ความหนาแน่นสูง นำเข้าจากประเทศญี่ปุ่น มีความเหนียวและสปริงตัวดีเยี่ยม ตอบสนองรวดเร็ว ด้ามจับทำจากไม้ก๊อกเกรดพรีเมียมจับกระชับมือ เหมาะสำหรับการตกปลาล่าเหยื่อขนาดกลางถึงใหญ่ เช่น ปลาช่อน ปลากะพง และปลาชะโด",
        specs: [
            "วัสดุ: High-Modulus Carbon Fiber 100%",
            "ความยาว: 6.6 ฟุต (2 ท่อน)",
            "เวทสาย (Line Weight): 8-17 lb",
            "เวทเหยื่อ (Lure Weight): 7-21 กรัม",
            "ด้ามจับ: ไม้ก๊อกธรรมชาติเคลือบสารกันน้ำเค็ม",
            "ไกด์: Fuji O-Ring ทนทานต่อการขูดขีดของสาย PE"
        ]
    },
    {
        id: 2,
        title: "รอกสปินนิ่งโลหะผสม (All-Alloy Spinning Reel)",
        category: "reel",
        categoryName: "รอกตกปลา",
        originalPrice: 1890,
        discountedPrice: 1450,
        discountPct: 23,
        image: "images/reel-spinning.png",
        description: "รอกสปินนิ่งระดับพรีเมียม ตัวเรือนและสปูลผลิตจากอลูมิเนียมอัลลอยด์น้ำหนักเบาพิเศษและมีความแข็งแกร่งสูง ทำงานลื่นไหลไม่มีสะดุดด้วยระบบลูกปืนสแตนเลสสตีล 9+1 ต้านทานการกัดกร่อนจากน้ำเค็มได้ดีเยี่ยม ระบบเบรกคาร์บอนไฟเบอร์กำลังเบรกสูงสุดและนุ่มนวลสูงสุด",
        specs: [
            "ระบบลูกปืน: 9+1 Stainless Steel Ball Bearings",
            "อัตราทดเกียร์: 5.2:1 รอบจัด หมุนลื่น",
            "กำลังเบรกสูงสุด (Max Drag): 8 กิโลกรัม",
            "ความจุสาย: PE 2.0 - 150 เมตร / PE 2.5 - 120 เมตร",
            "น้ำหนักรอก: 245 กรัม",
            "เทคโนโลยี: สปูลเฉียงช่วยส่งเหยื่อได้ไกลขึ้น"
        ]
    },
    {
        id: 3,
        title: "เหยื่อปลอม Crankbait 3D (Crankbait 3D Lure)",
        category: "lure",
        categoryName: "เหยื่อปลอม",
        originalPrice: 350,
        discountedPrice: 280,
        discountPct: 20,
        image: "images/lure-crankbait.png",
        description: "เหยื่อปลอมประเภทดำลึกดีไซน์สุดพรีเมียม พื้นผิวพิมพ์ลายเกล็ดปลาแบบ 3D สะท้อนแสงในน้ำได้อย่างเป็นธรรมชาติเสมือนปลาเหยื่อจริงๆ แอ็กชันการส่ายหางพริ้วไหว ดึงดูดปลาล่าเหยื่อได้ดีเยี่ยม ภายในบรรจุลูกปืนโลหะสร้างเสียงเคาะดักความเคลื่อนไหวใต้น้ำ มาพร้อมเบ็ดสามทางที่คมกริบ",
        specs: [
            "ประเภทเหยื่อ: Crankbait (ดำลึก 1.5 - 2.5 เมตร)",
            "ความยาวตัวเหยื่อ: 7.5 เซนติเมตร",
            "น้ำหนักเหยื่อ: 12 กรัม",
            "วัสดุ: พลาสติก ABS แข็งแรงพิเศษ ทนแรงกัดสูง",
            "ตัวเบ็ด: เบ็ดสามทางสีดำนิกเกิล เบอร์ 6 คมเป็นพิเศษ",
            "เอฟเฟกต์: ลูกปืนเหล็กด้านในสร้างเสียงสั่นสะเทือนเร้าใจ"
        ]
    },
    {
        id: 4,
        title: "อาหารไฮเกรดผสมคริล (High-Grade Krill Mix Bait)",
        category: "bait",
        categoryName: "อาหารตกปลา",
        originalPrice: 180,
        discountedPrice: 120,
        discountPct: 33,
        image: "images/bait-groundbait.png",
        description: "อาหาร/เหยื่อป่นตกปลาสูตรเข้มข้นพิเศษ มีส่วนผสมหลักจากแป้งปลาคัดเกรด ผงตัวคริลแดงอาร์กติก และสารกระตุ้นการกินอาหารของปลา มีกลิ่นหอมฟุ้งกระจายในน้ำได้รวดเร็วและเป็นบริเวณกว้าง ช่วยดึงดูดปลาเกล็ดและปลาหนัง เช่น ปลานิล ปลาตะเพียน ปลายี่สก และปลาสวาย ให้มารวมฝูงอย่างรวดเร็ว",
        specs: [
            "น้ำหนักสุทธิ: 800 กรัม",
            "ส่วนประกอบ: ผงคริลป่นเข้มข้น 30%, แป้งปลาป่นไฮเกรด, กากถั่วเหลือง, และวิตามินรวม",
            "วิธีการผสม: ผสมน้ำธรรมดาในอัตราส่วน 1:1 หรือผสมกับขนมปังป่น",
            "การกระจายตัว: ค่อยๆ แตกตัวในน้ำเฉลี่ย 3-5 นาที สร้างหมอกใต้น้ำล่อปลา",
            "อายุการเก็บรักษา: 12 เดือน (ควรเก็บในที่แห้งและพ้นแสงแดด)"
        ]
    }
];

// ==========================================================================
// Application State
// ==========================================================================
let cartCount = 0;
let selectedProductId = null;

// ==========================================================================
// DOM Elements
// ==========================================================================
const cartCountBadge = document.getElementById('cart-count');
const toastNotification = document.getElementById('cart-toast');
const productsGrid = document.getElementById('products-grid');

// Modal Elements
const quickViewModal = document.getElementById('quick-view-modal');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalProductImg = document.getElementById('modal-product-img');
const modalProductCat = document.getElementById('modal-product-cat');
const modalProductTitle = document.getElementById('modal-product-title');
const modalProductDiscounted = document.getElementById('modal-product-discounted');
const modalProductOriginal = document.getElementById('modal-product-original');
const modalProductDiscountPct = document.getElementById('modal-product-discount-pct');
const modalProductDesc = document.getElementById('modal-product-desc');
const modalProductSpecs = document.getElementById('modal-product-specs');
const modalAddToCartBtn = document.getElementById('modal-add-to-cart-btn');
const qtyInput = document.getElementById('qty-input');
const qtyPlusBtn = document.getElementById('qty-plus');
const qtyMinusBtn = document.getElementById('qty-minus');

// Mobile Nav Elements
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
const mobileNavClose = document.getElementById('mobile-nav-close');
const mobileNavOverlay = document.getElementById('mobile-nav-overlay');

// Search Box
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');

// ==========================================================================
// Initialize Application
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initial Render of Product Cards (Optional, we already have static ones but let's mount listeners and make it dynamic)
    setupEventListeners();
    setupCartCounter();
});

// ==========================================================================
// Functions & Actions
// ==========================================================================

// Setup all event listeners
function setupEventListeners() {
    // Filter Navigation Click Events (Desktop)
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const filter = link.getAttribute('data-filter');
            
            // Set active class
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Also sync filter tab buttons
            syncFilterTabs(filter);
            filterProducts(filter);
        });
    });

    // Filter Tabs Click Events (New Arrivals Section)
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const filter = tab.getAttribute('data-filter');
            
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Sync nav links
            syncNavLinks(filter);
            filterProducts(filter);
        });
    });

    // Category Grid Card Clicks
    const catCards = document.querySelectorAll('.category-card');
    catCards.forEach(card => {
        card.addEventListener('click', () => {
            const filter = card.getAttribute('data-category');
            
            // Set tabs and nav links to active
            syncFilterTabs(filter);
            syncNavLinks(filter);
            
            // Filter and scroll to new arrivals
            filterProducts(filter);
            document.getElementById('new-arrivals').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Mobile Menu Drawer Toggle
    mobileMenuBtn.addEventListener('click', () => {
        toggleMobileMenu(true);
    });

    mobileNavClose.addEventListener('click', () => {
        toggleMobileMenu(false);
    });

    mobileNavOverlay.addEventListener('click', () => {
        toggleMobileMenu(false);
    });

    // Mobile Links Clicks
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const filter = link.getAttribute('data-filter');
            
            mobileLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            toggleMobileMenu(false);
            syncFilterTabs(filter);
            syncNavLinks(filter);
            filterProducts(filter);
            
            // Scroll to product area
            document.getElementById('new-arrivals').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Search Action
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Quantity Selector buttons in Modal
    qtyPlusBtn.addEventListener('click', () => {
        let currentQty = parseInt(qtyInput.value) || 1;
        qtyInput.value = currentQty + 1;
    });

    qtyMinusBtn.addEventListener('click', () => {
        let currentQty = parseInt(qtyInput.value) || 1;
        if (currentQty > 1) {
            qtyInput.value = currentQty - 1;
        }
    });

    qtyInput.addEventListener('change', () => {
        let val = parseInt(qtyInput.value);
        if (isNaN(val) || val < 1) {
            qtyInput.value = 1;
        }
    });

    // Modal Close click outside
    quickViewModal.addEventListener('click', (e) => {
        if (e.target === quickViewModal) {
            closeQuickView();
        }
    });

    modalCloseBtn.addEventListener('click', closeQuickView);

    // Modal Add To Cart Click
    modalAddToCartBtn.addEventListener('click', () => {
        if (selectedProductId) {
            const qty = parseInt(qtyInput.value) || 1;
            addToCart(selectedProductId, qty);
            closeQuickView();
        }
    });
}

// Sync desktop navigation active state
function syncNavLinks(filter) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        if (link.getAttribute('data-filter') === filter) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Sync filter tabs active state
function syncFilterTabs(filter) {
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        if (tab.getAttribute('data-filter') === filter) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });
}

// Toggle Mobile menu navigation drawer
function toggleMobileMenu(open) {
    if (open) {
        mobileNavDrawer.classList.add('open');
        mobileNavOverlay.classList.add('open');
        document.body.style.overflow = 'hidden'; // Stop scroll
    } else {
        mobileNavDrawer.classList.remove('open');
        mobileNavOverlay.classList.remove('open');
        document.body.style.overflow = ''; // Restore scroll
    }
}

// Filters product items on the UI
function filterProducts(category) {
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        const productCat = card.getAttribute('data-category');
        if (category === 'all' || productCat === category) {
            card.style.display = 'flex';
            // Subtle fade-in animation
            card.style.opacity = '0';
            card.style.transform = 'translateY(10px)';
            setTimeout(() => {
                card.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 50);
        } else {
            card.style.display = 'none';
        }
    });
}

// Handles simple text search inside product list
function performSearch() {
    const query = searchInput.value.trim().toLowerCase();
    if (!query) {
        filterProducts('all');
        syncFilterTabs('all');
        syncNavLinks('all');
        return;
    }

    // Reset tabs / nav
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(t => t.classList.remove('active'));
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(l => l.classList.remove('active'));

    const productCards = document.querySelectorAll('.product-card');
    let hasResults = false;

    productCards.forEach((card, index) => {
        const product = products[index];
        const titleMatch = product.title.toLowerCase().includes(query);
        const descMatch = product.description.toLowerCase().includes(query);
        const catMatch = product.categoryName.toLowerCase().includes(query);

        if (titleMatch || descMatch || catMatch) {
            card.style.display = 'flex';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
            hasResults = true;
        } else {
            card.style.display = 'none';
        }
    });

    document.getElementById('new-arrivals').scrollIntoView({ behavior: 'smooth' });
}

// Initial count load (can read from LocalStorage if needed)
function setupCartCounter() {
    const savedCartCount = localStorage.getItem('anglerpro_cart_count');
    if (savedCartCount) {
        cartCount = parseInt(savedCartCount);
        updateCartBadge();
    }
}

// Adds an item to the shopping cart
function addToCart(productId, quantity = 1) {
    cartCount += quantity;
    localStorage.setItem('anglerpro_cart_count', cartCount);
    updateCartBadge();
    
    // Animate cart badge
    cartCountBadge.classList.add('pop');
    setTimeout(() => {
        cartCountBadge.classList.remove('pop');
    }, 300);

    // Show dynamic toast notification
    const product = products.find(p => p.id === productId);
    const prodName = product ? product.title.split(' (')[0] : 'สินค้า';
    showToast(`หยิบใส่ตะกร้าเรียบร้อย: ${prodName} (${quantity} ชิ้น)`);
}

// Updates the cart badge HTML number
function updateCartBadge() {
    cartCountBadge.textContent = cartCount;
    if (cartCount > 0) {
        cartCountBadge.style.display = 'flex';
    } else {
        cartCountBadge.style.display = 'none';
    }
}

// Displays toast message
function showToast(message) {
    toastNotification.textContent = message;
    toastNotification.classList.add('show');
    
    setTimeout(() => {
        toastNotification.classList.remove('show');
    }, 3000);
}

// Opens the Quick View Modal
function openQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    selectedProductId = productId;
    qtyInput.value = 1; // reset quantity input

    // Set product details
    modalProductImg.src = product.image;
    modalProductImg.alt = product.title;
    modalProductCat.textContent = product.categoryName;
    modalProductTitle.textContent = product.title;
    modalProductDiscounted.textContent = `฿${product.discountedPrice.toLocaleString()}`;
    modalProductOriginal.textContent = `฿${product.originalPrice.toLocaleString()}`;
    modalProductDiscountPct.textContent = `ลด ${product.discountPct}%`;
    modalProductDesc.textContent = product.description;

    // Render specification bullet points
    modalProductSpecs.innerHTML = '';
    product.specs.forEach(spec => {
        const li = document.createElement('li');
        li.textContent = spec;
        modalProductSpecs.appendChild(li);
    });

    // Show modal
    quickViewModal.classList.add('open');
    document.body.style.overflow = 'hidden'; // stop background scrolling
}

// Closes the Quick View Modal
function closeQuickView() {
    quickViewModal.classList.remove('open');
    selectedProductId = null;
    document.body.style.overflow = ''; // restore background scrolling
}
