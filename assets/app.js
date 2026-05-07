// ===== AmplifiedX Portal — app routing + page renderers =====

// Session check — redirect to login if no session
if (!localStorage.getItem('ampx_session')) {
  window.location.href = 'login.html';
}

const PAGES = ['home','calendar','approvals','trends','analytics','opportunities','watchlist','store','messages','files','billing','referrals','settings','help'];
const PAGE_TITLES = {
  home: 'Home',
  calendar: 'Content Calendar',
  approvals: 'Approvals',
  trends: 'Trend Radar',
  analytics: 'Analytics',
  opportunities: 'Opportunities',
  watchlist: 'Investor Watchlist',
  store: 'Store',
  messages: 'Messages',
  files: 'Files',
  billing: 'Billing',
  referrals: 'Referrals',
  settings: 'Settings',
  help: 'Help & Support',
};

let activeCategory = 'All';
let wlFilter = 'all';

let trendChart = null;

// ---------- Routing ----------
function navigate() {
  const hash = location.hash.replace('#','') || 'home';
  const page = PAGES.includes(hash) ? hash : 'home';

  document.querySelectorAll('.page').forEach(s => {
    s.classList.toggle('hidden', s.dataset.page !== page);
  });
  document.querySelectorAll('.nav-link').forEach(a => {
    a.classList.toggle('active', a.dataset.nav === page);
  });
  document.getElementById('crumb-page').textContent = PAGE_TITLES[page];

  // Lazy render heavy pages
  if (page === 'calendar')      renderKanban();
  if (page === 'approvals')     renderApprovals();
  if (page === 'analytics')     renderAnalytics();
  if (page === 'opportunities') renderOpportunities();
  if (page === 'files')         renderFiles();
  if (page === 'billing')       renderInvoices();
  if (page === 'store')         renderStore();
  if (page === 'help')          renderHelp();
  if (page === 'trends')        renderTrends();
  if (page === 'watchlist')     renderWatchlist();
  if (page === 'referrals')     renderReferrals();

  window.scrollTo(0, 0);
  // Auto-close sidebar after nav on mobile
  if (window.innerWidth < 1024) closeSidebar();
  lucide.createIcons();
}

window.addEventListener('hashchange', navigate);

// ---------- Mobile sidebar ----------
function toggleSidebar() {
  const sb = document.getElementById('sidebar');
  const bd = document.getElementById('sidebar-backdrop');
  if (!sb) return;
  const isClosed = sb.classList.contains('-translate-x-full');
  if (isClosed) {
    sb.classList.remove('-translate-x-full');
    bd?.classList.remove('hidden');
  } else {
    closeSidebar();
  }
}
function closeSidebar() {
  document.getElementById('sidebar')?.classList.add('-translate-x-full');
  document.getElementById('sidebar-backdrop')?.classList.add('hidden');
}

// ---------- Toast ----------
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.add('hidden'), 2400);
}

// ---------- Badges ----------
function refreshBadges() {
  const reviewing = STATE.posts.filter(p => p.status === 'review').length;
  const newOpps = STATE.opportunities.filter(o => o.status === 'new').length;
  document.getElementById('badge-approvals').textContent = reviewing;
  document.getElementById('badge-approvals').style.display = reviewing ? '' : 'none';
  document.getElementById('badge-opps').textContent = newOpps;
  document.getElementById('badge-opps').style.display = newOpps ? '' : 'none';
}

// ---------- KANBAN ----------
function renderKanban() {
  const cols = ['idea','draft','review','approved','scheduled','live'];
  const root = document.getElementById('kanban');
  root.innerHTML = '';

  cols.forEach(col => {
    const posts = STATE.posts.filter(p => p.status === col);
    const colEl = document.createElement('div');
    colEl.className = 'kanban-col';
    colEl.innerHTML = `
      <div class="kanban-col-header">
        <span>${STATUS_LABELS[col]}</span>
        <span class="text-zinc-400">${posts.length}</span>
      </div>
      ${posts.map(p => `
        <div class="post-card" onclick="openPost('${p.id}')">
          <span class="pill pill-${p.status}">${STATUS_LABELS[p.status]}</span>
          <div class="preview mt-2">${escapeHtml(p.hook)}</div>
          <div class="text-[10px] text-zinc-400 mt-2 flex items-center justify-between">
            <span>${p.pillar}</span>
            ${p.slot ? `<span>${p.slot.split(' ')[0].slice(5)}</span>` : ''}
          </div>
        </div>
      `).join('') || '<div class="text-xs text-zinc-400 px-2 py-3">Empty</div>'}
    `;
    root.appendChild(colEl);
  });
  lucide.createIcons();
}

