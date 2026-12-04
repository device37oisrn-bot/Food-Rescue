/* ═══════════════════════════════════════════════
   FoodRescue – script.js
   ═══════════════════════════════════════════════ */

'use strict';

/* ─────────────────────────────────────────────
   CONSTANTS & CONFIG
───────────────────────────────────────────── */
const LS_KEY       = 'foodrescue_donations';
const LS_THEME_KEY = 'foodrescue_theme';
const MEALS_PER_KG = 3; // rough estimate for meals-saved calculation

const CATEGORY_EMOJI = {
  'Cooked Food'  : '🍛',
  'Fruits'       : '🍎',
  'Vegetables'   : '🥦',
  'Bakery'       : '🍞',
  'Packaged Food': '📦',
  'Dairy'        : '🥛',
  'Beverages'    : '🧃',
  'Snacks'       : '🍿',
  'Other'        : '🍽️',
};

const CATEGORY_CLASS = {
  'Cooked Food'  : 'cat-cooked',
  'Fruits'       : 'cat-fruits',
  'Vegetables'   : 'cat-vegetables',
  'Bakery'       : 'cat-bakery',
  'Packaged Food': 'cat-packaged',
  'Dairy'        : 'cat-dairy',
  'Beverages'    : 'cat-beverages',
  'Snacks'       : 'cat-snacks',
  'Other'        : 'cat-other',
};

const FRESHNESS_CLASS = {
  'Freshly Prepared': 'freshness-fresh',
  'Packaged'        : 'freshness-packaged',
  'Near Expiry'     : 'freshness-expiry',
};

