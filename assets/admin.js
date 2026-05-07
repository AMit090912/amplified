// ===== AmplifiedX Admin =====

// Session check
const _session = JSON.parse(localStorage.getItem('ampx_session') || 'null');
if (!_session || _session.role === 'client') {
  window.location.href = 'login.html';
}

const ROLE = new URLSearchParams(location.search).get('role') || _session?.role || 'am';
const PAGES = ['dashboard','clients','workspace','pipeline','engagement','safety','tickets'];
const PAGE_TITLES = {
  dashboard: 'Dashboard',
  clients: 'Clients',
  workspace: 'AM Workspace',
  pipeline: 'Content Pipeline',
  engagement: 'Engagement Pod',
  safety: 'Brand Safety',
  tickets: 'Support Tickets',
};
let egFilter = 'all';

let revenueChart = null;

// ---- ROLE DISPLAY ----
function applyRole() {
  const isFounder = ROLE === 'founder';
  const nameEl = document.getElementById('adm-name');
  const roleEl = document.getElementById('adm-role');
  const avatarEl = document.getElementById('adm-avatar');
  const greetEl = document.getElementById('dash-greeting');
  if (isFounder) {
    nameEl.textContent = 'Khem (Founder)';
    roleEl.textContent = 'Founder · Admin';
    avatarEl.textContent = 'KH';
    avatarEl.className = 'w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-fuchsia-500 flex items-center justify-center text-white text-xs font-bold';
    if (greetEl) greetEl.textContent = 'Welcome back, Khem';
  } else {
    nameEl.textContent = 'Sara Mehta';
    roleEl.textContent = 'Account Manager';
    avatarEl.textContent = 'SM';
    if (greetEl) greetEl.textContent = 'Welcome back, Sara';
  }
}

// ---- ROUTING ----
function navigate() {
  const hash = location.hash.replace('#','') || 'dashboard';
  const page = PAGES.includes(hash) ? hash : 'dashboard';
  document.querySelectorAll('.adm-page').forEach(s => s.classList.toggle('hidden', s.dataset.page !== page));
  document.querySelectorAll('.adm-link').forEach(a => a.classList.toggle('active', a.dataset.nav === page));
  document.getElementById('crumb-page').textContent = PAGE_TITLES[page];

  if (page === 'dashboard')  renderDashboard();
  if (page === 'clients')    renderClients();
  if (page === 'workspace')  renderWorkspace();
  if (page === 'pipeline')   renderPipeline();
  if (page === 'engagement') renderEngagement();
  if (page === 'safety')     renderSafety();
  if (page === 'tickets')    renderTickets();
  refreshTicketBadge();
  window.scrollTo(0, 0);
  if (window.innerWidth < 1024) closeSidebar();
  lucide.createIcons();
}
window.addEventListener('hashchange', navigate);

// ---- Mobile sidebar ----
function toggleSidebar() {
  const sb = document.getElementById('sidebar');
  const bd = document.getElementById('sidebar-backdrop');
  if (!sb) return;
  if (sb.classList.contains('-translate-x-full')) {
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

// ---- TOAST ----
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.add('hidden'), 2400);
}

