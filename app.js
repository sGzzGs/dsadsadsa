/* ==========================================================================
   SAKURA SUSHI & IZAKAYA - APPLICATION LOGIC
   ========================================================================== */

// --- DATA CATALOG ---
const PRODUCTS = [
  // RODÍZIO COMBOS / EXPERIENCES
  {
    id: 'rod-01',
    type: 'rodizio',
    category: 'rodizio',
    title: 'Rodízio Tradicional',
    price: 89.90,
    badge: 'Popular',
    image: 'assets/rodizio_special_1788372605069.jpg',
    description: 'Mais de 40 opções à vontade! Inclui Entradas Quentes, Temakis Clássicos, Niguiris de Salmão, Uramakis, Hot Rolls e Sobremesa.',
    features: [
      'Entradas (Gyoza, Shimeji, Harumaki)',
      'Sashimis de Salmão (limitado 10 lâminas)',
      'Temakis Variados Clássicos',
      'Hot Rolls e Uramakis Ilimitados',
      'Sobremesa (Petit Gateau ou Sorvete)'
    ]
  },
  {
    id: 'rod-02',
    type: 'rodizio',
    category: 'rodizio',
    title: 'Rodízio Especial Chef',
    price: 119.90,
    badge: 'Recomendado',
    image: 'assets/hero_japanese_food_1788372587841.jpg',
    description: 'Experiência Completa! Sashimis Ilimitados de Salmão, Atum e Peixe Branco, Carpaccio com Azeite Trufado, Joy com Geleia e Especiais do Chef.',
    features: [
      'Sashimis ILIMITADOS (Salmão, Atum, Peixe Branco)',
      'Carpaccio Trufado & Especiais do Chef',
      'Niguiris Trufados & Joy de Geleia de Pimenta',
      'Edamame & Shimeji na Manteiga',
      'Sobremesa Premium Incluída'
    ]
  },
  {
    id: 'rod-03',
    type: 'rodizio',
    category: 'rodizio',
    title: 'Rodízio Omotenashi VIP',
    price: 149.90,
    badge: 'VIP / Premium',
    image: 'assets/sashimi_combo_1788372626172.jpg',
    description: 'A mais alta gastronomia japonesa! Polvo, Vieiras, Salmão Selvagem, Robatas de Camarão, Robata de Wagyu e Harmonização de Saquê.',
    features: [
      'Sashimis de Polvo, Atum Gordo (Toro) e Salmão',
      'Vieiras Grelhadas com Manteiga Trufada',
      'Robatas Especiais de Camarão & Wagyu',
      '1 Dose de Saquê Importado de Cortesia',
      'Menu Degustação Amakusa Ilimitado'
    ]
  },

  // À LA CARTE - SASHIMIS
  {
    id: 'sash-01',
    type: 'alacarte',
    category: 'sashimis',
    title: 'Combinado Sashimi de Salmão (12 lâminas)',
    price: 54.90,
    badge: 'Mais Vendido',
    image: 'assets/sashimi_combo_1788372626172.jpg',
    description: 'Fatias frescas de salmão premium cortadas com precisão milimétrica, acompanhadas de gergelim e rapa de limão siciliano.'
  },
  {
    id: 'sash-02',
    type: 'alacarte',
    category: 'sashimis',
    title: 'Sashimi de Atum Red (10 lâminas)',
    price: 58.90,
    badge: 'Chef Special',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
    description: 'Atum fresco de alto mar, sabor encorpado e textura macia, servido com brotos e molho ponzu caseiro.'
  },
  {
    id: 'sash-03',
    type: 'alacarte',
    category: 'sashimis',
    title: 'Mix Sashimi Especiais (20 lâminas)',
    price: 89.90,
    badge: 'Destaque',
    image: 'assets/hero_japanese_food_1788372587841.jpg',
    description: 'Seleção dos melhores cortes: 8 Salmão, 6 Atum Red e 6 Peixe Branco marinados no limão e azeite de gergelim.'
  },

  // À LA CARTE - TEMAKIS
  {
    id: 'tem-01',
    type: 'alacarte',
    category: 'temakis',
    title: 'Temaki Salmão Completo',
    price: 32.90,
    badge: 'Clássico',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80',
    description: 'Cone de alga nori crocante recheado com cubos de salmão fresco, cream cheese, cebolinha e gergelim moído.'
  },
  {
    id: 'tem-02',
    type: 'alacarte',
    category: 'temakis',
    title: 'Temaki Hot Ebi (Camarão Empanado)',
    price: 36.90,
    badge: 'Crocante',
    image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=600&q=80',
    description: 'Camarões empanados na panko crocante, molho tarê especial, cream cheese e cebolinha na alga nori fresca.'
  },

  // À LA CARTE - NIGUIRIS & ROLL
  {
    id: 'nig-01',
    type: 'alacarte',
    category: 'niguiris',
    title: 'Niguiri Salmão Trufado (6 un)',
    price: 38.90,
    badge: 'Trufado',
    image: 'assets/hero_japanese_food_1788372587841.jpg',
    description: 'Bolinho de arroz japonês temperado coberto com salmão maçaricado, flor de sal, azeite trufado e raspa de limão.'
  },
  {
    id: 'nig-02',
    type: 'alacarte',
    category: 'niguiris',
    title: 'Uramaki Philadelphia (8 un)',
    price: 34.90,
    badge: '',
    image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=600&q=80',
    description: 'Enrolado de arroz por fora com sésamo, recheado com salmão fresco e cream cheese cremoso.'
  },
  {
    id: 'hot-01',
    type: 'alacarte',
    category: 'hotrolls',
    title: 'Hot Roll Especial Couve Crocante (10 un)',
    price: 39.90,
    badge: 'Favorito',
    image: 'assets/rodizio_special_1788372605069.jpg',
    description: 'Sushi empanado e frito crocante por fora, recheado de salmão e cream cheese, finalizado com couve crispy e tarê.'
  },

  // PRATOS QUENTES
  {
    id: 'hot-02',
    type: 'alacarte',
    category: 'quentes',
    title: 'Shimeji na Manteiga (250g)',
    price: 32.90,
    badge: 'Veggie',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
    description: 'Cogumelos Shimeji refogados na manteiga, shoyu e cebolinha fresca servidos na chapa quente.'
  },
  {
    id: 'hot-03',
    type: 'alacarte',
    category: 'quentes',
    title: 'Yakisoba Misto (Carne & Frango)',
    price: 42.90,
    badge: 'Tradicional',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80',
    description: 'Macarrão oriental com tiras de carne, frango, legumes selecionados (brócolis, acelga, cenoura) e molho especial.'
  },

  // SOBREMESAS & BEBIDAS
  {
    id: 'sob-01',
    type: 'alacarte',
    category: 'sobremesas',
    title: 'Harumaki de Nutella com Morango (4 un)',
    price: 24.90,
    badge: 'Doce',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80',
    description: 'Rolinho primavera crocante recheado com Nutella abundante e pedaços de morangos frescos com bola de sorvete.'
  },
  {
    id: 'beb-01',
    type: 'alacarte',
    category: 'bebidas',
    title: 'Saquê Hakushika Junmai (Garrafa 720ml)',
    price: 110.00,
    badge: 'Importado',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80',
    description: 'Saquê japonês artesanal importado, seco e aveludado, ideal para harmonizar com sashimis e rodízio.'
  }
];

