// ===== AmpliBot — rule-based, in-portal chatbot =====
// No external API. Intent matching by keywords + slot filling + templated responses.

const BOT = {
  open: false,
  awaitingSlot: null,   // for multi-turn (e.g., asking which post to approve)
  slotData: {},
  history: [],
};

// ---- Intent definitions ------------------------------------------------
// Order matters: first match wins.
const INTENTS = [
  { id: 'greet',      keywords: [/^hi\b/i, /^hello\b/i, /^hey\b/i, /good morning/i, /good evening/i] },
  { id: 'thanks',     keywords: [/thanks/i, /thank you/i, /thx/i, /ty\b/i] },
  { id: 'help',       keywords: [/^help/i, /what can you do/i, /commands/i] },
  { id: 'analytics',  keywords: [/analytic/i, /how am i doing/i, /stats/i, /performance/i, /this month/i, /metrics/i, /numbers/i, /impressions/i] },
  { id: 'pending',    keywords: [/pending/i, /waiting/i, /to approve/i, /review/i, /awaiting/i] },
  { id: 'approve_all',keywords: [/approve all/i, /approve everything/i, /^approve$/i] },
  { id: 'approve',    keywords: [/^approve\b/i, /accept/i, /ship it/i] },
  { id: 'top_post',   keywords: [/best post/i, /top post/i, /highest/i, /best perform/i, /top perform/i] },
  { id: 'opps',       keywords: [/opportun/i, /leads/i, /inbound/i, /pipeline/i, /investor/i, /podcast/i] },
  { id: 'log_opp',    keywords: [/log .*opportun/i, /add .*opportun/i, /got .*podcast/i, /new investor/i, /received an offer/i, /new lead/i] },
  { id: 'idea',       keywords: [/post idea/i, /new idea/i, /want to write/i, /draft about/i, /draft a post/i, /add an idea/i] },
  { id: 'schedule',   keywords: [/next post/i, /when.*(post|publish)/i, /schedule/i, /upcoming/i] },
  { id: 'plan',       keywords: [/upgrade/i, /elite/i, /my plan/i, /subscription/i, /billing/i] },
  { id: 'am',         keywords: [/account manager/i, /who is my am/i, /sara/i, /contact/i] },
  { id: 'team',       keywords: [/delegate/i, /add team/i, /add user/i, /assistant/i] },
  { id: 'escalate',   keywords: [/talk to .*human/i, /agent/i, /escalate/i, /support/i] },
  { id: 'follower',   keywords: [/follower/i, /how many followers/i] },
  { id: 'store',      keywords: [/store/i, /add.?on/i, /buy/i, /purchase/i, /products/i, /shop/i, /audit/i, /headshot/i, /masterclass/i, /template/i, /carousel.*pack/i] },
  { id: 'cart',       keywords: [/cart/i, /checkout/i, /my order/i] },
  { id: 'trends',     keywords: [/trend/i, /what'?s hot/i, /trending/i, /news/i, /post about/i, /radar/i] },
  { id: 'watchlist',  keywords: [/investor/i, /watchlist/i, /vc\b/i, /who'?s warming/i, /target/i, /fundrais/i] },
  { id: 'referral',   keywords: [/referr/i, /refer .*friend/i, /commission/i, /earn/i, /my link/i, /share .*link/i] },
];

// ---- Tool implementations (in-portal, no API) --------------------------
const TOOLS = {
  get_analytics() {
    return {
      text: `📊 Last 30 days: <b>47,231 impressions</b> (↑ 312%), <b>1,284 new followers</b>, <b>6.8% engagement</b>. Top post got <b>47K views</b>. You're outperforming 89% of tech leaders.`,
      cta: ['View full dashboard', 'Top posts', 'Compare last month'],
    };
  },

  list_pending() {
    const pending = STATE.posts.filter(p => p.status === 'review');
    if (pending.length === 0) {
      return { text: '✅ No posts waiting on you. You\'re fully caught up.', cta: ['Show calendar'] };
    }
    const lines = pending.map((p, i) => `<b>${i+1}.</b> ${p.hook} <span style="color:#71717a">· ${p.slot.split(' ')[0]}</span>`).join('<br>');
    return {
      text: `📝 You have <b>${pending.length}</b> posts in review:<br><br>${lines}<br><br>Reply with a number to approve, or say "approve all".`,
      cta: ['Approve all', 'Open approvals page'],
      nextSlot: 'approve_choice',
      slotData: pending,
    };
  },

  approve_all() {
    const before = STATE.posts.filter(p => p.status === 'review').length;
    STATE.posts.forEach(p => { if (p.status === 'review') p.status = 'approved'; });
    if (typeof renderApprovals === 'function') renderApprovals();
    if (typeof renderKanban === 'function') renderKanban();
    if (typeof refreshBadges === 'function') refreshBadges();
    return {
      text: `✅ Approved all ${before} posts. They're now scheduled per your calendar slots.`,
      cta: ['View calendar', 'Show next post'],
    };
  },

  approve_one(idx, list) {
    const p = list[idx - 1];
    if (!p) return { text: '⚠️ Couldn\'t find that one. Try a number from the list.' };
    p.status = 'approved';
    if (typeof renderApprovals === 'function') renderApprovals();
    if (typeof renderKanban === 'function') renderKanban();
    if (typeof refreshBadges === 'function') refreshBadges();
    return {
      text: `✅ Approved: "<i>${p.hook}</i>". Scheduled for ${p.slot.split(' ')[0]}.`,
      cta: ['Show remaining', 'Done'],
    };
  },

  top_post() {
    const p = STATE.topPosts[0];
    return {
      text: `🏆 <b>"${p.hook}"</b><br>${p.impressions.toLocaleString()} impressions · ${p.engagement}% engagement.<br>It also got you a podcast invite (logged in Opportunities).`,
      cta: ['Show all top posts', 'View opportunity'],
    };
  },

  list_opps() {
    const newOnes = STATE.opportunities.filter(o => o.status === 'new');
    return {
      text: `✨ ${newOnes.length} new opportunities this week:<br><br>` +
            newOnes.map(o => `• <b>${o.type}</b> — ${o.source}: <i>${o.summary}</i>`).join('<br>') +
            `<br><br>Total YTD pipeline: <b>$284K</b>`,
      cta: ['Open opportunities', 'Log new one'],
    };
  },

  log_opp() {
    if (typeof openOppModal === 'function') openOppModal();
    return {
      text: '📝 Opened the opportunity form for you. Pick the type and add a quick note — I\'ll save it to your pipeline.',
    };
  },

  log_idea() {
    if (typeof openIdeaModal === 'function') openIdeaModal();
    return { text: '💡 Opened the idea form. Drop the topic and I\'ll route it to your writer.' };
  },

  next_post() {
    const upcoming = STATE.posts
      .filter(p => p.status === 'scheduled' || p.status === 'approved')
      .sort((a, b) => (a.slot || '').localeCompare(b.slot || ''))[0];
    if (!upcoming) return { text: 'No posts currently scheduled.' };
    return {
      text: `📅 Next up: <b>"${upcoming.hook}"</b><br>Going live <b>${upcoming.slot}</b> · ${upcoming.pillar}`,
      cta: ['Show full calendar'],
    };
  },

  followers() {
    return {
      text: `👥 <b>8,419 followers</b> · gained <b>1,284</b> in the last 30 days (↑ 47%). At this rate, you\'ll cross 10K by end of June.`,
      cta: ['View analytics'],
    };
  },

  plan() {
    return {
      text: `💎 You're on <b>PRO</b> ($1,500/mo · 24 posts).<br><br>Upgrade to <b>ELITE</b> ($3,000/mo) for 48 posts, VIP intros, and speaking pipeline. Most clients see ROI in <b>4-6 weeks</b>.`,
      cta: ['Open billing', 'Compare plans'],
    };
  },

  am() {
    return {
      text: `👋 Your AM is <b>Sara Mehta</b>. She typically responds within 4 hours, M-F 9-6 IST.`,
      cta: ['Message Sara', 'Book strategy call'],
    };
  },

  escalate() {
    return {
      text: `📨 Pinging Sara now. She'll reach out via Messages within <b>4 hours</b>. If urgent, mention it and I'll mark it as priority.`,
      cta: ['Open messages'],
    };
  },

  help() {
    return {
      text: `Here's what I can do — try saying:<br><br>` +
            `• "show analytics" — your stats<br>` +
            `• "what's pending" — posts to approve<br>` +
            `• "approve all"<br>` +
            `• "top post" — your best performer<br>` +
            `• "log opportunity" — track inbound<br>` +
            `• "new idea" — capture a post idea<br>` +
            `• "next post" — what's going live<br>` +
            `• "show store" — browse add-ons<br>` +
            `• "upgrade my plan"<br>` +
            `• "talk to sara"`,
      cta: ['Show analytics', 'Show store', 'What\'s pending'],
    };
  },

  store() {
    const featured = STATE.products.slice(0, 4);
    const lines = featured.map(p => `• <b>${p.name}</b> — $${p.price}<br><span style="color:#71717a;font-size:12px">${p.short}</span>`).join('<br><br>');
    return {
      text: `🛍️ Top picks from the store:<br><br>${lines}<br><br>Browse all 12 add-ons →`,
      cta: ['Open store', 'Profile audit', 'Masterclass'],
    };
  },

  cart() {
    const count = STATE.cart.reduce((s, i) => s + i.qty, 0);
    if (count === 0) return { text: '🛒 Your cart is empty. Want to browse the store?', cta: ['Open store'] };
    const total = STATE.cart.reduce((sum, ci) => {
      const p = STATE.products.find(pr => pr.id === ci.id);
      return sum + (p ? p.price * ci.qty : 0);
    }, 0);
    return {
      text: `🛒 You have <b>${count} item${count===1?'':'s'}</b> totaling <b>$${total.toLocaleString()}</b>. Ready to checkout?`,
      cta: ['Open cart', 'Continue shopping'],
    };
  },

  trends() {
    const urgent = STATE.trends.filter(t => t.heat === 'urgent');
    const hot = STATE.trends.filter(t => t.heat === 'hot');
    const top = [...urgent, ...hot].slice(0, 3);
    return {
      text: `🔥 <b>${urgent.length} urgent</b> + <b>${hot.length} hot</b> trends right now:<br><br>` +
            top.map(t => `• <b>${t.topic}</b><br><span style="color:#71717a;font-size:12px">Post within ${t.postWithin} · ${t.source}</span>`).join('<br><br>') +
            `<br><br>Open Trend Radar to see suggested hooks.`,
      cta: ['Open trend radar', 'Send to writer'],
    };
  },

  watchlist() {
    const hot = STATE.watchlist.filter(w => w.heat === 'hot');
    const warming = STATE.watchlist.filter(w => w.heat === 'warm');
    return {
      text: `🎯 <b>${hot.length} investors are HOT</b> right now: ${hot.map(w => w.name).join(', ')}.<br><br>` +
            `${warming.length} more are warming. <b>+7 new signals this week</b> — your visibility is compounding fast.`,
      cta: ['Open watchlist', 'Hot only'],
    };
  },

  referral() {
    return {
      text: `🎁 You've earned <b>$300</b> from referrals so far · <b>$600 pending</b>.<br><br>` +
            `Your link: <code>${STATE.referrals.link}</code><br>` +
            `Reward: $300 first month + 10% recurring per referral.`,
      cta: ['Open referrals', 'Copy link'],
    };
  },

  greet() {
    const hr = new Date().getHours();
    const tod = hr < 12 ? 'morning' : hr < 18 ? 'afternoon' : 'evening';
    return {
      text: `Good ${tod}, Vishal! You have <b>3 posts in review</b> and <b>2 new opportunities</b>. Want me to walk you through them?`,
      cta: ['Show pending', 'New opportunities', 'Show analytics'],
    };
  },

  thanks() {
    return { text: '🙏 Anytime. Holler if you need anything else.', cta: ['Show analytics', 'What\'s pending'] };
  },

  fallback() {
    return {
      text: `Hmm, not sure what you mean. I can show analytics, list pending posts, log opportunities, and more. Try one of these:`,
      cta: ['Help', 'Show analytics', 'What\'s pending', 'Top post'],
    };
  },
};

// ---- Intent classifier (rule-based) ------------------------------------
function classify(text) {
  for (const intent of INTENTS) {
    if (intent.keywords.some(k => k.test(text))) return intent.id;
  }
  return null;
}

// ---- Handle slot-fill turns --------------------------------------------
function handleSlot(text) {
  const slot = BOT.awaitingSlot;
  BOT.awaitingSlot = null;

  if (slot === 'approve_choice') {
    const list = BOT.slotData.list;
    if (/all/i.test(text)) return TOOLS.approve_all();
    const num = parseInt(text.match(/\d+/)?.[0]);
    if (num) return TOOLS.approve_one(num, list);
    return { text: 'Couldn\'t parse that. Try a number (1, 2, 3) or say "all".' };
  }
  return null;
}

// ---- Main dispatcher ---------------------------------------------------
function dispatch(text) {
  // Check slot-filling first
  if (BOT.awaitingSlot) {
    const r = handleSlot(text);
    if (r) return r;
  }

  const intent = classify(text);
  switch (intent) {
    case 'greet':       return TOOLS.greet();
    case 'thanks':      return TOOLS.thanks();
    case 'help':        return TOOLS.help();
    case 'analytics':   return TOOLS.get_analytics();
    case 'pending':     {
      const r = TOOLS.list_pending();
      if (r.nextSlot) {
        BOT.awaitingSlot = r.nextSlot;
        BOT.slotData = { list: r.slotData };
      }
      return r;
    }
    case 'approve_all': return TOOLS.approve_all();
    case 'approve':     return TOOLS.list_pending();  // ask which one
    case 'top_post':    return TOOLS.top_post();
    case 'opps':        return TOOLS.list_opps();
    case 'log_opp':     return TOOLS.log_opp();
    case 'idea':        return TOOLS.log_idea();
    case 'schedule':    return TOOLS.next_post();
    case 'follower':    return TOOLS.followers();
    case 'plan':        return TOOLS.plan();
    case 'am':          return TOOLS.am();
    case 'escalate':    return TOOLS.escalate();
    case 'team':        return { text: 'You can invite delegates from Settings → Team. Want me to take you there?', cta: ['Open settings'] };
    case 'store':       return TOOLS.store();
    case 'cart':        return TOOLS.cart();
    case 'trends':      return TOOLS.trends();
    case 'watchlist':   return TOOLS.watchlist();
    case 'referral':    return TOOLS.referral();
    default:            return TOOLS.fallback();
  }
}

// ---- UI ---------------------------------------------------------------
function toggleBot() {
  BOT.open = !BOT.open;
  document.getElementById('bot-panel').classList.toggle('hidden', !BOT.open);
  document.getElementById('bot-launcher').classList.toggle('hidden', BOT.open);
  if (BOT.open && BOT.history.length === 0) {
    botGreet();
  }
}

function botGreet() {
  const hr = new Date().getHours();
  const tod = hr < 12 ? 'morning' : hr < 18 ? 'afternoon' : 'evening';
  renderBot({
    text: `👋 Good ${tod}, Vishal! I\'m AmpliBot — I run <b>inside your portal</b> with zero external calls. I can show analytics, approve posts, log opportunities, and more. What\'s on your mind?`,
    cta: ['Show analytics', 'What\'s pending', 'Top post', 'Help'],
  }, 'bot');
}

function renderBot(reply, who) {
  const box = document.getElementById('bot-messages');

  if (who === 'user') {
    const row = document.createElement('div');
    row.className = 'flex justify-end';
    row.innerHTML = `<div class="user-bubble">${escapeHtml(reply)}</div>`;
    box.appendChild(row);
  } else {
    const row = document.createElement('div');
    row.className = 'bot-row';
    row.innerHTML = `
      <div class="bot-avatar"><i data-lucide="sparkles" class="w-3.5 h-3.5"></i></div>
      <div class="bot-bubble">${reply.text}</div>
    `;
    box.appendChild(row);
    lucide.createIcons();
  }

  // Quick replies
  const qr = document.getElementById('bot-quickreplies');
  qr.innerHTML = '';
  if (who === 'bot' && reply.cta) {
    reply.cta.forEach(t => {
      const btn = document.createElement('button');
      btn.className = 'quick-reply';
      btn.textContent = t;
      btn.onclick = () => handleQuickReply(t);
      qr.appendChild(btn);
    });
  }

  box.scrollTop = box.scrollHeight;
  BOT.history.push({ who, content: who === 'user' ? reply : reply.text });
}

function botSend() {
  const input = document.getElementById('bot-input');
  const text = input.value.trim();
  if (!text) return;
  renderBot(text, 'user');
  input.value = '';

  // Simulate tiny delay for "thinking"
  setTimeout(() => {
    const reply = dispatch(text);
    if (reply.nextSlot) {
      BOT.awaitingSlot = reply.nextSlot;
      BOT.slotData = { list: reply.slotData };
    }
    renderBot(reply, 'bot');
  }, 220);
}

// Quick-reply: some labels do navigation rather than re-asking
function handleQuickReply(label) {
  const t = label.toLowerCase().trim();
  const navMap = {
    'open store': '#store',
    'view full dashboard': '#analytics',
    'view analytics': '#analytics',
    'open opportunities': '#opportunities',
    'open approvals page': '#approvals',
    'open approvals': '#approvals',
    'open calendar': '#calendar',
    'view calendar': '#calendar',
    'show calendar': '#calendar',
    'show full calendar': '#calendar',
    'open billing': '#billing',
    'compare plans': '#billing',
    'open messages': '#messages',
    'message sara': '#messages',
    'open settings': '#settings',
    'open trend radar': '#trends',
    'open watchlist': '#watchlist',
    'open referrals': '#referrals',
  };
  if (navMap[t]) {
    location.hash = navMap[t];
    toggleBot();
    return;
  }
  if (t === 'open cart') {
    if (typeof openCart === 'function') openCart();
    return;
  }
  if (t === 'profile audit') {
    if (typeof addToCart === 'function') addToCart('s001');
    location.hash = '#store';
    toggleBot();
    return;
  }
  if (t === 'masterclass') {
    if (typeof addToCart === 'function') addToCart('s009');
    location.hash = '#store';
    toggleBot();
    return;
  }
  if (t === 'copy link') {
    if (typeof copyRefLink === 'function') copyRefLink();
    return;
  }
  if (t === 'hot only') {
    location.hash = '#watchlist';
    setTimeout(() => { if (typeof setWlFilter === 'function') setWlFilter('hot'); }, 80);
    toggleBot();
    return;
  }
  if (t === 'send to writer') {
    location.hash = '#trends';
    toggleBot();
    return;
  }
  // default — feed it back as a message
  document.getElementById('bot-input').value = label;
  botSend();
}

function escapeHtml(s) {
  return s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
}