// ---------- POST DETAIL MODAL ----------
function openPost(id) {
  const p = STATE.posts.find(x => x.id === id);
  if (!p) return;
  const m = document.getElementById('post-modal');
  document.getElementById('post-modal-body').innerHTML = `
    <div class="flex items-start justify-between mb-3">
      <span class="pill pill-${p.status}">${STATUS_LABELS[p.status]}</span>
      <button onclick="closePost()" class="text-zinc-400 hover:text-zinc-700"><i data-lucide="x" class="w-5 h-5"></i></button>
    </div>
    <div class="text-xs text-zinc-500 mb-2">${p.pillar}${p.slot ? ' · ' + p.slot : ''}${p.writer ? ' · by ' + p.writer : ''}</div>
    <h2 class="text-xl font-bold mb-3">${escapeHtml(p.hook)}</h2>
    ${p.body ? `<div class="text-sm text-zinc-700 whitespace-pre-line leading-relaxed">${escapeHtml(p.body)}</div>` : '<div class="text-sm text-zinc-400 italic">No body yet — writer is on it.</div>'}
    ${p.metrics ? `
      <div class="grid grid-cols-4 gap-2 mt-5 pt-4 border-t border-zinc-100">
        <div><div class="text-[10px] text-zinc-500 uppercase">Impressions</div><div class="text-lg font-bold mt-0.5">${p.metrics.impressions.toLocaleString()}</div></div>
        <div><div class="text-[10px] text-zinc-500 uppercase">Reactions</div><div class="text-lg font-bold mt-0.5">${p.metrics.reactions}</div></div>
        <div><div class="text-[10px] text-zinc-500 uppercase">Comments</div><div class="text-lg font-bold mt-0.5">${p.metrics.comments}</div></div>
        <div><div class="text-[10px] text-zinc-500 uppercase">Shares</div><div class="text-lg font-bold mt-0.5">${p.metrics.shares}</div></div>
      </div>` : ''}
    ${p.status === 'review' ? `
      <div class="flex gap-2 mt-5 pt-4 border-t border-zinc-100">
        <button onclick="approvePost('${p.id}')" class="flex-1 px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-medium">Approve</button>
        <button onclick="closePost()" class="px-3 py-2 border border-zinc-200 rounded-lg text-sm">Request edit</button>
      </div>` : ''}
  `;
  m.classList.remove('hidden');
  lucide.createIcons();
}

function closePost() {
  document.getElementById('post-modal').classList.add('hidden');
}

function approvePost(id) {
  const p = STATE.posts.find(x => x.id === id);
  if (!p) return;
  p.status = 'approved';
  closePost();
  renderApprovals(); renderKanban(); refreshBadges();
  toast('Post approved · scheduled for ' + (p.slot || 'next slot'));
}

// ---------- APPROVALS ----------
function renderApprovals() {
  const list = STATE.posts.filter(p => p.status === 'review');
  const root = document.getElementById('approvals-list');
  if (!root) return;
  if (list.length === 0) {
    root.innerHTML = `
      <div class="bg-white border border-zinc-200 rounded-2xl p-10 text-center">
        <div class="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-3">
          <i data-lucide="check-check" class="w-6 h-6 text-emerald-600"></i>
        </div>
        <h3 class="font-semibold">All caught up</h3>
        <p class="text-sm text-zinc-500 mt-1">No posts waiting on you. Nice work.</p>
      </div>`;
    lucide.createIcons();
    return;
  }
  root.innerHTML = list.map(p => `
    <div class="bg-white border border-zinc-200 rounded-2xl p-5">
      <div class="flex items-start justify-between mb-2">
        <div class="flex items-center gap-2">
          <span class="pill pill-review">In Review</span>
          <span class="text-xs text-zinc-500">${p.pillar} · by ${p.writer} · submitted ${p.submittedAt}</span>
        </div>
        <span class="text-xs text-zinc-500">Slot: ${p.slot || '—'}</span>
      </div>
      <h3 class="text-lg font-semibold mb-2">${escapeHtml(p.hook)}</h3>
      <div class="text-sm text-zinc-700 whitespace-pre-line leading-relaxed bg-zinc-50 rounded-lg p-4 mb-4">${escapeHtml(p.body || '...')}</div>
      <div class="flex gap-2">
        <button onclick="approvePost('${p.id}')" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-medium flex items-center gap-1.5"><i data-lucide="check" class="w-4 h-4"></i>Approve</button>
        <button onclick="toast('Edit request sent to ${p.writer}')" class="px-4 py-2 border border-zinc-200 hover:bg-zinc-50 rounded-lg text-sm font-medium flex items-center gap-1.5"><i data-lucide="edit-3" class="w-4 h-4"></i>Request edit</button>
        <button onclick="openPost('${p.id}')" class="ml-auto text-sm text-zinc-500 hover:text-zinc-900">View detail →</button>
      </div>
    </div>
  `).join('');
  lucide.createIcons();
}

