/**
 * TechPulse - Lógica Principal (JavaScript Vanilla)
 * Navegación SPA por vistas separadas, consumo de API REST, multi-idioma ES/EN, KPIs en vivo y gestión de alertas.
 */

const API_URL = 'https://fakestoreapi.com/products';
let allProducts = [];
let currentFontSize = 100;
let currentLang = 'es';

// Diccionario Multi-idioma (Español / Inglés)
const I18N = {
  es: {
    nav_home: 'Inicio',
    nav_catalog: 'Catálogo',
    nav_compare: 'Comparativa',
    nav_alerts: 'Alertas de Precio',
    hero_pill: 'Monitorización en Tiempo Real',
    hero_title: 'Bienvenido a TechPulse',
    hero_subtitle: 'Analiza precios de hardware en directo, compara especificaciones de gama y programa avisos automáticos de bajada de precio.',
    btn_hide_guide: 'Ocultar guía rápida',
    btn_show_guide: 'Mostrar guía rápida',
    guide_text: '<strong>Cómo funciona la plataforma:</strong> Navega por las pestañas superiores para cambiar de vista sin recargar la página. Los datos del inventario se sincronizan automáticamente desde <em>FakeStore REST API</em>.',
    kpi1_title: 'Dispositivos Activos',
    kpi1_desc: 'Artículos de hardware disponibles',
    kpi2_title: 'Precio Medio',
    kpi2_desc: 'Media calculada en directo',
    kpi3_title: 'Mejor Oferta Actual',
    kpi3_desc: 'Precio mínimo detectado',
    act1_title: 'Explorar Catálogo',
    act1_desc: 'Filtra unidades SSD, discos externos y monitores gaming al instante.',
    act1_btn: 'Ir al Catálogo',
    act2_title: 'Tabla Comparativa',
    act2_desc: 'Revisa plazos de garantía, tiempos de envío y cobertura técnica.',
    act2_btn: 'Ver Comparativa',
    act3_title: 'Configurar Alertas',
    act3_desc: 'Define tu presupuesto máximo y recibe avisos cuando baje el precio.',
    act3_btn: 'Crear Alerta',
    cat_title: 'Catálogo de Hardware y Periféricos',
    cat_subtitle: 'Filtra por palabra clave, tipo de dispositivo u ordena por precio.',
    cat_loading: 'Cargando inventario...',
    lbl_search: 'Buscar producto:',
    ph_search: 'Ej. Monitor, SSD, Gaming...',
    lbl_category: 'Tipo de dispositivo:',
    opt_all: 'Todos los dispositivos',
    opt_ssd: 'Almacenamiento SSD',
    opt_drive: 'Discos Duros Externos',
    opt_monitor: 'Monitores y Gaming',
    lbl_sort: 'Ordenar por precio:',
    sort_def: 'Relevancia',
    sort_asc: 'Menor a mayor precio',
    sort_desc: 'Mayor a menor precio',
    watch_price: 'Vigilar precio',
    no_results: 'No se encontraron dispositivos que coincidan con tu búsqueda.',
    cmp_title: 'Comparativa de Gamas, Garantías y Logística',
    cmp_subtitle: 'Condiciones oficiales de soporte y cobertura según el tipo de componente.',
    th_range: 'Gama de Producto',
    th_tech: 'Interfaz / Tecnología',
    th_warranty: 'Garantía Legal',
    th_delivery: 'Tiempo de Entrega',
    th_support: 'Soporte Técnico',
    td_r1_c1: 'Unidades SSD Internas',
    td_r1_c3: '3 años (Fabricante)',
    td_r1_c4: '24 horas',
    td_r1_c5: 'Diagnóstico remoto 24/7',
    td_r2_c1: 'Discos Duros Portátiles',
    td_r2_c2: 'USB 3.0 / Alta capacidad',
    td_r2_c3: '3 años',
    td_r2_c4: '24 - 48 horas',
    td_r2_c5: 'Recuperación básica incluida',
    td_r3_c1: 'Monitores IPS Full HD',
    td_r3_c3: '3 años (Cobertura píxel)',
    td_r3_c4: '48 horas',
    td_r3_c5: 'Sustitución estándar',
    td_r4_c1: 'Monitores Gaming Curvos',
    td_r4_c3: '3 años Premium',
    td_r4_c4: '48 - 72 horas',
    td_r4_c5: 'Recogida y entrega en domicilio',
    cmp_note_title: 'Nota sobre envíos y devoluciones',
    cmp_note_desc: 'Todos los componentes incluyen 30 días de prueba sin compromiso y embalaje antiestático certificado.',
    alt_title: 'Gestión de Alertas de Stock y Precio',
    alt_subtitle: 'Registra un aviso personalizado y visualiza tus alertas activas en tiempo real.',
    lbl_name: 'Nombre completo *',
    ph_name: 'Ej. Carlos Mendoza',
    err_name: 'Introduce al menos 3 caracteres.',
    lbl_email: 'Correo electrónico *',
    ph_email: 'usuario@dominio.com',
    err_email: 'Introduce un correo electrónico válido.',
    lbl_alert_cat: 'Categoría de interés *',
    opt_select: '-- Selecciona una opción --',
    err_cat: 'Debes seleccionar una categoría.',
    lbl_budget: 'Presupuesto máximo (€) *',
    err_budget: 'El presupuesto debe estar entre 10€ y 5000€.',
    btn_submit: 'Activar Alerta de Precio',
    saved_title: 'Tus Alertas Activas',
    saved_empty: 'Aún no has registrado ninguna alerta en esta sesión.',
    footer_l1: '© 2026 TechPulse - Lenguajes de Marcas y Sistemas de Gestión de Información (M04).',
    footer_l2: 'Datos proporcionados en tiempo real mediante FakeStore REST API.'
  },
  en: {
    nav_home: 'Home',
    nav_catalog: 'Catalog',
    nav_compare: 'Comparison',
    nav_alerts: 'Price Alerts',
    hero_pill: 'Real-Time Monitoring',
    hero_title: 'Welcome to TechPulse',
    hero_subtitle: 'Analyze live hardware prices, compare tier specifications, and schedule automatic price-drop alerts.',
    btn_hide_guide: 'Hide quick guide',
    btn_show_guide: 'Show quick guide',
    guide_text: '<strong>How the platform works:</strong> Navigate through the top tabs to switch views without reloading the page. Inventory data syncs automatically from <em>FakeStore REST API</em>.',
    kpi1_title: 'Active Devices',
    kpi1_desc: 'Available hardware items',
    kpi2_title: 'Average Price',
    kpi2_desc: 'Live calculated average',
    kpi3_title: 'Best Current Deal',
    kpi3_desc: 'Lowest detected price',
    act1_title: 'Explore Catalog',
    act1_desc: 'Filter SSD drives, external storage, and gaming monitors instantly.',
    act1_btn: 'Go to Catalog',
    act2_title: 'Comparison Table',
    act2_desc: 'Check warranty terms, delivery times, and technical coverage.',
    act2_btn: 'View Comparison',
    act3_title: 'Configure Alerts',
    act3_desc: 'Set your maximum budget and get notified when prices drop.',
    act3_btn: 'Create Alert',
    cat_title: 'Hardware & Peripherals Catalog',
    cat_subtitle: 'Filter by keyword, device type, or sort by price.',
    cat_loading: 'Loading inventory...',
    lbl_search: 'Search product:',
    ph_search: 'E.g. Monitor, SSD, Gaming...',
    lbl_category: 'Device type:',
    opt_all: 'All devices',
    opt_ssd: 'SSD Storage',
    opt_drive: 'External Hard Drives',
    opt_monitor: 'Monitors & Gaming',
    lbl_sort: 'Sort by price:',
    sort_def: 'Relevance',
    sort_asc: 'Price: Low to High',
    sort_desc: 'Price: High to Low',
    watch_price: 'Watch price',
    no_results: 'No devices found matching your search.',
    cmp_title: 'Tiers, Warranties & Logistics Comparison',
    cmp_subtitle: 'Official support conditions and coverage by component category.',
    th_range: 'Product Tier',
    th_tech: 'Interface / Technology',
    th_warranty: 'Legal Warranty',
    th_delivery: 'Delivery Time',
    th_support: 'Technical Support',
    td_r1_c1: 'Internal SSD Drives',
    td_r1_c3: '3 years (Manufacturer)',
    td_r1_c4: '24 hours',
    td_r1_c5: '24/7 Remote diagnostics',
    td_r2_c1: 'Portable Hard Drives',
    td_r2_c2: 'USB 3.0 / High capacity',
    td_r2_c3: '3 years',
    td_r2_c4: '24 - 48 hours',
    td_r2_c5: 'Basic data recovery included',
    td_r3_c1: 'Full HD IPS Monitors',
    td_r3_c3: '3 years (Pixel coverage)',
    td_r3_c4: '48 hours',
    td_r3_c5: 'Standard replacement',
    td_r4_c1: 'Curved Gaming Monitors',
    td_r4_c3: '3 years Premium',
    td_r4_c4: '48 - 72 hours',
    td_r4_c5: 'Door-to-door pickup & delivery',
    cmp_note_title: 'Shipping and returns notice',
    cmp_note_desc: 'All components include a 30-day risk-free trial and certified anti-static packaging.',
    alt_title: 'Stock & Price Alerts Management',
    alt_subtitle: 'Register a custom notification and view your active alerts in real time.',
    lbl_name: 'Full name *',
    ph_name: 'E.g. Carlos Mendoza',
    err_name: 'Enter at least 3 characters.',
    lbl_email: 'Email address *',
    ph_email: 'user@domain.com',
    err_email: 'Enter a valid email address.',
    lbl_alert_cat: 'Category of interest *',
    opt_select: '-- Select an option --',
    err_cat: 'You must select a category.',
    lbl_budget: 'Maximum budget (€) *',
    err_budget: 'Budget must be between €10 and €5000.',
    btn_submit: 'Activate Price Alert',
    saved_title: 'Your Active Alerts',
    saved_empty: 'You have not registered any alerts in this session yet.',
    footer_l1: '© 2026 TechPulse - Markup Languages and Information Management Systems (M04).',
    footer_l2: 'Real-time data powered by FakeStore REST API.'
  }
};

