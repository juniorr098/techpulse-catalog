/**
 * TechPulse - Lógica Principal (JavaScript Vanilla)
 * Navegación SPA por vistas separadas, consumo de API REST, KPIs en vivo y gestión de alertas.
 */

const API_URL = 'https://fakestoreapi.com/products';
let allProducts = [];
let currentFontSize = 100;

// Referencias al DOM
const productsGrid = document.getElementById('products-grid');
const apiStatus = document.getElementById('api-status');
const resultsCounter = document.getElementById('results-counter');

const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');
const sortFilter = document.getElementById('sort-filter');

const btnToggleGuide = document.getElementById('btn-toggle-guide');
const guidePanel = document.getElementById('guide-panel');

const btnTheme = document.getElementById('btn-theme');
const btnFontInc = document.getElementById('btn-font-inc');
const btnFontDec = document.getElementById('btn-font-dec');

const navButtons = document.querySelectorAll('.nav-link');
const viewSections = document.querySelectorAll('.app-view');
const switchTriggers = document.querySelectorAll('[data-view]');

const alertForm = document.getElementById('alert-form');
const btnSubmit = document.getElementById('btn-submit');
const formFeedback = document.getElementById('form-feedback');
const alertsList = document.getElementById('alerts-list');

/* ==========================================================
   1. NAVEGACIÓN ENTRE VISTAS SEPARADAS (SPA)
   ========================================================== */
function switchView(viewName) {
  viewSections.forEach(section => {
    if (section.id === `view-${viewName}`) {
      section.classList.remove('hidden-view');
      section.classList.add('active-view');
    } else {
      section.classList.remove('active-view');
      section.classList.add('hidden-view');
    }
  });

  navButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

switchTriggers.forEach(trigger => {
  trigger.addEventListener('click', (e) => {
    e.preventDefault();
    const targetView = trigger.dataset.view;
    if (targetView) {
      switchView(targetView);
    }
  });
});

/* ==========================================================
   2. CONSUMO DE API EXTERNA ASÍNCRONA + ACTUALIZACIÓN DE KPIs
   ========================================================== */
async function fetchProducts() {
  apiStatus.textContent = 'Cargando catálogo en tiempo real desde la API...';
  apiStatus.classList.remove('error');

  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`Error del servidor HTTP: ${response.status}`);
    }

    const data = await response.json();
    allProducts = data.filter(item => item.category === 'electronics');

    apiStatus.textContent = '';
    updateDashboardKPIs(allProducts);
    applyFilters();
  } catch (error) {
    console.error('Fallo al obtener productos:', error);
    apiStatus.textContent = 'No se pudo conectar con el servidor de productos. Verifica tu conexión e inténtalo de nuevo.';
    apiStatus.classList.add('error');
    resultsCounter.textContent = '0 productos';
  }
}

function updateDashboardKPIs(products) {
  if (!products.length) return;
  const total = products.length;
  const prices = products.map(p => p.price);
  const avg = prices.reduce((acc, val) => acc + val, 0) / total;
  const min = Math.min(...prices);

  document.getElementById('kpi-total').textContent = `${total} uds.`;
  document.getElementById('kpi-avg').textContent = `${avg.toFixed(2)} €`;
  document.getElementById('kpi-min').textContent = `${min.toFixed(2)} €`;
}

/* ==========================================================
   3. RENDERIZADO Y FILTRADO DINÁMICO DEL CATÁLOGO
   ========================================================== */
const LOCAL_PRODUCT_IMAGES = {
  9: 'assets/wd-2tb.png',
  10: 'assets/sandisk-ssd.png',
  11: 'assets/silicon-ssd.png',
  12: 'assets/wd-4tb.png',
  13: 'assets/acer-monitor.png',
  14: 'assets/samsung-monitor.png'
};

function renderProducts(productsList) {
  productsGrid.innerHTML = '';
  resultsCounter.textContent = `${productsList.length} ${productsList.length === 1 ? 'producto' : 'productos'}`;

  if (productsList.length === 0) {
    productsGrid.innerHTML = '<p>No se encontraron dispositivos que coincidan con tu búsqueda.</p>';
    return;
  }

  productsList.forEach(product => {
    const card = document.createElement('article');
    card.className = 'product-card';
    const ratingScore = product.rating ? product.rating.rate : '4.5';
    const localImgSrc = LOCAL_PRODUCT_IMAGES[product.id] || product.image;

    card.innerHTML = `
      <div class="product-img-box">
        <img src="${localImgSrc}" alt="Imagen de ${product.title}" loading="lazy">
      </div>
      <div>
        <div class="product-meta">
          <span class="product-category">Hardware</span>
          <span class="product-rating">★ ${ratingScore}</span>
        </div>
        <h3>${product.title}</h3>
      </div>
      <div class="product-footer">
        <p class="product-price">${product.price.toFixed(2)} €</p>
        <button type="button" class="btn-secondary btn-alert-quick" data-budget="${Math.ceil(product.price)}">
          Vigilar precio
        </button>
      </div>
    `;

    productsGrid.appendChild(card);
  });

  // Conectar botones "Vigilar precio" para llevar directo a la vista Alertas con el precio rellenado
  document.querySelectorAll('.btn-alert-quick').forEach(btn => {
    btn.addEventListener('click', () => {
      const budgetInput = document.getElementById('max-budget');
      budgetInput.value = btn.dataset.budget;
      validateField(budgetInput);
      checkFormValidity();
      switchView('alerta');
    });
  });
}