/* ─────────────────────────────────────────────
   SAMPLE DATA (shown on first load)
───────────────────────────────────────────── */
const SAMPLE_DONATIONS = [
  {
    id        : 'sample-1',
    foodName  : 'Vegetable Biryani',
    category  : 'Cooked Food',
    quantity  : '25 portions',
    freshness : 'Freshly Prepared',
    location  : 'Spice Garden Restaurant, MG Road, Bangalore',
    pickupDate: formatDateStr(0),
    pickupTime: '19:00',
    description: 'Freshly prepared vegetable biryani with raita. Contains: gluten, dairy.',
    donorName : 'Spice Garden Restaurant',
    contact   : '9876543210',
    status    : 'Available',
    createdAt : new Date().toISOString(),
  },
  {
    id        : 'sample-2',
    foodName  : 'Assorted Bread & Rolls',
    category  : 'Bakery',
    quantity  : '2 kg',
    freshness : 'Freshly Prepared',
    location  : 'Daily Bread Bakery, Koramangala, Bangalore',
    pickupDate: formatDateStr(0),
    pickupTime: '20:30',
    description: 'Unsold bread loaves and dinner rolls from today. Wheat flour based, may contain nuts.',
    donorName : 'Daily Bread Bakery',
    contact   : 'dailybread@email.com',
    status    : 'Available',
    createdAt : new Date(Date.now() - 30 * 60000).toISOString(),
  },
  {
    id        : 'sample-3',
    foodName  : 'Mixed Fruit Basket',
    category  : 'Fruits',
    quantity  : '5 kg',
    freshness : 'Freshly Prepared',
    location  : 'Fresh Mart, Indiranagar, Bangalore',
    pickupDate: formatDateStr(0),
    pickupTime: '17:00',
    description: 'Ripe apples, bananas and oranges. No allergens. Perfectly edible.',
    donorName : 'Fresh Mart',
    contact   : '8765432109',
    status    : 'Claimed',
    createdAt : new Date(Date.now() - 2 * 3600000).toISOString(),
  },
  {
    id        : 'sample-4',
    foodName  : 'Dal Makhani & Roti',
    category  : 'Cooked Food',
    quantity  : '15 portions',
    freshness : 'Freshly Prepared',
    location  : 'Punjabi Dhaba, HSR Layout, Bangalore',
    pickupDate: formatDateStr(0),
    pickupTime: '21:00',
    description: 'Dal makhani with 30 rotis. Contains: dairy, gluten. Halal.',
    donorName : 'Punjabi Dhaba',
    contact   : '7654321098',
    status    : 'Available',
    createdAt : new Date(Date.now() - 45 * 60000).toISOString(),
  },
  {
    id        : 'sample-5',
    foodName  : 'Chocolate Birthday Cake',
    category  : 'Bakery',
    quantity  : '1 large cake (serves 20)',
    freshness : 'Freshly Prepared',
    location  : '24 Elm Street, Jayanagar, Bangalore',
    pickupDate: formatDateStr(0),
    pickupTime: '18:00',
    description: 'Leftover birthday cake – chocolate sponge with buttercream. Contains: eggs, dairy, gluten.',
    donorName : 'Meena Reddy',
    contact   : '',
    status    : 'Available',
    createdAt : new Date(Date.now() - 90 * 60000).toISOString(),
  },
  {
    id        : 'sample-6',
    foodName  : 'Greek Yogurt (12 cups)',
    category  : 'Dairy',
    quantity  : '12 cups × 150g',
    freshness : 'Near Expiry',
    location  : 'Namma Supermart, BTM Layout, Bangalore',
    pickupDate: formatDateStr(1),
    pickupTime: '10:00',
    description: 'Plain Greek yogurt expiring tomorrow. Still safe and nutritious. Contains: dairy.',
    donorName : 'Namma Supermart',
    contact   : '6543210987',
    status    : 'Available',
    createdAt : new Date(Date.now() - 3 * 3600000).toISOString(),
  },
  {
    id        : 'sample-7',
    foodName  : 'Paneer Butter Masala',
    category  : 'Cooked Food',
    quantity  : '10 portions',
    freshness : 'Freshly Prepared',
    location  : 'Taste of India, Whitefield, Bangalore',
    pickupDate: formatDateStr(0),
    pickupTime: '22:00',
    description: 'Paneer butter masala with steamed rice. Contains: dairy.',
    donorName : 'Taste of India',
    contact   : '5432109876',
    status    : 'Collected',
    createdAt : new Date(Date.now() - 5 * 3600000).toISOString(),
  },
  {
    id        : 'sample-8',
    foodName  : 'Seasonal Vegetable Mix',
    category  : 'Vegetables',
    quantity  : '8 kg',
    freshness : 'Freshly Prepared',
    location  : 'Sunday Farmers Market, Cubbon Park, Bangalore',
    pickupDate: formatDateStr(1),
    pickupTime: '12:00',
    description: 'Unsold seasonal vegetables: tomatoes, capsicum, beans, carrots. No allergens.',
    donorName : 'Green Farms Stall',
    contact   : '4321098765',
    status    : 'Available',
    createdAt : new Date(Date.now() - 4 * 3600000).toISOString(),
  },
];

function formatDateStr(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
}

/* ─────────────────────────────────────────────
   STATE
───────────────────────────────────────────── */
let donations       = [];
let currentPage     = 'home';
let findFilter      = { cat: 'All', search: '' };
let myDonFilter     = 'all';
let pendingRescueId = null;
let pendingDeleteId = null;
let pendingCollectId= null;

/* ─────────────────────────────────────────────
   LOCALSTORAGE HELPERS
───────────────────────────────────────────── */
function loadDonations() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      donations = JSON.parse(raw);
    } else {
      donations = JSON.parse(JSON.stringify(SAMPLE_DONATIONS));
      saveDonations();
    }
  } catch (e) {
    donations = JSON.parse(JSON.stringify(SAMPLE_DONATIONS));
  }
}

function saveDonations() {
  localStorage.setItem(LS_KEY, JSON.stringify(donations));
}

/* ─────────────────────────────────────────────
   THEME
───────────────────────────────────────────── */
function loadTheme() {
  const saved = localStorage.getItem(LS_THEME_KEY) || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  document.getElementById('themeIcon').textContent = saved === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem(LS_THEME_KEY, next);
  document.getElementById('themeIcon').textContent = next === 'dark' ? '☀️' : '🌙';
}

