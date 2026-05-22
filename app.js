/* ============================================
   THREADCRAFT — Application Logic
   ============================================ */

// ============================================
// Product Data
// ============================================

const products = [
  {
    id: 1,
    name: "Geometric Fusion Tee",
    category: "graphic",
    price: 899,
    oldPrice: null,
    image: "images/shirt1.png",
    badge: "new",
    colors: ["#1a1a2e", "#ffffff", "#7c3aed"],
    description: "Bold abstract geometric patterns meet vibrant colors in this eye-catching graphic tee. Made with premium 100% combed cotton for ultimate comfort."
  },
  {
    id: 2,
    name: "Kanji Retro Oversized",
    category: "vintage",
    price: 1099,
    oldPrice: 1399,
    image: "images/shirt2.png",
    badge: "sale",
    colors: ["#0f172a", "#1a1a2e"],
    description: "A retro-inspired oversized tee featuring authentic Japanese kanji artwork. Relaxed fit perfect for streetwear styling."
  },
  {
    id: 3,
    name: "Pastel Dream Tie-Dye",
    category: "minimalist",
    price: 799,
    oldPrice: null,
    image: "images/shirt3.png",
    badge: null,
    colors: ["#fee2e2", "#dbeafe", "#d1fae5"],
    description: "Soft pastel tie-dye with minimalist line art. Each piece is uniquely dyed making every shirt one-of-a-kind."
  },
  {
    id: 4,
    name: "Cosmic Explorer Tee",
    category: "graphic",
    price: 949,
    oldPrice: null,
    image: "images/shirt5.png",
    badge: "hot",
    colors: ["#0f172a", "#1e293b"],
    description: "Journey through the cosmos with this space-themed graphic tee. Features a detailed astronaut illustration with galaxy backdrop."
  },
  {
    id: 5,
    name: "Mountain Trail Edition",
    category: "nature",
    price: 849,
    oldPrice: 999,
    image: "images/shirt6.png",
    badge: "sale",
    colors: ["#16a34a", "#1a1a2e", "#ffffff"],
    description: "Inspired by Philippine mountain trails. A nature-lover's essential with a screenprinted landscape design."
  },
  {
    id: 6,
    name: "Neon Wave Graphic",
    category: "streetwear",
    price: 999,
    oldPrice: null,
    image: "images/shirt1.png",
    badge: "new",
    colors: ["#7c3aed", "#ec4899"],
    description: "Neon-inspired wave patterns for the bold and expressive. Stand out with this vibrant streetwear essential."
  },
  {
    id: 7,
    name: "Sakura Spirit Tee",
    category: "anime",
    price: 899,
    oldPrice: null,
    image: "images/shirt2.png",
    badge: null,
    colors: ["#0f172a", "#fee2e2"],
    description: "A beautiful anime-inspired design featuring cherry blossoms and Japanese art style. Perfect for anime enthusiasts."
  },
  {
    id: 8,
    name: "Cloud Nine Minimal",
    category: "minimalist",
    price: 699,
    oldPrice: null,
    image: "images/shirt3.png",
    badge: null,
    colors: ["#ffffff", "#dbeafe", "#fef3c7"],
    description: "Ultra-soft minimalist design for those who appreciate clean aesthetics. Lightweight and breathable fabric."
  },
  {
    id: 9,
    name: "Urban Jungle Oversized",
    category: "streetwear",
    price: 1199,
    oldPrice: 1499,
    image: "images/shirt5.png",
    badge: "sale",
    colors: ["#1a1a2e", "#16a34a"],
    description: "Urban meets nature in this oversized streetwear piece. Dropped shoulders and boxy fit for maximum style."
  },
  {
    id: 10,
    name: "Wilderness Explorer",
    category: "nature",
    price: 799,
    oldPrice: null,
    image: "images/shirt6.png",
    badge: null,
    colors: ["#1a1a2e", "#ffffff", "#16a34a"],
    description: "For the adventurous spirit. Detailed nature illustration celebrating the beauty of the Philippine wilderness."
  },
  {
    id: 11,
    name: "Digital Drift Tee",
    category: "graphic",
    price: 949,
    oldPrice: null,
    image: "images/shirt1.png",
    badge: "new",
    colors: ["#7c3aed", "#06b6d4", "#ffffff"],
    description: "A digital art fusion of glitch aesthetics and modern graphics. For the tech-savvy creative."
  },
  {
    id: 12,
    name: "Retro Arcade Vintage",
    category: "vintage",
    price: 899,
    oldPrice: null,
    image: "images/shirt2.png",
    badge: null,
    colors: ["#0f172a", "#f59e0b"],
    description: "Throwback to the golden age of arcade gaming. Vintage wash with retro pixel art graphics."
  }
];