function approveAll() {
  const n = STATE.posts.filter(p => p.status === 'review').length;
  STATE.posts.forEach(p => { if (p.status === 'review') p.status = 'approved'; });
  renderApprovals(); renderKanban(); refreshBadges();
  toast(`Approved ${n} posts`);
}

// ---------- ANALYTICS ----------
function renderAnalytics() {
  // Chart
  const ctx = document.getElementById('trend-chart');
  if (ctx) {
    if (trendChart) trendChart.destroy();
    trendChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: STATE.trend.labels,
        datasets: [{
          label: 'Impressions',
          data: STATE.trend.data,
          borderColor: '#7c3aed',
          backgroundColor: 'rgba(124,58,237,0.08)',
          fill: true,
          tension: 0.35,
          borderWidth: 2.5,
          pointRadius: 0,
          pointHoverRadius: 5,
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          y: { grid: { color: '#f4f4f5' }, ticks: { font: { size: 11 }, color: '#71717a' } },
          x: { grid: { display: false }, ticks: { font: { size: 11 }, color: '#71717a' } },
        }
      }
    });
  }

  const top = document.getElementById('top-posts');
  if (top) {
    top.innerHTML = STATE.topPosts.map((p, i) => `
      <div class="flex items-center gap-3">
        <div class="w-7 h-7 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-bold">${i+1}</div>
        <div class="flex-1 min-w-0">
          <div class="text-sm font-medium truncate">${escapeHtml(p.hook)}</div>
          <div class="text-xs text-zinc-500">${p.impressions.toLocaleString()} impressions · ${p.engagement}% eng.</div>
        </div>
      </div>
    `).join('');
  }

  const pp = document.getElementById('pillar-perf');
  if (pp) {
    pp.innerHTML = STATE.pillars.map(p => `
      <div>
        <div class="flex justify-between text-sm mb-1.5">
          <span class="font-medium">${p.name}</span>
          <span class="text-zinc-500">${p.avgImpressions.toLocaleString()} avg</span>
        </div>
        <div class="pillar-bar"><div style="width: ${p.percent}%"></div></div>
      </div>
    `).join('');
  }
}

// ---------- OPPORTUNITIES ----------
function renderOpportunities() {
  const root = document.getElementById('opps-list');
  if (!root) return;
  const typeColor = {
    Investor: 'bg-emerald-100 text-emerald-700',
    Podcast: 'bg-blue-100 text-blue-700',
    Speaking: 'bg-violet-100 text-violet-700',
    Lead: 'bg-amber-100 text-amber-700',
    Job: 'bg-rose-100 text-rose-700',
  };
  const statusColor = {
    new: 'bg-brand-50 text-brand-700 border border-brand-200',
    'in-progress': 'bg-amber-50 text-amber-700 border border-amber-200',
    won: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    declined: 'bg-zinc-100 text-zinc-500',
  };
  root.innerHTML = STATE.opportunities.map(o => `
    <div class="p-5 hover:bg-zinc-50 transition flex items-start gap-4">
      <span class="pill ${typeColor[o.type]}">${o.type}</span>
      <div class="flex-1 min-w-0">
        <div class="font-medium text-sm">${escapeHtml(o.source)}</div>
        <div class="text-sm text-zinc-600 mt-0.5">${escapeHtml(o.summary)}</div>
        <div class="text-xs text-zinc-400 mt-1">${o.date}${o.value ? ' · est. $' + o.value.toLocaleString() : ''}</div>
      </div>
      <span class="pill ${statusColor[o.status]}">${o.status}</span>
    </div>
  `).join('');
}