/* ─────────────────────────────────────────────
   NAVIGATION
───────────────────────────────────────────── */
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active');
    p.classList.add('hidden');
  });
  const target = document.getElementById('page-' + page);
  if (target) {
    target.classList.remove('hidden');
    target.classList.add('active');
  }

  document.querySelectorAll('.nav-link').forEach(a => {
    a.classList.toggle('active', a.dataset.page === page);
  });

  currentPage = page;
  closeNav();
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Render the page
  if (page === 'home')        renderHome();
  if (page === 'find')        renderFind();
  if (page === 'mydonations') renderMyDonations();
  if (page === 'impact')      renderImpact();
}

function closeNav() {
  const burger = document.getElementById('hamburger');
  const links  = document.getElementById('navLinks');
  burger.classList.remove('open');
  links.classList.remove('open');
}

/* ─────────────────────────────────────────────
   STATS HELPERS
───────────────────────────────────────────── */
function getStats() {
  const total     = donations.length;
  const available = donations.filter(d => d.status === 'Available').length;
  const rescued   = donations.filter(d => d.status === 'Claimed' || d.status === 'Collected').length;
  const collected = donations.filter(d => d.status === 'Collected').length;
  const meals     = Math.round(rescued * MEALS_PER_KG);
  return { total, available, rescued, collected, meals };
}

function updateStatStrip() {
  const s = getStats();
  setText('stat-total',     s.total);
  setText('stat-available', s.available);
  setText('stat-rescued',   s.rescued);
  setText('stat-meals',     s.meals);
}

/* ─────────────────────────────────────────────
   CARD BUILDER
───────────────────────────────────────────── */
function buildCard(d, context = 'find') {
  const emoji      = CATEGORY_EMOJI[d.category]  || '🍽️';
  const bannerCls  = CATEGORY_CLASS[d.category]  || 'cat-other';
  const freshCls   = FRESHNESS_CLASS[d.freshness] || '';
  const statusCls  = d.status === 'Available' ? 'badge-available'
                   : d.status === 'Claimed'   ? 'badge-claimed'
                   :                             'badge-collected';

  const pickupDisplay = d.pickupDate
    ? `${formatDateDisplay(d.pickupDate)}${d.pickupTime ? ' at ' + formatTime(d.pickupTime) : ''}`
    : '—';

  const card = document.createElement('div');
  card.className = 'food-card';
  card.dataset.id = d.id;

  /* Banner */
  const banner = document.createElement('div');
  banner.className = `card-banner ${bannerCls}`;
  banner.innerHTML = `
    <span>${emoji}</span>
    <span class="card-status-badge ${statusCls}">${d.status}</span>
  `;

  /* Body */
  const body = document.createElement('div');
  body.className = 'card-body';
  body.innerHTML = `
    <div class="card-title">${escHtml(d.foodName)}</div>
    <div class="card-meta">
      <div class="card-meta-row"><span class="card-meta-icon">📦</span><span>${escHtml(d.quantity)}</span></div>
      <div class="card-meta-row"><span class="card-meta-icon">📍</span><span>${escHtml(d.location)}</span></div>
      <div class="card-meta-row"><span class="card-meta-icon">🕐</span><span>${escHtml(pickupDisplay)}</span></div>
      ${d.donorName ? `<div class="card-meta-row"><span class="card-meta-icon">👤</span><span>${escHtml(d.donorName)}</span></div>` : ''}
      ${d.description ? `<div class="card-meta-row"><span class="card-meta-icon">📝</span><span>${escHtml(truncate(d.description, 80))}</span></div>` : ''}
    </div>
    <div class="card-tags">
      <span class="tag">${escHtml(d.category)}</span>
      <span class="tag ${freshCls}">${escHtml(d.freshness)}</span>
    </div>
  `;

  /* Footer buttons depend on context */
  const footer = document.createElement('div');
  footer.className = 'card-footer';

  if (context === 'find') {
    if (d.status === 'Available') {
      const btn = document.createElement('button');
      btn.className = 'btn btn-orange btn-sm';
      btn.textContent = '🚑 Rescue This Food';
      btn.addEventListener('click', () => openRescueModal(d.id));
      footer.appendChild(btn);
    } else if (d.status === 'Claimed') {
      const btn = document.createElement('button');
      btn.className = 'btn btn-sm btn-ghost';
      btn.textContent = '✅ Mark as Collected';
      btn.addEventListener('click', () => openCollectModal(d.id));
      footer.appendChild(btn);
    } else {
      const tag = document.createElement('span');
      tag.className = 'btn btn-sm btn-ghost';
      tag.style.pointerEvents = 'none';
      tag.textContent = '✅ Collected';
      footer.appendChild(tag);
    }
  }

  if (context === 'mydonations') {
    if (d.status === 'Claimed') {
      const collectBtn = document.createElement('button');
      collectBtn.className = 'btn btn-sm btn-outline-green';
      collectBtn.textContent = '✅ Mark Collected';
      collectBtn.addEventListener('click', () => openCollectModal(d.id));
      footer.appendChild(collectBtn);
    }
    const delBtn = document.createElement('button');
    delBtn.className = 'btn btn-sm btn-danger-outline';
    delBtn.textContent = '🗑️ Delete';
    delBtn.addEventListener('click', () => openDeleteModal(d.id));
    footer.appendChild(delBtn);
  }

  if (context === 'home') {
    if (d.status === 'Available') {
      const btn = document.createElement('button');
      btn.className = 'btn btn-orange btn-sm';
      btn.textContent = '🚑 Rescue This Food';
      btn.addEventListener('click', () => { showPage('find'); });
      footer.appendChild(btn);
    }
  }

  card.appendChild(banner);
  card.appendChild(body);
  if (footer.children.length) card.appendChild(footer);

  return card;
}