// --- APP STATE ---
let currentMode = 'all'; // 'all', 'rodizio', 'alacarte'
let currentCategory = 'all';
let searchQuery = '';
let cart = [];
let activeProductModal = null;

// --- DOM ELEMENTS ---
document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function initApp() {
  renderMenu();
  setupEventListeners();
  updateCartUI();
}

function setupEventListeners() {
  // Mode switcher (Rodízio vs À la Carte)
  const modeBtns = document.querySelectorAll('.mode-btn');
  modeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      modeBtns.forEach(b => b.classList.remove('active'));
      const target = e.currentTarget;
      target.classList.add('active');
      currentMode = target.dataset.mode;
      renderMenu();
    });
  });

  // Category filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterBtns.forEach(b => b.classList.remove('active'));
      const target = e.currentTarget;
      target.classList.add('active');
      currentCategory = target.dataset.category;
      renderMenu();
    });
  });

  // Search input
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderMenu();
    });
  }

  // Cart drawer triggers
  const cartTrigger = document.getElementById('cartTrigger');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const cartOverlay = document.getElementById('cartOverlay');

  if (cartTrigger) cartTrigger.addEventListener('click', toggleCartDrawer);
  if (closeCartBtn) closeCartBtn.addEventListener('click', toggleCartDrawer);
  if (cartOverlay) {
    cartOverlay.addEventListener('click', (e) => {
      if (e.target === cartOverlay) toggleCartDrawer();
    });
  }

  // Checkout modal triggers
  const checkoutBtn = document.getElementById('checkoutBtn');
  const checkoutModal = document.getElementById('checkoutModal');
  const closeCheckoutBtn = document.getElementById('closeCheckoutBtn');

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) {
        showToast('Seu carrinho está vazio! Adicione itens primeiro.', 'warning');
        return;
      }
      toggleCartDrawer();
      openModal(checkoutModal);
    });
  }

  if (closeCheckoutBtn) {
    closeCheckoutBtn.addEventListener('click', () => closeModal(checkoutModal));
  }

  // Checkout form submit
  const checkoutForm = document.getElementById('checkoutForm');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', handleCheckoutSubmit);
  }

  // Reservation form submit
  const reservationForm = document.getElementById('reservationForm');
  if (reservationForm) {
    reservationForm.addEventListener('submit', handleReservationSubmit);
  }
}