// ============================================
// State
// ============================================

let cart = [];
let currentPage = 'home';
let selectedSize = 'M';
let modalProduct = null;

// ============================================
// Navigation
// ============================================

function navigateTo(page) {
  // Close mobile menu if open
  const mobileMenu = document.getElementById('mobile-menu');
  const menuToggle = document.getElementById('menu-toggle');
  mobileMenu.classList.remove('active');
  menuToggle.classList.remove('active');
  document.body.classList.remove('menu-open');

  // Close search
  document.getElementById('search-overlay').classList.remove('active');

  // Update nav active state
  document.querySelectorAll('.header__nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === page);
  });

  // Switch pages
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active');
    p.style.animation = 'none';
  });

  const target = document.getElementById(`page-${page}`);
  if (target) {
    target.classList.add('active');
    target.style.animation = 'pageIn 0.5s ease-out forwards';
  }

  currentPage = page;
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Render shop products when navigating to shop
  if (page === 'shop') {
    renderShopProducts();
  }
}

// ============================================
// Product Rendering
// ============================================

function createProductCard(product) {
  const badgeHTML = product.badge
    ? `<span class="product-card__badge product-card__badge--${product.badge}">${product.badge}</span>`
    : '';

  const oldPriceHTML = product.oldPrice
    ? `<span class="product-card__price-old">₱${product.oldPrice.toLocaleString()}</span>`
    : '';

  const colorsHTML = product.colors.map(c =>
    `<span class="product-card__color-dot" style="background: ${c};"></span>`
  ).join('');

  return `
    <div class="product-card" data-product-id="${product.id}" onclick="openProductModal(${product.id})">
      <div class="product-card__image-wrap">
        ${badgeHTML}
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="product-card__quick-actions">
          <button class="product-card__quick-btn" onclick="event.stopPropagation(); quickAddToCart(${product.id})" aria-label="Add to cart" title="Add to Cart">
            <svg viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          </button>
          <button class="product-card__quick-btn" onclick="event.stopPropagation(); openProductModal(${product.id})" aria-label="Quick view" title="Quick View">
            <svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
          <button class="product-card__quick-btn" onclick="event.stopPropagation(); showToast('Added to wishlist! ❤️')" aria-label="Add to wishlist" title="Wishlist">
            <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
        </div>
      </div>
      <div class="product-card__info">
        <div class="product-card__title">${product.name}</div>
        <div class="product-card__meta">
          <div>
            <span class="product-card__price">₱${product.price.toLocaleString()}</span>
            ${oldPriceHTML}
          </div>
          <div class="product-card__colors">${colorsHTML}</div>
        </div>
      </div>
    </div>
  `;
}

function renderHomeProducts() {
  const grid = document.getElementById('home-products-grid');
  if (!grid) return;
  const homeProducts = products.slice(0, 8);
  grid.innerHTML = homeProducts.map(createProductCard).join('');
}

function renderShopProducts(filter = 'all') {
  const grid = document.getElementById('shop-products-grid');
  if (!grid) return;
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
  grid.innerHTML = filtered.map(createProductCard).join('');

  // Re-observe reveals
  initScrollReveal();
}

// ============================================
// Product Modal
// ============================================

function openProductModal(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  modalProduct = product;

  document.getElementById('modal-product-image').src = product.image;
  document.getElementById('modal-product-image').alt = product.name;
  document.getElementById('modal-product-category').textContent = product.category.toUpperCase();
  document.getElementById('modal-product-name').textContent = product.name;
  document.getElementById('modal-product-price').textContent = `₱${product.price.toLocaleString()}`;
  document.getElementById('modal-product-old-price').textContent = product.oldPrice ? `₱${product.oldPrice.toLocaleString()}` : '';
  document.getElementById('modal-product-desc').textContent = product.description;

  // Reset size selection
  selectedSize = 'M';
  document.querySelectorAll('#modal-sizes .product-modal__size-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.size === 'M');
  });

  document.getElementById('product-modal-overlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  document.getElementById('product-modal-overlay').classList.remove('active');
  document.body.style.overflow = '';
  modalProduct = null;
}

// ============================================
// Cart
// ============================================

function addToCart(product, size = 'M', qty = 1) {
  const existing = cart.find(item => item.id === product.id && item.size === size);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: size,
      qty: qty
    });
  }
  updateCartUI();
  showToast(`${product.name} added to cart!`);
}

function quickAddToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (product) addToCart(product);
}