/* ─────────────────────────────────────────────
   RENDER: HOME
───────────────────────────────────────────── */
function renderHome() {
  updateStatStrip();

  const container = document.getElementById('recentCards');
  const empty     = document.getElementById('homeEmpty');
  container.innerHTML = '';

  const recent = [...donations]
    .sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt))
    .filter(d => d.status === 'Available')
    .slice(0, 6);

  if (recent.length === 0) {
    empty.classList.remove('hidden');
    container.classList.add('hidden');
  } else {
    empty.classList.add('hidden');
    container.classList.remove('hidden');
    recent.forEach(d => container.appendChild(buildCard(d, 'home')));
  }
}

/* ─────────────────────────────────────────────
   RENDER: FIND FOOD
───────────────────────────────────────────── */
function renderFind() {
  const container = document.getElementById('findCards');
  const empty     = document.getElementById('findEmpty');
  container.innerHTML = '';

  const q = findFilter.search.toLowerCase().trim();

  let filtered = donations.filter(d => d.status === 'Available');

  if (findFilter.cat !== 'All') {
    filtered = filtered.filter(d => d.category === findFilter.cat);
  }
  if (q) {
    filtered = filtered.filter(d =>
      d.foodName.toLowerCase().includes(q) ||
      d.location.toLowerCase().includes(q) ||
      d.category.toLowerCase().includes(q) ||
      (d.description || '').toLowerCase().includes(q)
    );
  }

  filtered.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));

  if (filtered.length === 0) {
    empty.classList.remove('hidden');
    container.classList.add('hidden');
  } else {
    empty.classList.add('hidden');
    container.classList.remove('hidden');
    filtered.forEach(d => container.appendChild(buildCard(d, 'find')));
  }
}

/* ─────────────────────────────────────────────
   RENDER: MY DONATIONS
───────────────────────────────────────────── */
function renderMyDonations() {
  const container = document.getElementById('myDonationCards');
  const empty     = document.getElementById('myEmpty');
  container.innerHTML = '';

  let filtered = [...donations].sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));

  if (myDonFilter !== 'all') {
    filtered = filtered.filter(d => d.status === myDonFilter);
  }

  if (filtered.length === 0) {
    empty.classList.remove('hidden');
    container.classList.add('hidden');
  } else {
    empty.classList.add('hidden');
    container.classList.remove('hidden');
    filtered.forEach(d => container.appendChild(buildCard(d, 'mydonations')));
  }
}

