// ===== CARRINHO =====
const WHATSAPP_NUMBER = '5511970277484';
let cart = [];

function changeQty(btn, delta) {
  const actions = btn.closest('.product-card__actions');
  const qtyEl = actions.querySelector('.qty-value');
  let qty = parseInt(qtyEl.textContent) + delta;
  if (qty < 0) qty = 0;
  qtyEl.textContent = qty;
}

function addToCart(btn) {
  const card = btn.closest('.product-card');
  const name = card.dataset.name;
  const price = parseFloat(card.dataset.price);
  const qtyEl = card.querySelector('.qty-value');
  let qty = parseInt(qtyEl.textContent);

  if (qty <= 0) {
    qty = 1;
    qtyEl.textContent = '1';
  }

  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ name, price, qty });
  }

  qtyEl.textContent = '0';
  updateCartUI();
  showAddFeedback(btn);

  // Abrir carrinho automaticamente
  if (!document.getElementById('cartSidebar').classList.contains('active')) {
    toggleCart();
  }
}

function showAddFeedback(btn) {
  const original = btn.textContent;
  btn.textContent = 'Adicionado!';
  btn.classList.add('btn--added');
  setTimeout(() => {
    btn.textContent = original;
    btn.classList.remove('btn--added');
  }, 1200);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function changeCartQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  updateCartUI();
}

function clearCart() {
  cart = [];
  updateCartUI();
}

function updateCartUI() {
  const countEl = document.getElementById('cartCount');
  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');
  const totalEl = document.getElementById('cartTotal');

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  countEl.textContent = totalItems;

  // Animar o badge
  countEl.classList.remove('bounce');
  void countEl.offsetWidth;
  if (totalItems > 0) countEl.classList.add('bounce');

  if (cart.length === 0) {
    itemsEl.innerHTML = '<p class="cart-empty">Seu carrinho está vazio.<br>Adicione produtos do cardápio!</p>';
    footerEl.style.display = 'none';
    return;
  }

  let total = 0;
  let html = '';
  cart.forEach((item, i) => {
    const subtotal = item.price * item.qty;
    total += subtotal;
    html += `
      <div class="cart-item">
        <div class="cart-item__info">
          <strong>${item.name}</strong>
          <span class="cart-item__price">R$ ${item.price.toFixed(2).replace('.', ',')} x ${item.qty}</span>
        </div>
        <div class="cart-item__actions">
          <button class="qty-btn qty-btn--sm" onclick="changeCartQty(${i}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn qty-btn--sm" onclick="changeCartQty(${i}, 1)">+</button>
          <button class="cart-item__remove" onclick="removeFromCart(${i})">&times;</button>
        </div>
      </div>
    `;
  });

  itemsEl.innerHTML = html;
  totalEl.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
  footerEl.style.display = 'flex';
}

function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  sidebar.classList.toggle('active');
  overlay.classList.toggle('active');
  document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : '';
}

function checkout() {
  if (cart.length === 0) return;

  let msg = 'Olá! Gostaria de fazer o seguinte pedido:\n\n';
  let total = 0;

  cart.forEach(item => {
    const subtotal = item.price * item.qty;
    total += subtotal;
    msg += `- ${item.qty}x ${item.name} (R$ ${subtotal.toFixed(2).replace('.', ',')})\n`;
  });

  msg += `\n*Total: R$ ${total.toFixed(2).replace('.', ',')}*\n\nAguardo confirmação. Obrigado!`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
}

// ===== MOBILE MENU =====
const mobileToggle = document.querySelector('.header__mobile-toggle');
const nav = document.querySelector('.header__nav');

if (mobileToggle) {
  mobileToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
    mobileToggle.classList.toggle('active');
  });
}

document.querySelectorAll('.header__nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('active');
    mobileToggle.classList.remove('active');
  });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.product-card, .banner-card, .lanche-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

document.head.insertAdjacentHTML('beforeend', `
  <style>
    .visible {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  </style>
`);

// ===== HEADER SCROLL =====
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  if (window.pageYOffset > 100) {
    header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
  } else {
    header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
  }
});