// ---------- FILES ----------
function renderFiles() {
  const root = document.getElementById('files-grid');
  if (!root) return;
  const icons = { image: 'image', doc: 'file-text', design: 'palette', video: 'video' };
  root.innerHTML = STATE.files.map(f => `
    <div class="file-card">
      <div class="file-thumb bg-gradient-to-br ${f.color}"><i data-lucide="${icons[f.type]}" class="w-10 h-10 text-white opacity-80"></i></div>
      <div class="p-3">
        <div class="text-sm font-medium truncate">${f.name}</div>
        <div class="text-xs text-zinc-500 capitalize">${f.type}</div>
      </div>
    </div>
  `).join('');
  lucide.createIcons();
}

// ---------- BILLING ----------
function renderInvoices() {
  const root = document.getElementById('invoices');
  if (!root) return;
  root.innerHTML = STATE.invoices.map(inv => `
    <div class="flex items-center justify-between py-3">
      <div>
        <div class="text-sm font-medium">${inv.id}</div>
        <div class="text-xs text-zinc-500">${inv.date}</div>
      </div>
      <div class="text-right flex items-center gap-3">
        <span class="text-sm font-semibold">${inv.amount}</span>
        <span class="pill bg-emerald-100 text-emerald-700">Paid</span>
        <button class="text-xs text-brand-600 hover:text-brand-700 font-medium">Download</button>
      </div>
    </div>
  `).join('');
}

// ---------- IDEA MODAL ----------
function openIdeaModal()   { document.getElementById('idea-modal').classList.remove('hidden'); }
function closeIdeaModal()  { document.getElementById('idea-modal').classList.add('hidden'); }
function submitIdea() {
  const topic = document.getElementById('idea-topic').value.trim();
  const pillar = document.getElementById('idea-pillar').value;
  if (!topic) { toast('Add a topic'); return; }
  STATE.posts.push({
    id: 'p' + Date.now(),
    status: 'idea',
    pillar, hook: topic, body: '',
    slot: null, writer: 'Sara M.',
  });
  document.getElementById('idea-topic').value = '';
  closeIdeaModal();
  renderKanban();
  toast('Idea saved · routed to writer');
}

// ---------- OPP MODAL ----------
function openOppModal()  { document.getElementById('opp-modal').classList.remove('hidden'); }
function closeOppModal() { document.getElementById('opp-modal').classList.add('hidden'); }
function submitOpp() {
  const type = document.getElementById('opp-type').value;
  const source = document.getElementById('opp-source').value.trim();
  const value = parseInt(document.getElementById('opp-value').value) || 0;
  if (!source) { toast('Add a source'); return; }
  STATE.opportunities.unshift({
    id: 'o' + Date.now(),
    type, source,
    summary: 'Logged via portal',
    value, status: 'new', date: 'just now',
  });
  document.getElementById('opp-source').value = '';
  document.getElementById('opp-value').value = '';
  closeOppModal();
  renderOpportunities();
  refreshBadges();
  toast('Opportunity logged');
}

function escapeHtml(s) {
  if (s == null) return '';
  return String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
}

// ---------- STORE ----------
function renderStore() {
  // Categories
  const cats = document.getElementById('store-cats');
  if (cats) {
    cats.innerHTML = STATE.storeCategories.map(c => `
      <button onclick="setCategory('${c}')" class="cat-chip ${activeCategory === c ? 'active' : ''}">${c}</button>
    `).join('');
  }

  // Products
  const grid = document.getElementById('store-grid');
  if (!grid) return;
  const products = activeCategory === 'All'
    ? STATE.products
    : STATE.products.filter(p => p.category === activeCategory);

  grid.innerHTML = products.map(p => `
    <div class="store-card group">
      <div class="store-card-thumb bg-gradient-to-br ${p.color}">
        <i data-lucide="${p.icon}" class="w-9 h-9 text-white opacity-90"></i>
        ${p.badge ? `<span class="store-badge">${p.badge}</span>` : ''}
      </div>
      <div class="p-4">
        <div class="flex items-start justify-between gap-2 mb-1">
          <span class="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">${p.category}</span>
          <span class="text-[10px] text-zinc-400">${p.delivery}</span>
        </div>
        <h3 class="font-semibold text-[15px] leading-tight">${escapeHtml(p.name)}</h3>
        <p class="text-xs text-zinc-500 mt-1.5 leading-snug">${escapeHtml(p.short)}</p>
        <div class="flex items-baseline justify-between mt-4 pt-3 border-t border-zinc-100">
          <span class="text-xl font-bold">$${p.price}</span>
          <button onclick="addToCart('${p.id}')" class="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-medium rounded-lg flex items-center gap-1.5">
            <i data-lucide="plus" class="w-3.5 h-3.5"></i>Add
          </button>
        </div>
      </div>
    </div>
  `).join('');
  lucide.createIcons();
}