// ---- DASHBOARD ----
function renderDashboard() {
  // Revenue chart
  const ctx = document.getElementById('adm-revenue-chart');
  if (ctx) {
    if (revenueChart) revenueChart.destroy();
    revenueChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: STATE.adminMetrics.revenueTrend.labels,
        datasets: [{
          label: 'MRR',
          data: STATE.adminMetrics.revenueTrend.data,
          borderColor: '#7c3aed',
          backgroundColor: 'rgba(124,58,237,0.08)',
          fill: true, tension: 0.35, borderWidth: 2.5, pointRadius: 0, pointHoverRadius: 5,
        }]
      },
      options: {
        responsive: true, plugins: { legend: { display: false } },
        scales: {
          y: { grid: { color: '#f4f4f5' }, ticks: { font: { size: 11 }, color: '#71717a', callback: v => '$' + (v/1000) + 'k' } },
          x: { grid: { display: false }, ticks: { font: { size: 11 }, color: '#71717a' } },
        }
      }
    });
  }

  // Health distribution
  const dist = STATE.adminMetrics.healthDistribution;
  const total = dist.healthy + dist.expansion + dist.atRisk + dist.churning;
  const items = [
    { label: 'Healthy',   count: dist.healthy,   color: 'bg-emerald-500' },
    { label: 'Expansion', count: dist.expansion, color: 'bg-brand-500' },
    { label: 'At-risk',   count: dist.atRisk,    color: 'bg-amber-500' },
    { label: 'Churning',  count: dist.churning,  color: 'bg-rose-500' },
  ];
  document.getElementById('health-dist').innerHTML = items.map(i => `
    <div>
      <div class="flex justify-between text-sm mb-1.5">
        <span class="font-medium">${i.label}</span>
        <span class="text-zinc-500">${i.count} · ${Math.round(i.count/total*100)}%</span>
      </div>
      <div class="h-2 bg-zinc-100 rounded-full overflow-hidden">
        <div class="h-full ${i.color}" style="width:${i.count/total*100}%"></div>
      </div>
    </div>
  `).join('');

  // At-risk
  const atRisk = STATE.clients.filter(c => c.status === 'at-risk' || c.status === 'churning');
  document.getElementById('at-risk').innerHTML = atRisk.map(c => `
    <div onclick="openClient360('${c.id}')" class="flex items-center gap-3 p-3 rounded-lg hover:bg-zinc-50 cursor-pointer border border-zinc-100">
      <div class="w-9 h-9 rounded-full bg-gradient-to-br ${c.avatar} flex items-center justify-center text-white text-xs font-bold">${c.initials}</div>
      <div class="flex-1 min-w-0">
        <div class="text-sm font-semibold truncate">${c.name}</div>
        <div class="text-xs text-zinc-500 truncate">${c.tier} · ${c.am} · last login ${c.lastLogin}</div>
      </div>
      <span class="health-pill health-${c.status}">${c.health}</span>
    </div>
  `).join('') || '<div class="text-sm text-zinc-400 py-4">No clients at risk. Nice.</div>';

  // Activity
  document.getElementById('activity').innerHTML = STATE.adminMetrics.recentActivity.map(a => `
    <div class="flex items-start gap-3">
      <div class="w-7 h-7 rounded-full ${a.type === 'win' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'} flex items-center justify-center shrink-0">
        <i data-lucide="${a.type === 'win' ? 'trending-up' : 'alert-circle'}" class="w-3.5 h-3.5"></i>
      </div>
      <div class="flex-1 min-w-0">
        <div class="text-sm"><span class="font-medium">${a.who}</span> · <span class="text-zinc-600">${a.what}</span></div>
        <div class="text-[11px] text-zinc-400">${a.when}</div>
      </div>
    </div>
  `).join('');
  lucide.createIcons();
}

// ---- CLIENTS TABLE ----
function renderClients() {
  const tbody = document.getElementById('clients-tbody');
  if (!tbody) return;
  const tier = document.getElementById('filter-tier')?.value || '';
  const status = document.getElementById('filter-status')?.value || '';

  let list = STATE.clients;
  if (tier)   list = list.filter(c => c.tier === tier);
  if (status) list = list.filter(c => c.status === status);

  tbody.innerHTML = list.map(c => `
    <tr onclick="openClient360('${c.id}')" class="hover:bg-zinc-50 cursor-pointer">
      <td class="px-5 py-3">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-full bg-gradient-to-br ${c.avatar} flex items-center justify-center text-white text-[11px] font-bold">${c.initials}</div>
          <div>
            <div class="font-semibold">${c.name}</div>
            <div class="text-xs text-zinc-500">${c.title}</div>
          </div>
        </div>
      </td>
      <td class="px-3 py-3"><span class="tier-pill tier-${c.tier.toLowerCase()}">${c.tier}</span></td>
      <td class="px-3 py-3"><div class="flex items-center gap-2"><span class="health-pill health-${c.status}">${c.health}</span></div></td>
      <td class="px-3 py-3 text-zinc-600">${c.am}</td>
      <td class="px-3 py-3 text-zinc-600">${c.lastLogin}</td>
      <td class="px-3 py-3 font-medium">${c.postsMTD}</td>
      <td class="px-3 py-3 font-medium">${c.opps}</td>
      <td class="px-3 py-3 font-semibold">$${c.mrr.toLocaleString()}</td>
      <td class="px-3 py-3 text-zinc-600">${c.renewalDate}</td>
      <td class="px-5 py-3 text-right"><i data-lucide="chevron-right" class="w-4 h-4 text-zinc-400"></i></td>
    </tr>
  `).join('') || `<tr><td colspan="10" class="text-center py-12 text-zinc-400">No clients match these filters.</td></tr>`;
  lucide.createIcons();
}