// Referencias al DOM
const productsGrid = document.getElementById('products-grid');
const apiStatus = document.getElementById('api-status');
const resultsCounter = document.getElementById('results-counter');

const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');
const sortFilter = document.getElementById('sort-filter');

const btnToggleGuide = document.getElementById('btn-toggle-guide');
const guidePanel = document.getElementById('guide-panel');

const btnLang = document.getElementById('btn-lang');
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
   0. SISTEMA MULTI-IDIOMA (ES / EN)
   ========================================================== */
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  btnLang.textContent = lang === 'es' ? 'EN' : 'ES';

  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key]) {
      el.placeholder = dict[key];
    }
  });

  const isGuideHidden = guidePanel.classList.contains('hidden');
  btnToggleGuide.textContent = isGuideHidden ? dict.btn_show_guide : dict.btn_hide_guide;

  if (allProducts.length > 0) {
    updateDashboardKPIs(allProducts);
    applyFilters();
  }
}

btnLang.addEventListener('click', () => {
  applyLanguage(currentLang === 'es' ? 'en' : 'es');
});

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
  apiStatus.textContent = currentLang === 'es'
    ? 'Cargando catálogo en tiempo real desde la API...'
    : 'Loading real-time catalog from API...';
  apiStatus.classList.remove('error');

  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();
    allProducts = data.filter(item => item.category === 'electronics');

    apiStatus.textContent = '';
    updateDashboardKPIs(allProducts);
    applyFilters();
  } catch (error) {
    console.error('Fallo al obtener productos:', error);
    apiStatus.textContent = currentLang === 'es'
      ? 'No se pudo conectar con el servidor de productos. Verifica tu conexión e inténtalo de nuevo.'
      : 'Could not connect to product server. Check your connection and try again.';
    apiStatus.classList.add('error');
    resultsCounter.textContent = currentLang === 'es' ? '0 productos' : '0 products';
  }
}