// --- RENDER MENU PRODUCTS ---
function renderMenu() {
  const container = document.getElementById('menuGridContainer');
  const rodizioContainer = document.getElementById('rodizioGridContainer');

  // Filter products
  let filtered = PRODUCTS.filter(prod => {
    // Mode match
    if (currentMode !== 'all' && prod.type !== currentMode) return false;
    // Category match
    if (currentCategory !== 'all' && prod.category !== currentCategory) return false;
    // Search match
    if (searchQuery !== '') {
      const matchTitle = prod.title.toLowerCase().includes(searchQuery);
      const matchDesc = prod.description.toLowerCase().includes(searchQuery);
      if (!matchTitle && !matchDesc) return false;
    }
    return true;
  });

  // Separate Rodízio Cards vs À la Carte Cards
  const rodizioItems = filtered.filter(p => p.type === 'rodizio');
  const alacarteItems = filtered.filter(p => p.type !== 'rodizio');

  // Render Rodízio section
  if (rodizioContainer) {
    if (rodizioItems.length === 0) {
      rodizioContainer.style.display = 'none';
    } else {
      rodizioContainer.style.display = 'grid';
      rodizioContainer.innerHTML = rodizioItems.map(item => `
        <div class="rodizio-card ${item.badge === 'Recomendado' ? 'popular' : ''}">
          ${item.badge ? `<div class="popular-ribbon">${item.badge}</div>` : ''}
          <div class="rodizio-card-header">
            <h3>${item.title}</h3>
            <p>${item.description}</p>
          </div>
          <div class="rodizio-price">
            R$ ${item.price.toFixed(2).replace('.', ',')} <span>/ pessoa</span>
          </div>
          <ul class="rodizio-features-list">
            ${item.features.map(f => `
              <li>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                ${f}
              </li>
            `).join('')}
          </ul>
          <button class="btn-primary" onclick="addToCart('${item.id}')" style="width: 100%; justify-content: center;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
            Garantir Rodízio
          </button>
        </div>
      `).join('');
    }
  }

  // Render Menu Grid (À la Carte)
  if (container) {
    if (alacarteItems.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem; color: var(--text-muted);">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin-bottom: 1rem; opacity: 0.5;"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          <h3>Nenhum prato encontrado</h3>
          <p>Tente alterar o filtro ou pesquisar por outro ingrediente.</p>
        </div>
      `;
    } else {
      container.innerHTML = alacarteItems.map(item => `
        <div class="product-card">
          <div class="product-img-wrapper">
            <img src="${item.image}" alt="${item.title}" loading="lazy" />
            ${item.badge ? `<span class="product-badge ${item.badge === 'Chef Special' ? 'gold' : ''}">${item.badge}</span>` : ''}
          </div>
          <div class="product-content">
            <h4 class="product-title">${item.title}</h4>
            <p class="product-description">${item.description}</p>
            <div class="product-footer">
              <span class="product-price">R$ ${item.price.toFixed(2).replace('.', ',')}</span>
              <button class="btn-add-cart" onclick="addToCart('${item.id}')" title="Adicionar ao carrinho">
                +
              </button>
            </div>
          </div>
        </div>
      `).join('');
    }
  }
}

// --- CART MANAGEMENT ---
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  updateCartUI();
  showToast(`"${product.title}" adicionado ao carrinho!`, 'success');
}

function updateQuantity(productId, change) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }

  updateCartUI();
}

function updateCartUI() {
  const cartBody = document.getElementById('cartBody');
  const cartBadge = document.getElementById('cartBadge');
  const cartSubtotal = document.getElementById('cartSubtotal');
  const cartTotal = document.getElementById('cartTotal');

  // Count items
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 0 ? 12.00 : 0.00;
  const total = subtotal + deliveryFee;

  if (cartBadge) cartBadge.textContent = totalCount;

  if (cartBody) {
    if (cart.length === 0) {
      cartBody.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon">🍱</div>
          <h4>Seu carrinho está vazio</h4>
          <p>Escolha um de nossos rodízios ou pratos à la carte para começar.</p>
        </div>
      `;
    } else {
      cartBody.innerHTML = cart.map(item => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.title}" class="cart-item-img" />
          <div class="cart-item-info">
            <h5 class="cart-item-title">${item.title}</h5>
            <div class="cart-item-price">R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}</div>
            <div class="cart-item-qty">
              <button class="qty-btn" onclick="updateQuantity('${item.id}', -1)">-</button>
              <span>${item.quantity}</span>
              <button class="qty-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
            </div>
          </div>
        </div>
      `).join('');
    }
  }

  if (cartSubtotal) cartSubtotal.textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
  if (cartTotal) cartTotal.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

function toggleCartDrawer() {
  const overlay = document.getElementById('cartOverlay');
  if (overlay) overlay.classList.toggle('open');
}

// --- MODAL CONTROLS ---
function openModal(modalEl) {
  if (modalEl) modalEl.classList.add('open');
}

function closeModal(modalEl) {
  if (modalEl) modalEl.classList.remove('open');
}

// --- CHECKOUT SUBMISSION (WHATSAPP INTEGRATION) ---
function handleCheckoutSubmit(e) {
  e.preventDefault();

  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const orderType = document.getElementById('orderType').value;
  const address = document.getElementById('custAddress').value.trim();
  const payment = document.getElementById('paymentMethod').value;
  const notes = document.getElementById('orderNotes').value.trim();

  if (!name || !phone) {
    showToast('Por favor, preencha nome e telefone.', 'warning');
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = orderType === 'delivery' ? 12.00 : 0.00;
  const total = subtotal + deliveryFee;

  // Build WhatsApp text
  let msg = `*--- NOVO PEDIDO - SAKURA SUSHI ---*\n\n`;
  msg += `👤 *Cliente:* ${name}\n`;
  msg += `📞 *Telefone:* ${phone}\n`;
  msg += `📍 *Tipo:* ${orderType === 'delivery' ? 'Entrega em Domicílio' : 'Retirada no Balcão'}\n`;
  if (orderType === 'delivery') {
    msg += `🏠 *Endereço:* ${address}\n`;
  }
  msg += `💳 *Forma de Pagamento:* ${payment}\n\n`;
  msg += `*ITENS DO PEDIDO:*\n`;

  cart.forEach(item => {
    msg += `• ${item.quantity}x ${item.title} - R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}\n`;
  });

  msg += `\nSubtotal: R$ ${subtotal.toFixed(2).replace('.', ',')}\n`;
  if (orderType === 'delivery') {
    msg += `Taxa de Entrega: R$ ${deliveryFee.toFixed(2).replace('.', ',')}\n`;
  }
  msg += `*TOTAL: R$ ${total.toFixed(2).replace('.', ',')}*\n`;

  if (notes) {
    msg += `\n📝 *Observações:* ${notes}\n`;
  }

  // Open WhatsApp link
  const phoneNum = '5511999999999'; // Restaurant WhatsApp Number
  const encodedMsg = encodeURIComponent(msg);
  const waUrl = `https://wa.me/${phoneNum}?text=${encodedMsg}`;

  // Clear cart and close modal
  cart = [];
  updateCartUI();
  closeModal(document.getElementById('checkoutModal'));

  showToast('Pedido preparado com sucesso! Redirecionando para o WhatsApp...', 'success');

  setTimeout(() => {
    window.open(waUrl, '_blank');
  }, 1200);
}

// --- RESERVATION HANDLER ---
function handleReservationSubmit(e) {
  e.preventDefault();

  const name = document.getElementById('resName').value;
  const date = document.getElementById('resDate').value;
  const time = document.getElementById('resTime').value;
  const guests = document.getElementById('resGuests').value;

  showToast(`Reserva solicitada para ${name} no dia ${date} às ${time} (${guests} pessoas)!`, 'success');

  e.target.reset();
}

// --- TOAST NOTIFICATION ---
function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span>${type === 'success' ? '✅' : type === 'warning' ? '⚠️' : 'ℹ️'}</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}
