/* ============================================================
   NOVA MENSWEAR — MAIN JS
   ============================================================ */

// ---- NAVBAR scroll effect ---------------------------------
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });
}

// ---- HAMBURGER menu ---------------------------------------
const hamburger = document.getElementById('hamburger');
const navDrawer = document.getElementById('nav-drawer');
if (hamburger && navDrawer) {
  hamburger.addEventListener('click', () => {
    navDrawer.classList.toggle('open');
  });
  // Close on link click
  navDrawer.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navDrawer.classList.remove('open'));
  });
}

// ---- SCROLL REVEAL ----------------------------------------
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

// ---- FEATURED PRODUCTS render (homepage) ------------------
function renderFeatured() {
  const grid = document.getElementById('featured-grid');
  if (!grid) return;
  const featured = PRODUCTS.slice(0, 4);
  grid.innerHTML = featured.map(p => productCardHTML(p)).join('');
}

// ---- PRODUCT CARD HTML helper -----------------------------
function productCardHTML(p, full = false) {
  const disc = Math.round(((p.original - p.price) / p.original) * 100);
  const tagClass = { new:'tag-new', bestseller:'tag-bestseller', trending:'tag-trending', hot:'tag-hot' }[p.tag] || '';
  const sizesHTML = full && p.sizes
    ? `<div class="prod-sizes">${p.sizes.map(s => `<span>${s}</span>`).join('')}</div>`
    : '';
  const descHTML = full && p.desc ? `<p class="prod-desc">${p.desc}</p>` : '';

  return `
    <div class="prod-card">
      <div class="prod-img-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <div class="prod-img-overlay"></div>
        ${p.tag ? `<span class="prod-tag ${tagClass}">${p.tag}</span>` : ''}
        ${disc > 0 ? `<span class="prod-disc">-${disc}%</span>` : ''}
        <a href="${waLink(p.name)}" target="_blank" rel="noopener" class="prod-quick">
          ${svgWA(14)} Quick Order
        </a>
      </div>
      <div class="prod-body">
        <div class="prod-cat">${p.category}</div>
        <div class="prod-name">${p.name}</div>
        ${descHTML}
        ${sizesHTML}
        <div class="prod-footer">
          <div>
            <div class="prod-price">₹${p.price.toLocaleString('en-IN')}</div>
            <div class="prod-orig">₹${p.original.toLocaleString('en-IN')}</div>
          </div>
        </div>
        <a href="${waLink(p.name)}" target="_blank" rel="noopener" class="prod-wa-btn">
          ${svgWA(14)} Order on WhatsApp
        </a>
      </div>
    </div>`;
}

function svgWA(size = 16) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>`;
}

// ---- SHOP PAGE logic --------------------------------------
function initShop() {
  const grid      = document.getElementById('shop-grid');
  const countEl   = document.getElementById('shop-count');
  const searchIn  = document.getElementById('shop-search');
  const sortSel   = document.getElementById('shop-sort');
  const tabsWrap  = document.getElementById('cat-tabs');
  if (!grid) return;

  let activeCategory = getParam('category') || 'All';
  let searchVal = '';
  let sortVal   = 'default';

  // Build tabs
  const cats = ['All', 'Shirts', 'T-Shirts', 'Jeans & Pants', 'Casual Wear'];
  tabsWrap.innerHTML = cats.map(c =>
    `<button class="cat-tab${c === activeCategory ? ' active' : ''}" data-cat="${c}">${c}</button>`
  ).join('') + `<button class="cat-tab clear-btn" id="clear-btn" style="display:${activeCategory !== 'All' ? 'inline-flex' : 'none'}">✕ Clear</button>`;

  tabsWrap.querySelectorAll('.cat-tab:not(.clear-btn)').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.cat;
      tabsWrap.querySelectorAll('.cat-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('clear-btn').style.display = activeCategory !== 'All' ? 'inline-flex' : 'none';
      render();
    });
  });
  document.getElementById('clear-btn').addEventListener('click', () => {
    activeCategory = 'All'; searchIn.value = ''; searchVal = '';
    tabsWrap.querySelectorAll('.cat-tab').forEach(b => b.classList.remove('active'));
    tabsWrap.querySelector('[data-cat="All"]').classList.add('active');
    document.getElementById('clear-btn').style.display = 'none';
    render();
  });

  searchIn.addEventListener('input', e => { searchVal = e.target.value; render(); });
  sortSel.addEventListener('change', e => { sortVal = e.target.value; render(); });

  function getFiltered() {
    let list = [...PRODUCTS];
    if (activeCategory !== 'All') list = list.filter(p => p.category === activeCategory);
    if (searchVal.trim()) {
      const q = searchVal.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }
    if (sortVal === 'price-asc')  list.sort((a,b) => a.price - b.price);
    if (sortVal === 'price-desc') list.sort((a,b) => b.price - a.price);
    if (sortVal === 'new')        list = list.filter(p => p.tag === 'new').concat(list.filter(p => p.tag !== 'new'));
    return list;
  }

  function render() {
    const list = getFiltered();
    countEl.textContent = `${list.length} product${list.length !== 1 ? 's' : ''} found`;
    if (list.length === 0) {
      grid.innerHTML = `<div class="no-results"><h3>NO RESULTS</h3><p>Try a different search or category.</p></div>`;
    } else {
      grid.innerHTML = list.map(p => productCardHTML(p, true)).join('');
    }
    // re-observe reveals
    grid.querySelectorAll('.prod-card').forEach((el, i) => {
      el.classList.add('reveal');
      setTimeout(() => el.classList.add('visible'), i * 60);
    });
  }

  render();
}

function getParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

// ---- INIT on DOM ready ------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  renderFeatured();
  initShop();

  // re-observe any late reveals
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
});