function addDesignToCart() {
  const textInput = document.getElementById('design-text-input');
  const text = textInput.value.trim() || 'Custom Design';
  const customProduct = {
    id: Date.now(),
    name: `Custom: "${text}"`,
    price: 799,
    image: 'images/shirt1.png',
    size: 'M',
    qty: 1
  };
  cart.push(customProduct);
  updateCartUI();
  showToast('Custom design added to cart! 🎨');
  openCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
  renderCartItems();
}

function updateQuantity(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  updateCartUI();
  renderCartItems();
}

function updateCartUI() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const countEl = document.getElementById('cart-count');
  countEl.textContent = count;
  countEl.classList.toggle('visible', count > 0);

  const itemCountEl = document.getElementById('cart-item-count');
  itemCountEl.textContent = count;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById('cart-subtotal').textContent = `₱${subtotal.toLocaleString()}`;

  const emptyEl = document.getElementById('cart-empty');
  const footerEl = document.getElementById('cart-footer');
  emptyEl.style.display = cart.length === 0 ? 'flex' : 'none';
  footerEl.style.display = cart.length > 0 ? 'flex' : 'none';
}

function renderCartItems() {
  const container = document.getElementById('cart-items');
  const emptyEl = document.getElementById('cart-empty');

  // Remove existing cart items but keep the empty state
  const existingItems = container.querySelectorAll('.cart-item');
  existingItems.forEach(item => item.remove());

  cart.forEach((item, index) => {
    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    itemEl.innerHTML = `
      <div class="cart-item__image">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="cart-item__details">
        <div class="cart-item__name">${item.name}</div>
        <div class="cart-item__variant">Size: ${item.size}</div>
        <div class="cart-item__bottom">
          <div class="cart-item__qty">
            <button class="cart-item__qty-btn" onclick="updateQuantity(${index}, -1)">−</button>
            <span class="cart-item__qty-num">${item.qty}</span>
            <button class="cart-item__qty-btn" onclick="updateQuantity(${index}, 1)">+</button>
          </div>
          <span class="cart-item__price">₱${(item.price * item.qty).toLocaleString()}</span>
        </div>
      </div>
    `;
    container.insertBefore(itemEl, emptyEl);
  });
}

function openCart() {
  renderCartItems();
  document.getElementById('cart-overlay').classList.add('active');
  document.getElementById('cart-drawer').classList.add('active');
  document.body.classList.add('cart-open');
}

function closeCart() {
  document.getElementById('cart-overlay').classList.remove('active');
  document.getElementById('cart-drawer').classList.remove('active');
  document.body.classList.remove('cart-open');
}

// ============================================
// Design Studio
// ============================================

function initDesignStudio() {
  // Shirt Color
  document.querySelectorAll('#color-options .design-studio__color-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#color-options .design-studio__color-btn').forEach(b => {
        b.classList.remove('active');
        b.style.borderColor = 'transparent';
      });
      btn.classList.add('active');
      btn.style.borderColor = '#fff';
      document.getElementById('tshirt-path').setAttribute('fill', btn.dataset.color);
    });
  });

  // Text Input
  document.getElementById('design-text-input').addEventListener('input', (e) => {
    document.getElementById('tshirt-text').textContent = e.target.value;
  });

  // Font Options
  document.querySelectorAll('#font-options .design-studio__font-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#font-options .design-studio__font-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tshirt-text').style.fontFamily = btn.dataset.font;
    });
  });

  // Text Size
  document.getElementById('text-size-slider').addEventListener('input', (e) => {
    document.getElementById('tshirt-text').style.fontSize = e.target.value + 'px';
  });

  // Text Color
  document.querySelectorAll('#text-color-options .design-studio__color-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#text-color-options .design-studio__color-btn').forEach(b => {
        b.classList.remove('active');
        b.style.borderColor = 'transparent';
      });
      btn.classList.add('active');
      btn.style.borderColor = '#7c3aed';
      document.getElementById('tshirt-text').style.color = btn.dataset.textcolor;
    });
  });
}

function resetDesign() {
  document.getElementById('design-text-input').value = '';
  document.getElementById('tshirt-text').textContent = '';
  document.getElementById('tshirt-path').setAttribute('fill', '#1a1a2e');
  document.getElementById('text-size-slider').value = 24;
  document.getElementById('tshirt-text').style.fontSize = '24px';
  document.getElementById('tshirt-text').style.color = '#ffffff';
  document.getElementById('tshirt-text').style.fontFamily = "'Space Grotesk', sans-serif";

  // Reset color selections
  document.querySelectorAll('#color-options .design-studio__color-btn').forEach((b, i) => {
    b.classList.toggle('active', i === 0);
    b.style.borderColor = i === 0 ? '#fff' : 'transparent';
  });
  document.querySelectorAll('#text-color-options .design-studio__color-btn').forEach((b, i) => {
    b.classList.toggle('active', i === 0);
    b.style.borderColor = i === 0 ? '#7c3aed' : 'transparent';
  });
  document.querySelectorAll('#font-options .design-studio__font-btn').forEach((b, i) => {
    b.classList.toggle('active', i === 0);
  });

  showToast('Design reset! Start fresh 🎨');
}