function setCategory(cat) {
  activeCategory = cat;
  renderStore();
}

// ---------- CART ----------
function saveCart() {
  localStorage.setItem('ampx_cart', JSON.stringify(STATE.cart));
  refreshCartUI();
}

function refreshCartUI() {
  const count = STATE.cart.reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById('cart-badge');
  const pill = document.getElementById('cart-count-pill');
  if (badge) {
    badge.textContent = count;
    badge.classList.toggle('hidden', count === 0);
  }
  if (pill) {
    pill.textContent = count;
    pill.classList.toggle('hidden', count === 0);
  }
}

function addToCart(productId) {
  const product = STATE.products.find(p => p.id === productId);
  if (!product) return;
  const existing = STATE.cart.find(i => i.id === productId);
  if (existing) existing.qty += 1;
  else STATE.cart.push({ id: productId, qty: 1 });
  saveCart();
  toast(`Added "${product.name}" to cart`);
}

function removeFromCart(productId) {
  STATE.cart = STATE.cart.filter(i => i.id !== productId);
  saveCart();
  renderCart();
}

function updateQty(productId, delta) {
  const item = STATE.cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  renderCart();
}

function openCart() {
  document.getElementById('cart-drawer').classList.remove('hidden');
  renderCart();
}

function closeCart() {
  document.getElementById('cart-drawer').classList.add('hidden');
}

function renderCart() {
  const items = document.getElementById('cart-items');
  const summary = document.getElementById('cart-summary');
  const totalEl = document.getElementById('cart-total');
  if (!items) return;

  if (STATE.cart.length === 0) {
    items.innerHTML = `
      <div class="text-center py-12">
        <div class="w-14 h-14 rounded-full bg-zinc-100 flex items-center justify-center mx-auto mb-3">
          <i data-lucide="shopping-cart" class="w-6 h-6 text-zinc-400"></i>
        </div>
        <h4 class="font-medium">Your cart is empty</h4>
        <p class="text-sm text-zinc-500 mt-1">Browse the store to add services.</p>
        <button onclick="closeCart(); location.hash='#store'" class="mt-4 text-sm text-brand-600 hover:text-brand-700 font-medium">Browse store →</button>
      </div>`;
    summary.textContent = '0 items';
    totalEl.textContent = '$0';
    lucide.createIcons();
    return;
  }

  let total = 0;
  let count = 0;
  items.innerHTML = STATE.cart.map(ci => {
    const p = STATE.products.find(pr => pr.id === ci.id);
    if (!p) return '';
    total += p.price * ci.qty;
    count += ci.qty;
    return `
      <div class="flex gap-3 p-3 border border-zinc-100 rounded-xl">
        <div class="w-14 h-14 rounded-lg bg-gradient-to-br ${p.color} flex items-center justify-center shrink-0">
          <i data-lucide="${p.icon}" class="w-5 h-5 text-white"></i>
        </div>
        <div class="flex-1 min-w-0">
          <div class="text-sm font-medium leading-tight">${escapeHtml(p.name)}</div>
          <div class="text-[11px] text-zinc-500 mt-0.5">${p.delivery}</div>
          <div class="flex items-center justify-between mt-2">
            <div class="inline-flex items-center border border-zinc-200 rounded-lg">
              <button onclick="updateQty('${p.id}', -1)" class="px-2 py-0.5 text-zinc-500 hover:text-zinc-900">−</button>
              <span class="px-2 text-xs">${ci.qty}</span>
              <button onclick="updateQty('${p.id}', 1)" class="px-2 py-0.5 text-zinc-500 hover:text-zinc-900">+</button>
            </div>
            <div class="text-sm font-semibold">$${(p.price * ci.qty).toLocaleString()}</div>
          </div>
        </div>
        <button onclick="removeFromCart('${p.id}')" class="text-zinc-300 hover:text-rose-500 self-start">
          <i data-lucide="trash-2" class="w-4 h-4"></i>
        </button>
      </div>
    `;
  }).join('');

  summary.textContent = `${count} item${count === 1 ? '' : 's'}`;
  totalEl.textContent = '$' + total.toLocaleString();
  lucide.createIcons();
}