/* ─────────────────────────────────────────────
   RENDER: IMPACT
───────────────────────────────────────────── */
function renderImpact() {
  const s = getStats();

  setText('imp-total',     s.total);
  setText('imp-rescued',   s.rescued);
  setText('imp-collected', s.collected);
  setText('imp-meals',     s.meals);

  /* Category breakdown */
  const bars    = document.getElementById('breakdownBars');
  bars.innerHTML = '';

  const catCounts = {};
  donations.forEach(d => {
    catCounts[d.category] = (catCounts[d.category] || 0) + 1;
  });

  const max = Math.max(...Object.values(catCounts), 1);

  Object.entries(catCounts)
    .sort((a,b) => b[1] - a[1])
    .forEach(([cat, count]) => {
      const pct  = Math.round((count / max) * 100);
      const row  = document.createElement('div');
      row.className = 'bar-row';
      row.innerHTML = `
        <span class="bar-label">${CATEGORY_EMOJI[cat] || '🍽️'} ${escHtml(cat)}</span>
        <div class="bar-track"><div class="bar-fill" style="width:0%" data-pct="${pct}"></div></div>
        <span class="bar-count">${count}</span>
      `;
      bars.appendChild(row);
    });

  if (Object.keys(catCounts).length === 0) {
    bars.innerHTML = '<p style="color:var(--text-muted);font-size:.9rem;">No donation data yet.</p>';
  }

  /* Animate bars */
  requestAnimationFrame(() => {
    document.querySelectorAll('.bar-fill').forEach(el => {
      el.style.width = el.dataset.pct + '%';
    });
  });

  /* Environmental impact */
  const envEl = document.getElementById('envFacts');
  envEl.innerHTML = '';

  const co2Saved  = Math.round(s.rescued * 2.5);  // ~2.5 kg CO2 per food rescue
  const waterSaved = Math.round(s.rescued * 1000); // ~1000 L water per kg food
  const kgSaved   = Math.round(s.rescued * 0.8);  // avg ~0.8 kg per rescue

  const facts = [
    { icon: '🌍', num: co2Saved + ' kg',  label: 'CO₂ Emissions Prevented' },
    { icon: '💧', num: waterSaved + ' L', label: 'Water Resources Saved' },
    { icon: '♻️', num: kgSaved + ' kg',   label: 'Food Waste Prevented' },
  ];

  facts.forEach(f => {
    const el = document.createElement('div');
    el.className = 'env-fact';
    el.innerHTML = `
      <div class="env-fact-icon">${f.icon}</div>
      <div class="env-fact-num">${f.num}</div>
      <div class="env-fact-label">${f.label}</div>
    `;
    envEl.appendChild(el);
  });
}

/* ─────────────────────────────────────────────
   DONATE FORM
───────────────────────────────────────────── */
function setupDonateForm() {
  const form = document.getElementById('donateForm');

  /* Set min date to today */
  document.getElementById('pickupDate').min = formatDateStr(0);

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validateForm()) return;

    const donation = {
      id        : 'don-' + Date.now() + '-' + Math.random().toString(36).slice(2,7),
      foodName  : val('foodName'),
      category  : val('foodCategory'),
      quantity  : val('quantity'),
      freshness : val('freshness'),
      location  : val('location'),
      pickupDate: val('pickupDate'),
      pickupTime: val('pickupTime'),
      description: val('description'),
      donorName : val('donorName'),
      contact   : val('contact'),
      status    : 'Available',
      createdAt : new Date().toISOString(),
    };

    donations.unshift(donation);
    saveDonations();

    showToast('🎉 Food donation listed successfully! Thank you for sharing.', 'success');
    form.reset();
    clearFormErrors();

    // Brief delay then navigate to find page to see the donation
    setTimeout(() => showPage('find'), 1200);
  });

  document.getElementById('resetForm').addEventListener('click', () => {
    if (confirm('Clear all form fields?')) {
      form.reset();
      clearFormErrors();
    }
  });
}

function val(id) {
  return (document.getElementById(id)?.value || '').trim();
}