// ---- AM WORKSPACE ----
function renderWorkspace() {
  // Filter to Sara's clients (or all if founder)
  const myClients = ROLE === 'founder' ? STATE.clients : STATE.clients.filter(c => c.am === 'Sara Mehta');
  document.getElementById('ws-clients').textContent = myClients.length;
  document.getElementById('ws-risk').textContent = myClients.filter(c => c.status === 'at-risk' || c.status === 'churning').length;

  // Needs attention — sorted by urgency (lowest health first)
  const sorted = [...myClients].sort((a, b) => a.health - b.health);
  document.getElementById('ws-attention').innerHTML = sorted.slice(0, 4).map(c => `
    <div onclick="openClient360('${c.id}')" class="flex items-start gap-3 p-3 rounded-lg hover:bg-zinc-50 cursor-pointer border border-zinc-100">
      <div class="w-9 h-9 rounded-full bg-gradient-to-br ${c.avatar} flex items-center justify-center text-white text-xs font-bold shrink-0">${c.initials}</div>
      <div class="flex-1 min-w-0">
        <div class="text-sm font-semibold">${c.name}</div>
        <div class="text-xs text-zinc-500 mt-0.5">${c.notes}</div>
      </div>
      <span class="health-pill health-${c.status}">${c.health}</span>
    </div>
  `).join('');

  // Tasks — generated from client state
  const tasks = [];
  myClients.forEach(c => {
    if (c.status === 'churning') tasks.push({ priority: 'high', text: `Save call with ${c.name}`, c });
    if (c.status === 'at-risk')  tasks.push({ priority: 'high', text: `Check-in with ${c.name} — health dropped to ${c.health}`, c });
    if (c.status === 'expansion') tasks.push({ priority: 'med',  text: `Upsell convo with ${c.name} — flag ELITE+ tier`, c });
  });
  tasks.push({ priority: 'med',  text: 'Review draft for Vishal — "AI agents fail" v2', c: STATE.clients[0] });
  tasks.push({ priority: 'low',  text: 'Quarterly voice audit — Farrukh', c: STATE.clients[1] });

  document.getElementById('ws-tasks').innerHTML = tasks.slice(0, 6).map(t => `
    <div class="flex items-start gap-2.5 p-2.5 rounded-lg hover:bg-zinc-50 group">
      <input type="checkbox" class="mt-1 rounded border-zinc-300 text-brand-600 focus:ring-brand-300"/>
      <div class="flex-1 min-w-0">
        <div class="text-sm">${t.text}</div>
        <div class="text-[11px] text-zinc-400 mt-0.5">${t.c.name}</div>
      </div>
      <span class="text-[10px] font-semibold uppercase tracking-wider ${t.priority === 'high' ? 'text-rose-600' : t.priority === 'med' ? 'text-amber-600' : 'text-zinc-400'}">${t.priority}</span>
    </div>
  `).join('');
  lucide.createIcons();
}