function checkout() {
  const total = STATE.cart.reduce((sum, ci) => {
    const p = STATE.products.find(pr => pr.id === ci.id);
    return sum + (p ? p.price * ci.qty : 0);
  }, 0);
  if (total === 0) return;
  STATE.cart = [];
  saveCart();
  closeCart();
  toast(`Payment of $${total.toLocaleString()} processed · receipt in your email`);
}

// ---------- TREND RADAR ----------
function renderTrends() {
  const root = document.getElementById('trends-list');
  if (!root) return;

  const heatMeta = {
    urgent: { icon: 'flame', label: 'POST IN 4 HRS', bg: 'bg-rose-50',   text: 'text-rose-700',   border: 'border-rose-200' },
    hot:    { icon: 'flame', label: 'HOT',           bg: 'bg-amber-50',  text: 'text-amber-700',  border: 'border-amber-200' },
    warm:   { icon: 'thermometer', label: 'WARM',    bg: 'bg-blue-50',   text: 'text-blue-700',   border: 'border-blue-200' },
  };

  root.innerHTML = STATE.trends.map(t => {
    const h = heatMeta[t.heat];
    return `
      <div class="bg-white border ${h.border} rounded-2xl p-5 hover:shadow-md transition">
        <div class="flex items-start gap-4 flex-wrap">
          <span class="pill ${h.bg} ${h.text}"><i data-lucide="${h.icon}" class="w-3 h-3"></i>${h.label}</span>
          <span class="text-xs text-zinc-500 flex items-center gap-1"><i data-lucide="globe" class="w-3 h-3"></i>${t.source}</span>
          <span class="text-xs text-zinc-500">Fit ${t.fitScore}/100 · ${t.pillar}</span>
          <span class="ml-auto text-xs font-semibold text-zinc-600">⏱ Post within ${t.postWithin}</span>
        </div>

        <h3 class="font-semibold text-base mt-3 mb-1">${escapeHtml(t.topic)}</h3>
        <p class="text-xs text-zinc-500 mb-3">${escapeHtml(t.detail)}</p>

        <div class="bg-zinc-50 border border-zinc-100 rounded-lg p-3 mb-3">
          <div class="text-[10px] uppercase tracking-wider font-semibold text-zinc-500 mb-1">AI-suggested hook</div>
          <div class="text-sm text-zinc-800">"${escapeHtml(t.suggestedHook)}"</div>
        </div>

        <div class="flex gap-2">
          <button onclick="trendToWriter('${t.id}')" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-sm font-medium flex items-center gap-1.5"><i data-lucide="send" class="w-4 h-4"></i>Send to writer</button>
          <button onclick="toast('Saved to drafts')" class="px-4 py-2 border border-zinc-200 hover:bg-zinc-50 rounded-lg text-sm font-medium flex items-center gap-1.5"><i data-lucide="bookmark" class="w-4 h-4"></i>Save for later</button>
          <button onclick="toast('Trend dismissed')" class="ml-auto text-sm text-zinc-400 hover:text-zinc-700">Skip</button>
        </div>
      </div>
    `;
  }).join('');
  lucide.createIcons();
}

function trendToWriter(id) {
  const t = STATE.trends.find(x => x.id === id);
  if (!t) return;
  STATE.posts.unshift({
    id: 'p' + Date.now(),
    status: 'draft',
    pillar: t.pillar,
    hook: t.suggestedHook,
    body: '',
    slot: null,
    writer: 'Sara M.',
  });
  STATE.trends = STATE.trends.filter(x => x.id !== id);
  renderTrends();
  toast(`Sent to writer · ${t.suggestedHook.slice(0, 40)}...`);
}