// ============================================
// Toast
// ============================================

let toastTimeout;

function showToast(message) {
  const toast = document.getElementById('toast');
  const msgEl = document.getElementById('toast-message');
  msgEl.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// ============================================
// Search
// ============================================

function initSearch() {
  const searchToggle = document.getElementById('search-toggle');
  const searchOverlay = document.getElementById('search-overlay');
  const searchClose = document.getElementById('search-close');
  const searchInput = document.getElementById('search-input');

  searchToggle.addEventListener('click', () => {
    searchOverlay.classList.add('active');
    setTimeout(() => searchInput.focus(), 300);
  });

  searchClose.addEventListener('click', () => {
    searchOverlay.classList.remove('active');
    searchInput.value = '';
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      searchOverlay.classList.remove('active');
      closeProductModal();
      closeCart();
    }
  });
}

// ============================================
// Header Scroll
// ============================================

function initHeader() {
  const header = document.getElementById('main-header');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    header.classList.toggle('scrolled', scrollY > 50);
    lastScroll = scrollY;
  });
}

// ============================================
// Mobile Menu
// ============================================

function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    menu.classList.toggle('active');
    document.body.classList.toggle('menu-open');
  });
}

// ============================================
// Scroll Reveal
// ============================================

function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => {
    if (!el.classList.contains('revealed')) {
      observer.observe(el);
    }
  });
}

// ============================================
// Filters
// ============================================

function initFilters() {
  const filterContainer = document.getElementById('filter-tags');
  if (!filterContainer) return;

  filterContainer.addEventListener('click', (e) => {
    const tag = e.target.closest('.filter-tag');
    if (!tag) return;

    filterContainer.querySelectorAll('.filter-tag').forEach(t => t.classList.remove('active'));
    tag.classList.add('active');

    renderShopProducts(tag.dataset.filter);
  });
}

// ============================================
// Size Selection (Modal)
// ============================================

function initSizeSelector() {
  const container = document.getElementById('modal-sizes');
  if (!container) return;

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('.product-modal__size-btn');
    if (!btn) return;

    container.querySelectorAll('.product-modal__size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedSize = btn.dataset.size;
  });
}

// ============================================
// Modal Add to Cart
// ============================================

function initModalAddToCart() {
  document.getElementById('modal-add-to-cart').addEventListener('click', () => {
    if (modalProduct) {
      addToCart(modalProduct, selectedSize);
      closeProductModal();
    }
  });
}

// ============================================
// Cart Drawer Events
// ============================================

function initCartDrawer() {
  document.getElementById('cart-toggle').addEventListener('click', openCart);
  document.getElementById('cart-close').addEventListener('click', closeCart);
  document.getElementById('cart-overlay').addEventListener('click', closeCart);
}

// ============================================
// Product Modal Close Events
// ============================================

function initProductModal() {
  document.getElementById('product-modal-overlay').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) {
      closeProductModal();
    }
  });
}

// ============================================
// Hero Image Cycle
// ============================================

function initHeroImageCycle() {
  const heroImg = document.getElementById('hero-img');
  const images = ['images/shirt1.png', 'images/shirt2.png', 'images/shirt3.png', 'images/shirt5.png', 'images/shirt6.png'];
  let currentIndex = 0;

  setInterval(() => {
    currentIndex = (currentIndex + 1) % images.length;
    heroImg.style.opacity = '0';
    heroImg.style.transform = 'scale(0.95)';

    setTimeout(() => {
      heroImg.src = images[currentIndex];
      heroImg.style.opacity = '1';
      heroImg.style.transform = 'scale(1)';
    }, 400);
  }, 4000);

  // Add transition
  heroImg.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
}

// ============================================
// Initialize App
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  renderHomeProducts();
  initHeader();
  initMobileMenu();
  initSearch();
  initDesignStudio();
  initScrollReveal();
  initFilters();
  initSizeSelector();
  initModalAddToCart();
  initCartDrawer();
  initProductModal();
  initHeroImageCycle();

  // Initial cart state
  updateCartUI();
});