function validateForm() {
  clearFormErrors();
  let valid = true;

  const required = [
    { id: 'foodName',     label: 'Food name'       },
    { id: 'foodCategory', label: 'Category'        },
    { id: 'quantity',     label: 'Quantity'        },
    { id: 'freshness',    label: 'Freshness'       },
    { id: 'location',     label: 'Pickup location' },
    { id: 'pickupDate',   label: 'Pickup date'     },
    { id: 'pickupTime',   label: 'Pickup time'     },
  ];

  required.forEach(({ id, label }) => {
    if (!val(id)) {
      showFieldError(id, `${label} is required.`);
      valid = false;
    }
  });

  /* Date must not be in the past */
  const dateVal = val('pickupDate');
  if (dateVal && dateVal < formatDateStr(0)) {
    showFieldError('pickupDate', 'Pickup date cannot be in the past.');
    valid = false;
  }

  return valid;
}

function showFieldError(id, msg) {
  const el  = document.getElementById(id);
  const err = document.getElementById('err-' + id);
  if (el)  el.classList.add('error');
  if (err) err.textContent = msg;
}

function clearFormErrors() {
  document.querySelectorAll('.field-error').forEach(e => e.textContent = '');
  document.querySelectorAll('input.error, select.error, textarea.error')
    .forEach(e => e.classList.remove('error'));
}

/* ─────────────────────────────────────────────
   RESCUE MODAL
───────────────────────────────────────────── */
function openRescueModal(id) {
  const d = donations.find(x => x.id === id);
  if (!d) return;
  if (d.status !== 'Available') {
    showToast('⚠️ This donation has already been claimed.', 'error');
    return;
  }
  pendingRescueId = id;
  document.getElementById('rescueModalBody').textContent =
    `Claim "${d.foodName}" (${d.quantity}) from ${d.location}?`;
  openModal('rescueModal');
}

function confirmRescue() {
  if (!pendingRescueId) return;
  const d = donations.find(x => x.id === pendingRescueId);
  if (d && d.status === 'Available') {
    d.status = 'Claimed';
    saveDonations();
    showToast('🚑 Food rescued! Please collect it on time.', 'success');
    closeModal('rescueModal');
    pendingRescueId = null;
    refreshCurrentPage();
    updateStatStrip();
  } else {
    showToast('⚠️ This donation is no longer available.', 'error');
    closeModal('rescueModal');
  }
}

/* ─────────────────────────────────────────────
   COLLECT MODAL
───────────────────────────────────────────── */
function openCollectModal(id) {
  pendingCollectId = id;
  openModal('collectModal');
}

function confirmCollect() {
  if (!pendingCollectId) return;
  const d = donations.find(x => x.id === pendingCollectId);
  if (d && d.status === 'Claimed') {
    d.status = 'Collected';
    saveDonations();
    showToast('✅ Marked as Collected! Great job saving food.', 'success');
    closeModal('collectModal');
    pendingCollectId = null;
    refreshCurrentPage();
    updateStatStrip();
  }
}

/* ─────────────────────────────────────────────
   DELETE MODAL
───────────────────────────────────────────── */
function openDeleteModal(id) {
  pendingDeleteId = id;
  openModal('deleteModal');
}

function confirmDelete() {
  if (!pendingDeleteId) return;
  donations = donations.filter(d => d.id !== pendingDeleteId);
  saveDonations();
  showToast('🗑️ Donation deleted.', 'info');
  closeModal('deleteModal');
  pendingDeleteId = null;
  renderMyDonations();
  updateStatStrip();
}

/* ─────────────────────────────────────────────
   CLEAR ALL MODAL
───────────────────────────────────────────── */
function confirmClearAll() {
  donations = JSON.parse(JSON.stringify(SAMPLE_DONATIONS));
  saveDonations();
  showToast('♻️ App reset to demo data.', 'info');
  closeModal('clearAllModal');
  renderMyDonations();
  updateStatStrip();
}

/* ─────────────────────────────────────────────
   MODAL HELPERS
───────────────────────────────────────────── */
function openModal(id) {
  document.getElementById(id).classList.remove('hidden');
}
function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

/* Close modal when clicking backdrop */
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => {
    if (e.target === overlay) overlay.classList.add('hidden');
  });
});