// ---------- INVESTOR WATCHLIST ----------
function setWlFilter(f) {
  wlFilter = f;
  document.querySelectorAll('.wl-filter').forEach(b => b.classList.toggle('active', b.dataset.filter === f));
  renderWatchlist();
}

function renderWatchlist() {
  const root = document.getElementById('watchlist-grid');
  if (!root) return;

  const list = wlFilter === 'all' ? STATE.watchlist : STATE.watchlist.filter(w => w.heat === wlFilter);
  const heatMeta = {
    hot:  { emoji: '🔥', bg: 'bg-rose-50',   text: 'text-rose-700',   bar: 'bg-rose-500',   label: 'Hot' },
    warm: { emoji: '🌡️', bg: 'bg-amber-50',  text: 'text-amber-700',  bar: 'bg-amber-500',  label: 'Warming' },
    cold: { emoji: '❄️', bg: 'bg-zinc-100',  text: 'text-zinc-600',   bar: 'bg-zinc-400',   label: 'Cold' },
  };

  root.innerHTML = list.map(w => {
    const h = heatMeta[w.heat];
    return `
      <div class="bg-white border border-zinc-200 rounded-2xl p-5 hover:border-brand-200 hover:shadow-md transition">
        <div class="flex items-start gap-3 mb-3">
          <div class="w-12 h-12 rounded-full bg-gradient-to-br ${w.avatar} flex items-center justify-center text-white text-sm font-bold shrink-0">${w.initials}</div>
          <div class="flex-1 min-w-0">
            <div class="font-semibold text-[15px] truncate">${w.name}</div>
            <div class="text-xs text-zinc-500 truncate">${w.role}</div>
            <div class="text-[11px] text-zinc-400 truncate">${w.firm}</div>
          </div>
          <span class="pill ${h.bg} ${h.text}">${h.emoji} ${h.label}</span>
        </div>

        <!-- Heat score bar -->
        <div class="mb-3">
          <div class="flex justify-between text-[11px] mb-1">
            <span class="text-zinc-500">Engagement score</span>
            <span class="font-bold">${w.score}/100</span>
          </div>
          <div class="h-1.5 bg-zinc-100 rounded-full overflow-hidden">
            <div class="h-full ${h.bar} transition-all" style="width:${w.score}%"></div>
          </div>
        </div>

        <!-- Last signal -->
        <div class="bg-zinc-50 rounded-lg p-2.5 mb-3">
          <div class="text-[10px] uppercase tracking-wider font-semibold text-zinc-500">Last signal · ${w.when}</div>
          <div class="text-xs text-zinc-700 mt-0.5">${escapeHtml(w.lastSignal)}</div>
        </div>

        <!-- Suggestion -->
        <div class="border-l-2 border-brand-300 pl-3 mb-3">
          <div class="text-[10px] uppercase tracking-wider font-semibold text-brand-700">Next move</div>
          <div class="text-xs text-zinc-700 mt-0.5">${escapeHtml(w.suggestion)}</div>
        </div>

        <div class="flex gap-2">
          <button onclick="toast('Outreach drafted for ' + ${JSON.stringify(w.name)})" class="flex-1 px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg text-xs font-medium">Draft outreach</button>
          <button onclick="toast('Profile opened in new tab')" class="px-3 py-1.5 border border-zinc-200 hover:bg-zinc-50 rounded-lg text-xs"><i data-lucide="external-link" class="w-3.5 h-3.5"></i></button>
        </div>
      </div>
    `;
  }).join('') || '<div class="col-span-2 text-center py-12 text-zinc-400">No targets match this filter.</div>';
  lucide.createIcons();
}

// ---------- REFERRALS ----------
function renderReferrals() {
  const root = document.getElementById('referral-list');
  if (!root) return;

  const statusMeta = {
    paid:  { bg: 'bg-emerald-50',  text: 'text-emerald-700', label: 'Paid · Active' },
    trial: { bg: 'bg-blue-50',     text: 'text-blue-700',    label: 'In trial' },
    lead:  { bg: 'bg-zinc-100',    text: 'text-zinc-700',    label: 'Lead' },
  };
  root.innerHTML = STATE.referrals.history.map(r => {
    const s = statusMeta[r.status];
    return `
      <div class="flex items-center gap-3 p-3 border border-zinc-100 rounded-lg">
        <div class="w-9 h-9 rounded-full bg-gradient-to-br from-brand-400 to-brand-700 flex items-center justify-center text-white text-xs font-bold">
          ${r.name.split(' ').map(p => p[0]).slice(0,2).join('')}
        </div>
        <div class="flex-1 min-w-0">
          <div class="text-sm font-medium truncate">${r.name}</div>
          <div class="text-xs text-zinc-500 truncate">${r.role}</div>
        </div>
        <span class="pill ${s.bg} ${s.text}">${s.label}</span>
        <div class="text-right">
          <div class="text-sm font-semibold">${r.earned ? '$' + r.earned : '—'}</div>
          <div class="text-[10px] text-zinc-400">${r.date}</div>
        </div>
      </div>
    `;
  }).join('');
}