// ---- PIPELINE ----
function renderPipeline() {
  // Populate client filter
  const sel = document.getElementById('pipeline-client');
  if (sel && sel.options.length === 1) {
    STATE.clients.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c.id; opt.textContent = c.name;
      sel.appendChild(opt);
    });
  }

  // For prototype: show STATE.posts (Vishal's) but tag every post with a synthetic client owner
  // so it feels like a master pipeline
  const clientFilter = sel?.value || '';
  const expanded = STATE.posts.flatMap((p, i) => {
    // Synthetically distribute posts across clients for demo realism
    const c = STATE.clients[i % STATE.clients.length];
    return [{ ...p, _client: c }];
  });
  const list = clientFilter ? expanded.filter(p => p._client.id === clientFilter) : expanded;

  const cols = ['idea','draft','review','approved','scheduled','live'];
  const root = document.getElementById('adm-kanban');
  root.innerHTML = '';
  cols.forEach(col => {
    const posts = list.filter(p => p.status === col);
    const colEl = document.createElement('div');
    colEl.className = 'kanban-col';
    colEl.innerHTML = `
      <div class="kanban-col-header">
        <span>${STATUS_LABELS[col]}</span>
        <span class="text-zinc-400">${posts.length}</span>
      </div>
      ${posts.map(p => `
        <div class="post-card">
          <div class="flex items-center gap-1.5 mb-1.5">
            <div class="w-4 h-4 rounded-full bg-gradient-to-br ${p._client.avatar}"></div>
            <span class="text-[10px] text-zinc-500 truncate">${p._client.name.split(' ')[0]}</span>
            <span class="ml-auto pill pill-${p.status}">${STATUS_LABELS[p.status]}</span>
          </div>
          <div class="preview">${escapeHtml(p.hook)}</div>
          <div class="text-[10px] text-zinc-400 mt-2">${p.pillar}${p.slot ? ' · ' + p.slot.split(' ')[0].slice(5) : ''}</div>
        </div>
      `).join('') || '<div class="text-xs text-zinc-400 px-2 py-3">Empty</div>'}
    `;
    root.appendChild(colEl);
  });
  lucide.createIcons();
}

// ---- CLIENT 360 ----
function openClient360(id) {
  const c = STATE.clients.find(x => x.id === id);
  if (!c) return;
  const m = document.getElementById('client360-modal');
  document.getElementById('client360-body').innerHTML = `
    <div class="relative bg-gradient-to-br from-zinc-900 via-brand-900 to-brand-700 p-7 text-white">
      <button onclick="closeClient360()" class="absolute top-4 right-4 opacity-70 hover:opacity-100"><i data-lucide="x" class="w-5 h-5"></i></button>
      <div class="flex items-center gap-4">
        <div class="w-16 h-16 rounded-full bg-gradient-to-br ${c.avatar} flex items-center justify-center text-white text-xl font-bold ring-4 ring-white/20">${c.initials}</div>
        <div>
          <div class="flex items-center gap-2">
            <h2 class="text-2xl font-bold">${c.name}</h2>
            <span class="tier-pill tier-${c.tier.toLowerCase()}">${c.tier}</span>
          </div>
          <div class="text-sm opacity-80 mt-0.5">${c.title}</div>
          <div class="text-xs opacity-70 mt-1">Joined ${c.joined} · AM: ${c.am} · Writer: ${c.writer}</div>
        </div>
      </div>
    </div>

    <div class="p-7">
      <div class="grid grid-cols-4 gap-3 mb-6">
        <div class="metric-card"><div class="text-xs text-zinc-500">Health</div><div class="text-2xl font-bold mt-1">${c.health}</div><span class="health-pill health-${c.status} mt-1 inline-block">${c.status}</span></div>
        <div class="metric-card"><div class="text-xs text-zinc-500">Posts MTD</div><div class="text-2xl font-bold mt-1">${c.postsMTD}</div></div>
        <div class="metric-card"><div class="text-xs text-zinc-500">Impressions</div><div class="text-2xl font-bold mt-1">${(c.impressionsMTD/1000).toFixed(1)}K</div></div>
        <div class="metric-card"><div class="text-xs text-zinc-500">MRR</div><div class="text-2xl font-bold mt-1">$${c.mrr.toLocaleString()}</div></div>
      </div>

      <div class="grid grid-cols-2 gap-4 mb-6">
        <div class="bg-zinc-50 rounded-xl p-4">
          <div class="text-xs uppercase tracking-wider text-zinc-500 font-semibold mb-2">Account</div>
          <div class="space-y-1.5 text-sm">
            <div class="flex justify-between"><span class="text-zinc-500">Last login</span><span class="font-medium">${c.lastLogin}</span></div>
            <div class="flex justify-between"><span class="text-zinc-500">Renewal</span><span class="font-medium">${c.renewalDate}</span></div>
            <div class="flex justify-between"><span class="text-zinc-500">Opportunities</span><span class="font-medium">${c.opps}</span></div>
          </div>
        </div>
        <div class="bg-zinc-50 rounded-xl p-4">
          <div class="text-xs uppercase tracking-wider text-zinc-500 font-semibold mb-2">Quick actions</div>
          <div class="grid grid-cols-2 gap-2">
            <button onclick="toast('Check-in scheduled')" class="text-xs px-2 py-1.5 bg-white border border-zinc-200 rounded-lg hover:bg-brand-50 hover:border-brand-300">📅 Check-in</button>
            <button onclick="toast('Message sent')" class="text-xs px-2 py-1.5 bg-white border border-zinc-200 rounded-lg hover:bg-brand-50 hover:border-brand-300">💬 Message</button>
            <button onclick="toast('Voice profile opened')" class="text-xs px-2 py-1.5 bg-white border border-zinc-200 rounded-lg hover:bg-brand-50 hover:border-brand-300">🎙️ Voice profile</button>
            <button onclick="toast('Upsell flagged')" class="text-xs px-2 py-1.5 bg-white border border-zinc-200 rounded-lg hover:bg-brand-50 hover:border-brand-300">⬆️ Upsell</button>
          </div>
        </div>
      </div>

      <div class="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-2">
        <div class="text-xs uppercase tracking-wider text-amber-700 font-semibold mb-1">AM Notes</div>
        <p class="text-sm text-amber-900">${escapeHtml(c.notes)}</p>
      </div>
    </div>
  `;
  m.classList.remove('hidden');
  lucide.createIcons();
}
function closeClient360() { document.getElementById('client360-modal').classList.add('hidden'); }