function updateDashboardKPIs(products) {
  if (!products.length) return;
  const total = products.length;
  const prices = products.map(p => p.price);
  const avg = prices.reduce((acc, val) => acc + val, 0) / total;
  const min = Math.min(...prices);

  document.getElementById('kpi-total').textContent = currentLang === 'es' ? `${total} uds.` : `${total} units`;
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
  const unitLabel = currentLang === 'es'
    ? (productsList.length === 1 ? 'producto' : 'productos')
    : (productsList.length === 1 ? 'product' : 'products');
  resultsCounter.textContent = `${productsList.length} ${unitLabel}`;

  if (productsList.length === 0) {
    productsGrid.innerHTML = `<p>${I18N[currentLang].no_results}</p>`;
    return;
  }

  productsList.forEach(product => {
    const card = document.createElement('article');
    card.className = 'product-card';
    const ratingScore = product.rating ? product.rating.rate : '4.5';
    const localImgSrc = LOCAL_PRODUCT_IMAGES[product.id] || product.image;

    card.innerHTML = `
      <div class="product-img-box">
        <img src="${localImgSrc}" alt="${product.title}" loading="lazy">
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
          ${I18N[currentLang].watch_price}
        </button>
      </div>
    `;

    productsGrid.appendChild(card);
  });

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
  btnToggleGuide.textContent = isHidden ? I18N[currentLang].btn_show_guide : I18N[currentLang].btn_hide_guide;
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
    li.innerHTML = currentLang === 'es'
      ? `<strong>${category}</strong> — Máx. ${budget} €<br><small>Suscriptor: ${userName}</small>`
      : `<strong>${category}</strong> — Max. €${budget}<br><small>Subscriber: ${userName}</small>`;
    alertsList.prepend(li);

    formFeedback.textContent = currentLang === 'es'
      ? `¡Alerta activada para ${userName}! Se ha añadido a tu lista lateral.`
      : `Alert activated for ${userName}! Added to your side list.`;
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