function applyFilters() {
  const searchTerm = searchInput.value.toLowerCase().trim();
  const selectedCategory = categoryFilter.value;
  const sortOrder = sortFilter.value;

  let filtered = allProducts.filter(product => {
    const titleLower = product.title.toLowerCase();
    const matchesText = titleLower.includes(searchTerm) ||
                        product.description.toLowerCase().includes(searchTerm);

    let matchesCategory = true;
    if (selectedCategory === 'ssd') {
      matchesCategory = titleLower.includes('ssd');
    } else if (selectedCategory === 'drive') {
      matchesCategory = titleLower.includes('drive') || titleLower.includes('portable');
    } else if (selectedCategory === 'monitor') {
      matchesCategory = titleLower.includes('monitor') || titleLower.includes('gaming') || titleLower.includes('acer') || titleLower.includes('samsung');
    }

    return matchesText && matchesCategory;
  });

  if (sortOrder === 'asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortOrder === 'desc') {
    filtered.sort((a, b) => b.price - a.price);
  }

  renderProducts(filtered);
}

/* ==========================================================
   4. CONTROLES DE COLAPSO Y ACCESIBILIDAD
   ========================================================== */
btnToggleGuide.addEventListener('click', () => {
  const isHidden = guidePanel.classList.toggle('hidden');
  btnToggleGuide.setAttribute('aria-expanded', String(!isHidden));
  btnToggleGuide.textContent = isHidden ? 'Mostrar guía rápida' : 'Ocultar guía rápida';
});

btnTheme.addEventListener('click', () => {
  const htmlEl = document.documentElement;
  const isDark = htmlEl.getAttribute('data-theme') === 'dark';
  htmlEl.setAttribute('data-theme', isDark ? 'light' : 'dark');
});

btnFontInc.addEventListener('click', () => {
  if (currentFontSize < 120) {
    currentFontSize += 10;
    document.documentElement.style.fontSize = `${currentFontSize}%`;
  }
});

btnFontDec.addEventListener('click', () => {
  if (currentFontSize > 85) {
    currentFontSize -= 10;
    document.documentElement.style.fontSize = `${currentFontSize}%`;
  }
});

/* ==========================================================
   5. VALIDACIÓN EN TIEMPO REAL Y REGISTRO DE ALERTAS
   ========================================================== */
const formInputs = alertForm.querySelectorAll('input, select');

function validateField(field) {
  const isValid = field.checkValidity();
  field.classList.toggle('valid', isValid);
  field.classList.toggle('invalid', !isValid);
  return isValid;
}

function checkFormValidity() {
  const allValid = Array.from(formInputs).every(input => input.checkValidity());
  btnSubmit.disabled = !allValid;
}

formInputs.forEach(input => {
  input.addEventListener('input', () => {
    validateField(input);
    checkFormValidity();
  });
  input.addEventListener('blur', () => {
    validateField(input);
    checkFormValidity();
  });
});

alertForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (alertForm.checkValidity()) {
    const userName = document.getElementById('user-name').value.trim();
    const category = document.getElementById('alert-category').value;
    const budget = document.getElementById('max-budget').value;

    const emptyMsg = alertsList.querySelector('.empty-alert-msg');
    if (emptyMsg) emptyMsg.remove();

    const li = document.createElement('li');
    li.className = 'alert-item';
    li.innerHTML = `
      <strong>${category}</strong> — Máx. ${budget} €<br>
      <small>Suscriptor: ${userName}</small>
    `;
    alertsList.prepend(li);

    formFeedback.textContent = `¡Alerta activada para ${userName}! Se ha añadido a tu lista lateral.`;
    alertForm.reset();
    formInputs.forEach(input => input.classList.remove('valid', 'invalid'));
    btnSubmit.disabled = true;
  }
});

// Listeners de filtros
searchInput.addEventListener('input', applyFilters);
categoryFilter.addEventListener('change', applyFilters);
sortFilter.addEventListener('change', applyFilters);

// Inicializar
document.addEventListener('DOMContentLoaded', fetchProducts);