// ---- ENGAGEMENT POD ----
function setEgFilter(f) {
  egFilter = f;
  document.querySelectorAll('.eg-filter').forEach(b => b.classList.toggle('active', b.dataset.filter === f));
  renderEngagement();
}

function renderEngagement() {
  let list = STATE.engagementTargets;
  if (egFilter === 'pending') list = list.filter(t => t.status === 'pending');
  if (egFilter === 'done')    list = list.filter(t => t.status === 'done');
  if (egFilter === 'high')    list = list.filter(t => t.priority === 'high');

  document.getElementById('eg-today').textContent = STATE.engagementTargets.filter(t => t.status === 'done').length;

  const actionMeta = {
    comment: { icon: 'message-circle', color: 'bg-blue-100 text-blue-700' },
    like:    { icon: 'thumbs-up',      color: 'bg-emerald-100 text-emerald-700' },
    connect: { icon: 'user-plus',      color: 'bg-violet-100 text-violet-700' },
  };
  const prioMeta = {
    high: 'text-rose-600',
    med:  'text-amber-600',
    low:  'text-zinc-400',
  };

  document.getElementById('eg-list').innerHTML = list.map(t => `
    <div class="bg-white border border-zinc-200 rounded-xl p-4 flex items-center gap-4 hover:border-brand-200 transition ${t.status === 'done' ? 'opacity-60' : ''}">
      <div class="w-10 h-10 rounded-full bg-gradient-to-br ${t.avatar} flex items-center justify-center text-white text-xs font-bold shrink-0">
        ${STATE.clients.find(c => c.id === t.clientId)?.initials || '?'}
      </div>
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="text-xs font-semibold text-zinc-500">${t.client}</span>
          <span class="text-zinc-300">→</span>
          <span class="text-sm font-semibold">${t.target}</span>
          <span class="text-xs text-zinc-500">· ${t.targetTitle}</span>
        </div>
        <div class="text-xs text-zinc-600 mt-0.5">${t.context}</div>
      </div>
      <span class="pill ${actionMeta[t.action].color}"><i data-lucide="${actionMeta[t.action].icon}" class="w-3 h-3"></i>${t.action}</span>
      <span class="text-[10px] uppercase tracking-wider font-bold ${prioMeta[t.priority]}">${t.priority}</span>
      ${t.status === 'done'
        ? `<span class="text-xs text-emerald-600 font-semibold flex items-center gap-1"><i data-lucide="check" class="w-3.5 h-3.5"></i>Done</span>`
        : `<button onclick="markEgDone('${t.id}')" class="px-3 py-1.5 text-xs bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg font-medium">Mark done</button>`}
    </div>
  `).join('') || '<div class="text-center py-12 text-zinc-400">No actions match this filter.</div>';
  lucide.createIcons();
}

function markEgDone(id) {
  const t = STATE.engagementTargets.find(x => x.id === id);
  if (!t) return;
  t.status = 'done';
  renderEngagement();
  toast(`Logged: ${t.action} on ${t.target}`);
}