function copyRefLink() {
  navigator.clipboard?.writeText(STATE.referrals.link);
  toast('Referral link copied');
}

// ---------- HELP & TICKETS ----------
function renderHelp() {
  // FAQ
  const faqRoot = document.getElementById('faq');
  if (faqRoot) {
    faqRoot.innerHTML = STATE.faq.map((f, i) => `
      <details class="group py-3">
        <summary class="flex items-center justify-between cursor-pointer list-none">
          <span class="font-medium text-sm">${escapeHtml(f.q)}</span>
          <i data-lucide="chevron-down" class="w-4 h-4 text-zinc-400 group-open:rotate-180 transition"></i>
        </summary>
        <p class="text-sm text-zinc-600 mt-2 leading-relaxed">${escapeHtml(f.a)}</p>
      </details>
    `).join('');
  }

  // My tickets — filter to current client (Vishal: c001)
  const mine = STATE.tickets.filter(t => t.clientId === 'c001');
  const root = document.getElementById('my-tickets');
  if (!root) return;

  if (mine.length === 0) {
    root.innerHTML = '<div class="text-sm text-zinc-400 py-3">No tickets yet.</div>';
    lucide.createIcons();
    return;
  }
  const prioColor = {
    high:   'bg-rose-50 text-rose-700',
    normal: 'bg-blue-50 text-blue-700',
    low:    'bg-zinc-100 text-zinc-700',
  };
  const statusColor = {
    open:     'bg-amber-100 text-amber-700',
    resolved: 'bg-emerald-100 text-emerald-700',
  };
  root.innerHTML = mine.map(t => `
    <div class="flex items-center gap-3 p-3 border border-zinc-100 rounded-lg">
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="text-xs font-mono text-zinc-500">${t.id}</span>
          <span class="pill ${prioColor[t.priority] || prioColor.normal}">${t.priority}</span>
          <span class="pill bg-zinc-100 text-zinc-700">${t.category}</span>
          <span class="pill ${statusColor[t.status] || statusColor.open}">${t.status}</span>
        </div>
        <div class="text-sm font-medium mt-1">${escapeHtml(t.subject)}</div>
        <div class="text-[11px] text-zinc-400 mt-0.5">${t.createdAt}</div>
      </div>
    </div>
  `).join('');
  lucide.createIcons();
}

function openTicketModal()  { document.getElementById('ticket-modal').classList.remove('hidden'); }
function closeTicketModal() { document.getElementById('ticket-modal').classList.add('hidden'); }

function submitTicket() {
  const subject = document.getElementById('t-subject').value.trim();
  const category = document.getElementById('t-category').value;
  const priority = document.getElementById('t-priority').value;
  const description = document.getElementById('t-description').value.trim();
  if (!subject || !description) { toast('Add a subject and description'); return; }

  const id = 'T-' + (1044 + STATE.tickets.length);
  STATE.tickets.unshift({
    id, clientId: 'c001', client: 'Vishal Kumar',
    subject, category, priority,
    status: 'open',
    createdAt: 'just now',
    description,
  });
  localStorage.setItem('ampx_tickets', JSON.stringify(STATE.tickets));

  document.getElementById('t-subject').value = '';
  document.getElementById('t-description').value = '';
  closeTicketModal();
  renderHelp();
  toast(`Ticket ${id} submitted · admin notified`);
}

// ---------- LOGOUT ----------
function logout() {
  localStorage.removeItem('ampx_session');
  window.location.href = 'login.html';
}

// ---------- Init ----------
window.addEventListener('DOMContentLoaded', () => {
  refreshBadges();
  refreshCartUI();
  navigate();
  lucide.createIcons();
});