/* ─────────────────────────────────────────────
   TOAST NOTIFICATIONS
───────────────────────────────────────────── */
function showToast(msg, type = 'info') {
  const container = document.getElementById('toastContainer');
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || 'ℹ️'}</span>
    <span class="toast-msg">${escHtml(msg)}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('removing');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
  }, 3500);
}

/* ─────────────────────────────────────────────
   FILTERS: FIND PAGE
───────────────────────────────────────────── */
function setupFindFilters() {
  /* Category filter buttons */
  document.getElementById('categoryFilters').addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    findFilter.cat = btn.dataset.cat;
    renderFind();
  });

  /* Search bar */
  const searchInput = document.getElementById('searchInput');
  let searchTimer;
  searchInput.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      findFilter.search = searchInput.value;
      renderFind();
    }, 280);
  });
}

/* ─────────────────────────────────────────────
   FILTERS: MY DONATIONS TABS
───────────────────────────────────────────── */
function setupMyDonTabs() {
  document.getElementById('statusTabs').addEventListener('click', e => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    myDonFilter = btn.dataset.status;
    renderMyDonations();
  });
}

/* ─────────────────────────────────────────────
   REFRESH CURRENT PAGE
───────────────────────────────────────────── */
function refreshCurrentPage() {
  if (currentPage === 'home')        renderHome();
  if (currentPage === 'find')        renderFind();
  if (currentPage === 'mydonations') renderMyDonations();
  if (currentPage === 'impact')      renderImpact();
}

/* ─────────────────────────────────────────────
   UTILITY
───────────────────────────────────────────── */
function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function truncate(str, len) {
  if (!str) return '';
  return str.length > len ? str.slice(0, len) + '…' : str;
}

function formatDateDisplay(isoDate) {
  if (!isoDate) return '—';
  const [y, m, d] = isoDate.split('-');
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${parseInt(d, 10)} ${months[parseInt(m,10)-1]} ${y}`;
}

function formatTime(t) {
  if (!t) return '';
  const [h, m] = t.split(':');
  const hour   = parseInt(h, 10);
  const ampm   = hour >= 12 ? 'PM' : 'AM';
  const h12    = hour % 12 || 12;
  return `${h12}:${m} ${ampm}`;
}

/* ─────────────────────────────────────────────
   EVENT WIRING
───────────────────────────────────────────── */
function wireEvents() {
  /* Navbar links */
  document.querySelectorAll('.nav-link').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      showPage(a.dataset.page);
    });
  });

  /* Hamburger */
  document.getElementById('hamburger').addEventListener('click', () => {
    const burger = document.getElementById('hamburger');
    const links  = document.getElementById('navLinks');
    burger.classList.toggle('open');
    links.classList.toggle('open');
  });

  /* Theme toggle */
  document.getElementById('themeToggle').addEventListener('click', toggleTheme);

  /* Modal confirm buttons */
  document.getElementById('confirmRescueBtn') .addEventListener('click', confirmRescue);
  document.getElementById('confirmDeleteBtn') .addEventListener('click', confirmDelete);
  document.getElementById('confirmClearBtn')  .addEventListener('click', confirmClearAll);
  document.getElementById('confirmCollectBtn').addEventListener('click', confirmCollect);

  /* Clear all button */
  document.getElementById('clearAllBtn').addEventListener('click', () => openModal('clearAllModal'));

  /* Keyboard: Escape closes any open modal */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay').forEach(m => m.classList.add('hidden'));
    }
  });

  /* Live input validation clearing */
  ['foodName','foodCategory','quantity','freshness','location','pickupDate','pickupTime']
    .forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', () => {
        el.classList.remove('error');
        const err = document.getElementById('err-' + id);
        if (err) err.textContent = '';
      });
      el.addEventListener('change', () => {
        el.classList.remove('error');
        const err = document.getElementById('err-' + id);
        if (err) err.textContent = '';
      });
    });
}

/* ─────────────────────────────────────────────
   INIT
───────────────────────────────────────────── */
function init() {
  loadTheme();
  loadDonations();
  wireEvents();
  setupDonateForm();
  setupFindFilters();
  setupMyDonTabs();
  showPage('home');
}

document.addEventListener('DOMContentLoaded', init);