// ---- BRAND SAFETY ----
function renderSafety() {
  const flagged = STATE.safetyFlags.map(f => {
    const post = STATE.posts.find(p => p.id === f.postId);
    if (!post) return null;
    // Find the client who owns this post (synthetic mapping by index)
    const i = STATE.posts.findIndex(p => p.id === f.postId);
    const client = STATE.clients[i % STATE.clients.length];
    return { flag: f, post, client };
  }).filter(Boolean);

  const sevColor = {
    high: { border: 'border-rose-200', bg: 'bg-rose-50',  text: 'text-rose-700',  label: 'High risk' },
    med:  { border: 'border-amber-200', bg: 'bg-amber-50', text: 'text-amber-700', label: 'Medium' },
    low:  { border: 'border-zinc-200',  bg: 'bg-zinc-50',  text: 'text-zinc-700',  label: 'Low' },
  };

  document.getElementById('safety-list').innerHTML = flagged.map(({ flag, post, client }) => {
    const c = sevColor[flag.severity];
    return `
      <div class="bg-white border ${c.border} rounded-2xl p-5">
        <div class="flex items-start justify-between mb-3">
          <div class="flex items-center gap-2">
            <span class="pill ${c.bg} ${c.text}"><i data-lucide="alert-triangle" class="w-3 h-3"></i>${c.label}</span>
            <span class="text-xs text-zinc-500">${post.pillar} · scheduled ${post.slot || 'TBD'}</span>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-7 h-7 rounded-full bg-gradient-to-br ${client.avatar} flex items-center justify-center text-white text-[10px] font-bold">${client.initials}</div>
            <span class="text-xs font-semibold">${client.name}</span>
          </div>
        </div>

        <h3 class="font-semibold text-base mb-2">${escapeHtml(post.hook)}</h3>
        <div class="text-sm text-zinc-600 bg-zinc-50 rounded-lg p-3 mb-3 max-h-24 overflow-hidden relative">
          ${escapeHtml((post.body || '').slice(0, 220))}${(post.body || '').length > 220 ? '...' : ''}
        </div>

        <div class="space-y-2 mb-4">
          ${flag.flags.map(fl => `
            <div class="border-l-2 ${c.border} pl-3 py-1">
              <div class="text-xs font-semibold ${c.text}">${fl.type}</div>
              <div class="text-sm text-zinc-700 mt-0.5">${escapeHtml(fl.text)}</div>
              <div class="text-xs text-zinc-500 mt-0.5"><b>Advice:</b> ${escapeHtml(fl.advice)}</div>
            </div>
          `).join('')}
        </div>

        <div class="flex gap-2">
          <button onclick="resolveFlag('${flag.postId}', 'approve')" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-medium flex items-center gap-1.5"><i data-lucide="check" class="w-4 h-4"></i>Approve as-is</button>
          <button onclick="resolveFlag('${flag.postId}', 'edit')" class="px-4 py-2 border border-zinc-200 hover:bg-zinc-50 rounded-lg text-sm font-medium flex items-center gap-1.5"><i data-lucide="edit-3" class="w-4 h-4"></i>Send back to writer</button>
          <button onclick="resolveFlag('${flag.postId}', 'reject')" class="px-4 py-2 border border-rose-200 text-rose-700 hover:bg-rose-50 rounded-lg text-sm font-medium flex items-center gap-1.5 ml-auto"><i data-lucide="x" class="w-4 h-4"></i>Reject</button>
        </div>
      </div>
    `;
  }).join('') || '<div class="text-center py-12 text-zinc-400">No posts currently flagged. Nice work.</div>';
  lucide.createIcons();
}

function resolveFlag(postId, action) {
  STATE.safetyFlags = STATE.safetyFlags.filter(f => f.postId !== postId);
  renderSafety();
  const msg = action === 'approve' ? 'Approved as-is · published' : action === 'edit' ? 'Sent back to writer for revision' : 'Rejected · client notified';
  toast(msg);
}

// ---- TICKETS ----
function refreshTicketBadge() {
  const open = STATE.tickets.filter(t => t.status === 'open').length;
  const badge = document.getElementById('adm-ticket-badge');
  if (badge) {
    badge.textContent = open;
    badge.style.display = open > 0 ? '' : 'none';
  }
  const o = document.getElementById('t-open'); if (o) o.textContent = open;
  const h = document.getElementById('t-high'); if (h) h.textContent = STATE.tickets.filter(t => t.status === 'open' && t.priority === 'high').length;
}

function renderTickets() {
  const open = STATE.tickets.filter(t => t.status === 'open');
  const closed = STATE.tickets.filter(t => t.status !== 'open');
  refreshTicketBadge();

  const prioColor = {
    high:   'bg-rose-50 text-rose-700 border-rose-200',
    normal: 'bg-blue-50 text-blue-700 border-blue-200',
    low:    'bg-zinc-50 text-zinc-600 border-zinc-200',
  };
  const catIcon = {
    Content:   'pen-line',
    Technical: 'wrench',
    Billing:   'credit-card',
    Other:     'help-circle',
  };

  const renderTicket = t => {
    const client = STATE.clients.find(c => c.id === t.clientId) || { name: t.client, avatar: 'from-zinc-400 to-zinc-600', initials: t.client.slice(0,2) };
    return `
      <div class="bg-white border ${prioColor[t.priority] || prioColor.normal} rounded-xl p-5">
        <div class="flex items-start justify-between gap-3 mb-2">
          <div class="flex items-center gap-2">
            <span class="pill ${prioColor[t.priority] || prioColor.normal}">${t.priority}</span>
            <span class="pill bg-zinc-100 text-zinc-700"><i data-lucide="${catIcon[t.category] || 'help-circle'}" class="w-3 h-3"></i>${t.category}</span>
            <span class="text-xs text-zinc-500">${t.id} · ${t.createdAt}</span>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-7 h-7 rounded-full bg-gradient-to-br ${client.avatar} flex items-center justify-center text-white text-[10px] font-bold">${client.initials}</div>
            <span class="text-xs font-semibold">${client.name}</span>
          </div>
        </div>
        <h3 class="font-semibold text-[15px] mb-1.5">${escapeHtml(t.subject)}</h3>
        <p class="text-sm text-zinc-600 leading-relaxed">${escapeHtml(t.description)}</p>
        <div class="flex gap-2 mt-4">
          ${t.status === 'open'
            ? `<button onclick="resolveTicket('${t.id}')" class="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg text-xs font-medium flex items-center gap-1.5"><i data-lucide="check" class="w-3.5 h-3.5"></i>Resolve</button>
               <button onclick="toast('Reply sent to ' + '${client.name}')" class="px-3 py-1.5 border border-zinc-200 hover:bg-zinc-50 rounded-lg text-xs font-medium flex items-center gap-1.5"><i data-lucide="reply" class="w-3.5 h-3.5"></i>Reply</button>`
            : `<span class="text-xs text-emerald-600 font-semibold flex items-center gap-1"><i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i>Resolved</span>`}
        </div>
      </div>
    `;
  };

  const root = document.getElementById('tickets-list');
  root.innerHTML = `
    ${open.length ? `<div class="text-xs uppercase tracking-wider font-semibold text-zinc-500 mb-2">Open · ${open.length}</div>` : ''}
    ${open.map(renderTicket).join('')}
    ${closed.length ? `<div class="text-xs uppercase tracking-wider font-semibold text-zinc-500 mt-6 mb-2">Resolved · ${closed.length}</div>` : ''}
    ${closed.map(renderTicket).join('')}
    ${(!open.length && !closed.length) ? '<div class="text-center py-12 text-zinc-400">No tickets yet.</div>' : ''}
  `;
  lucide.createIcons();
}

function resolveTicket(id) {
  const t = STATE.tickets.find(x => x.id === id);
  if (!t) return;
  t.status = 'resolved';
  localStorage.setItem('ampx_tickets', JSON.stringify(STATE.tickets));
  renderTickets();
  toast(`Ticket ${id} resolved`);
}

// ---- LOGOUT ----
function logout() {
  localStorage.removeItem('ampx_session');
  window.location.href = 'login.html';
}

function escapeHtml(s) {
  if (s == null) return '';
  return String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
}

// ---- INIT ----
window.addEventListener('DOMContentLoaded', () => {
  applyRole();
  navigate();
  lucide.createIcons();
});
