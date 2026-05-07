// ===== AmplifiedX Portal — mock data =====

const STATE = {
  user: {
    name: 'Vishal Kumar',
    initials: 'VK',
    title: 'Director, Generative AI · Microsoft',
    plan: 'PRO',
    am: 'Sara Mehta',
  },

  posts: [
    {
      id: 'p001',
      status: 'idea',
      pillar: 'Technical Insight',
      hook: 'Why most AI agents fail in production',
      body: '',
      slot: null,
      writer: 'Sara M.',
    },
    {
      id: 'p002',
      status: 'draft',
      pillar: 'Leadership',
      hook: 'I made the wrong hire — twice. Here\'s what I learned.',
      body: 'Two years ago, I hired the most "impressive" candidate. Stanford PhD, FAANG resume, 3 patents.\n\nWithin 6 months, the team stopped shipping.\n\nIt wasn\'t skills. It was his absolute certainty he was always right...',
      slot: '2026-05-04 09:00',
      writer: 'Sara M.',
    },
    {
      id: 'p003',
      status: 'review',
      pillar: 'Technical Insight',
      hook: 'Your RAG pipeline is broken. Here\'s why.',
      body: 'Most teams treat RAG as "embeddings + similarity search."\n\nThat\'s why your hallucinations rate is 23%.\n\nThe real architecture has 5 layers:\n\n1. Query rewriting\n2. Multi-vector retrieval\n3. Re-ranking with a cross-encoder\n4. Context compression\n5. Citation grounding\n\nSkip any one and you ship slop.',
      slot: '2026-05-02 10:00',
      writer: 'Arjun K.',
      submittedAt: '2 hours ago',
    },
    {
      id: 'p004',
      status: 'review',
      pillar: 'Industry Take',
      hook: 'OpenAI just changed pricing. Here\'s who wins and who loses.',
      body: 'OpenAI\'s new pricing tier dropped yesterday.\n\nOn paper: 40% cheaper.\n\nIn practice: 3 segments quietly got crushed.\n\nLet me break it down...',
      slot: '2026-05-03 09:00',
      writer: 'Arjun K.',
      submittedAt: '5 hours ago',
    },
    {
      id: 'p005',
      status: 'review',
      pillar: 'Personal Story',
      hook: 'I rejected a $300K offer last week. Here\'s why.',
      body: 'A FAANG-tier company offered me $300K to lead their agents team last month.\n\nI said no.\n\nNot because of the money. Because of one question they couldn\'t answer...',
      slot: '2026-05-05 09:00',
      writer: 'Sara M.',
      submittedAt: '1 day ago',
    },
    {
      id: 'p006',
      status: 'approved',
      pillar: 'Technical Insight',
      hook: 'The 5 lines of code that 10x our agent reliability',
      body: '',
      slot: '2026-05-01 09:00',
      writer: 'Sara M.',
    },
    {
      id: 'p007',
      status: 'scheduled',
      pillar: 'Leadership',
      hook: 'The interview question I ask every senior hire',
      body: '',
      slot: '2026-05-06 09:00',
      writer: 'Sara M.',
    },
    {
      id: 'p008',
      status: 'scheduled',
      pillar: 'Industry Take',
      hook: 'Three predictions for AI agents in 2027',
      body: '',
      slot: '2026-05-08 09:00',
      writer: 'Arjun K.',
    },
    {
      id: 'p009',
      status: 'live',
      pillar: 'Technical Insight',
      hook: 'Why AI agents fail: the prompt isn\'t the problem',
      body: '',
      slot: '2026-04-28 09:00',
      writer: 'Sara M.',
      metrics: { impressions: 47000, reactions: 312, comments: 47, shares: 28 },
    },
    {
      id: 'p010',
      status: 'live',
      pillar: 'Personal Story',
      hook: 'I quit my dream job at Google. No regrets.',
      body: '',
      slot: '2026-04-25 09:00',
      writer: 'Sara M.',
      metrics: { impressions: 22400, reactions: 189, comments: 31, shares: 12 },
    },
    {
      id: 'p011',
      status: 'live',
      pillar: 'Leadership',
      hook: 'Stop running 1:1s. Run "what\'s blocking you" calls.',
      body: '',
      slot: '2026-04-22 09:00',
      writer: 'Sara M.',
      metrics: { impressions: 18900, reactions: 156, comments: 22, shares: 9 },
    },
  ],

  opportunities: [
    {
      id: 'o001', type: 'Investor', source: 'Sequoia partner DM',
      summary: 'Reached out after your "AI agents fail" post. Wants intro call about fund thesis.',
      value: 50000, status: 'new', date: '2 days ago',
    },
    {
      id: 'o002', type: 'Podcast', source: 'Lenny\'s Podcast',
      summary: 'Invited as guest for episode on "Building AI products at scale."',
      value: 0, status: 'new', date: '3 days ago',
    },
    {
      id: 'o003', type: 'Speaking', source: 'AI Engineer Summit 2026',
      summary: 'Keynote slot · 800 attendees · Travel covered.',
      value: 15000, status: 'in-progress', date: '1 week ago',
    },
    {
      id: 'o004', type: 'Lead', source: 'CTO of Series-B startup',
      summary: 'Wants consulting engagement on agent architecture.',
      value: 80000, status: 'in-progress', date: '1 week ago',
    },
    {
      id: 'o005', type: 'Speaking', source: 'NeurIPS 2026 panel',
      summary: 'Industry panel on production AI · December.',
      value: 5000, status: 'won', date: '2 weeks ago',
    },
    {
      id: 'o006', type: 'Investor', source: 'a16z Infra partner',
      summary: 'Coffee chat about your career path / advisory fit.',
      value: 25000, status: 'won', date: '3 weeks ago',
    },
    {
      id: 'o007', type: 'Job', source: 'Anthropic recruiter',
      summary: 'Director of Applied AI role. Comp range $400-500K.',
      value: 0, status: 'declined', date: '1 month ago',
    },
  ],

  topPosts: [
    { hook: 'Why AI agents fail: the prompt isn\'t the problem', impressions: 47000, engagement: 8.2 },
    { hook: 'I quit my dream job at Google. No regrets.', impressions: 22400, engagement: 9.7 },
    { hook: 'Stop running 1:1s. Run "what\'s blocking you" calls.', impressions: 18900, engagement: 7.1 },
    { hook: 'The 5 lines of code that 10x our agent reliability', impressions: 14200, engagement: 6.4 },
  ],

  pillars: [
    { name: 'Technical Insight', avgImpressions: 28400, percent: 100 },
    { name: 'Personal Story',    avgImpressions: 22100, percent: 78 },
    { name: 'Leadership',        avgImpressions: 16800, percent: 59 },
    { name: 'Industry Take',     avgImpressions: 11200, percent: 39 },
  ],

  files: [
    { name: 'Headshot — primary', type: 'image', color: 'from-violet-500 to-fuchsia-500' },
    { name: 'Headshot — casual',  type: 'image', color: 'from-cyan-500 to-blue-500' },
    { name: 'Personal logo',      type: 'image', color: 'from-zinc-700 to-zinc-900' },
    { name: 'Brand voice doc',    type: 'doc',   color: 'from-amber-400 to-orange-500' },
    { name: 'Carousel template',  type: 'design',color: 'from-emerald-400 to-teal-500' },
    { name: 'Speaking deck',      type: 'doc',   color: 'from-pink-500 to-rose-500' },
    { name: 'Q1 strategy notes',  type: 'doc',   color: 'from-indigo-500 to-violet-600' },
    { name: 'Podcast intro clip', type: 'video', color: 'from-red-500 to-orange-500' },
  ],

  invoices: [
    { id: 'INV-2026-04', date: 'Apr 28, 2026', amount: '$1,500.00', status: 'paid' },
    { id: 'INV-2026-03', date: 'Mar 28, 2026', amount: '$1,500.00', status: 'paid' },
    { id: 'INV-2026-02', date: 'Feb 28, 2026', amount: '$1,500.00', status: 'paid' },
    { id: 'INV-2026-01', date: 'Jan 28, 2026', amount: '$1,500.00', status: 'paid' },
  ],

  trend: {
    labels: ['Apr 1','Apr 4','Apr 7','Apr 10','Apr 13','Apr 16','Apr 19','Apr 22','Apr 25','Apr 28'],
    data:   [4200, 5800, 6400, 9200, 11800, 14400, 18200, 22800, 31600, 47200],
  },
};

const STATUS_LABELS = {
  idea: 'Idea',
  draft: 'Draft',
  review: 'In Review',
  approved: 'Approved',
  scheduled: 'Scheduled',
  live: 'Live',
};

// ===== Store products =====
STATE.cart = JSON.parse(localStorage.getItem('ampx_cart') || '[]');

STATE.products = [
  {
    id: 's001', name: 'LinkedIn Profile Audit', price: 299, category: 'Services',
    icon: 'search-check', color: 'from-violet-500 to-fuchsia-500',
    short: 'Deep audit + 30 personalized recommendations',
    description: 'Senior strategist reviews your full profile, posts, and positioning. Delivers a 12-page audit with 30 prioritized fixes.',
    badge: 'Most popular', delivery: '5 business days',
  },
  {
    id: 's002', name: 'Premium Headshot Package', price: 499, category: 'Services',
    icon: 'camera', color: 'from-pink-500 to-orange-500',
    short: 'Pro photographer + retouch + 5 edits',
    description: 'On-location shoot with our partner photographers. 5 final retouched images optimized for LinkedIn header & profile.',
    delivery: '2 weeks',
  },
  {
    id: 's003', name: 'Carousel Pack: 10 Templates', price: 99, category: 'Templates',
    icon: 'layers', color: 'from-emerald-400 to-teal-500',
    short: 'Designer-built editable Figma templates',
    description: '10 high-converting carousel templates used by top tech execs. Editable in Figma. Lifetime updates.',
    delivery: 'Instant',
  },
  {
    id: 's004', name: 'Hook Bank: 200 Proven Hooks', price: 49, category: 'Templates',
    icon: 'fish', color: 'from-cyan-400 to-blue-500',
    short: '200 hooks curated from viral tech posts',
    description: 'Categorized by post type, tone, and pillar. Drop them straight into your drafts. Updated quarterly.',
    delivery: 'Instant',
  },
  {
    id: 's005', name: '1:1 Strategy Call (60 min)', price: 349, category: 'Coaching',
    icon: 'phone-call', color: 'from-amber-400 to-orange-500',
    short: 'With a senior brand strategist',
    description: 'One-hour deep dive on your goals, voice, and quarterly content roadmap. Recording & action plan included.',
    delivery: 'Schedule within 7 days',
  },
  {
    id: 's006', name: 'Newsletter Launch Kit', price: 799, category: 'Services',
    icon: 'mail', color: 'from-indigo-500 to-violet-600',
    short: 'Substack/Beehiiv setup + 4 launch issues',
    description: 'Full newsletter setup + 4 ghostwritten issues to launch. Includes audience migration plan from LinkedIn.',
    delivery: '3 weeks',
  },
  {
    id: 's007', name: 'Speaker Pitch Package', price: 599, category: 'Services',
    icon: 'megaphone', color: 'from-rose-500 to-pink-500',
    short: '10 podcast/conference outreach pitches',
    description: 'Custom-pitched to 10 podcasts/conferences in your space, with follow-ups. Average 3 booked per package.',
    delivery: '2 weeks',
  },
  {
    id: 's008', name: 'Investor Warm-up Sequence', price: 1499, category: 'Services',
    icon: 'rocket', color: 'from-violet-600 to-purple-700',
    short: '5-week investor visibility plan',
    badge: 'Featured',
    description: 'Targeted 5-week LinkedIn sequence designed to land in your top 30 target VCs\' feeds. Used by 14 founders this quarter.',
    delivery: '5 weeks',
  },
  {
    id: 's009', name: 'Personal Brand Masterclass', price: 199, category: 'Coaching',
    icon: 'graduation-cap', color: 'from-blue-500 to-indigo-500',
    short: '3-hour live workshop · monthly cohort',
    description: 'Live 3-hour workshop with our founder. Covers voice, hooks, pillars, and engagement loops. Q&A included.',
    delivery: 'Next cohort: 3 weeks',
  },
  {
    id: 's010', name: 'AI Voice Training Boost', price: 149, category: 'AI Add-ons',
    icon: 'brain', color: 'from-purple-500 to-violet-600',
    short: '50 extra voice samples for AmpliBot',
    description: 'Feed 50 additional posts/articles into AmpliBot for sharper voice matching. One-time boost.',
    delivery: 'Instant',
  },
  {
    id: 's011', name: 'Custom Carousel Design', price: 79, category: 'Services',
    icon: 'palette', color: 'from-teal-400 to-cyan-500',
    short: 'One designer-made carousel for your post',
    description: 'Send us your post idea, get back a polished 10-slide carousel within 48 hours. Perfect for high-stakes posts.',
    delivery: '48 hours',
  },
  {
    id: 's012', name: 'Quarterly Brand Audit', price: 399, category: 'Coaching',
    icon: 'clipboard-check', color: 'from-zinc-700 to-zinc-900',
    short: 'Quarterly health check + 30-min review call',
    description: 'A full report on what\'s working, what\'s drifting, and what to adjust next quarter. Includes review call.',
    delivery: '1 week + call',
  },
];

STATE.storeCategories = ['All', 'Services', 'Templates', 'Coaching', 'AI Add-ons'];

// ===== Growth: Trend Radar =====
STATE.trends = [
  {
    id: 't001', heat: 'urgent', source: 'Hacker News',
    topic: 'OpenAI launches new tier — agents-only pricing',
    detail: 'Hit #1 on HN 4hrs ago · 1,847 comments · spiking on X',
    suggestedHook: 'OpenAI just changed pricing. Here\'s who wins and who loses in the next 90 days.',
    fitScore: 96, postWithin: '4 hours', pillar: 'Industry Take',
  },
  {
    id: 't002', heat: 'hot', source: 'Anthropic blog',
    topic: 'Anthropic raises $10B led by Google',
    detail: 'Bloomberg confirmed · Twitter trending · 6hrs ago',
    suggestedHook: 'What Anthropic\'s $10B means for the AI race — and why it changes Microsoft\'s strategy.',
    fitScore: 91, postWithin: '8 hours', pillar: 'Industry Take',
  },
  {
    id: 't003', heat: 'hot', source: 'Meta',
    topic: 'Meta open-sources Llama 4',
    detail: 'Just dropped on HN · benchmarks claim GPT-5 parity',
    suggestedHook: 'Llama 4 just dropped. Here\'s what actually changes for builders today.',
    fitScore: 88, postWithin: '12 hours', pillar: 'Technical Insight',
  },
  {
    id: 't004', heat: 'warm', source: 'arxiv',
    topic: 'New paper on RAG hallucination patterns',
    detail: 'Stanford team · trending in #AIEngineer Slack',
    suggestedHook: '5 reasons your RAG keeps hallucinating — backed by Stanford research.',
    fitScore: 84, postWithin: '24 hours', pillar: 'Technical Insight',
  },
  {
    id: 't005', heat: 'warm', source: 'X (Twitter)',
    topic: 'GitHub Copilot adds full agent mode',
    detail: 'Devs sharing first experiences · mixed reviews',
    suggestedHook: 'Copilot\'s new agent mode is impressive. It\'s also where most teams will fail.',
    fitScore: 79, postWithin: '24 hours', pillar: 'Technical Insight',
  },
  {
    id: 't006', heat: 'warm', source: 'TechCrunch',
    topic: 'Google I/O keynote (3 days away)',
    detail: 'Speculation peaking · Gemini 3 expected',
    suggestedHook: 'Three predictions for Google I/O — and which one will actually ship.',
    fitScore: 76, postWithin: '2 days', pillar: 'Industry Take',
  },
];

// ===== Growth: Investor Watchlist =====
STATE.watchlist = [
  {
    id: 'w001', name: 'Marc Andreessen', firm: 'Andreessen Horowitz', role: 'General Partner',
    initials: 'MA', avatar: 'from-rose-500 to-pink-500',
    heat: 'warm', score: 67,
    lastSignal: 'Liked your AI agents post', when: '2 days ago',
    signals: ['Profile view ×3', 'Liked 1 post', 'Followed Vishal back'],
    suggestion: 'Comment on his next post within 24h — he checks reactions actively',
  },
  {
    id: 'w002', name: 'Naval Ravikant', firm: 'AngelList', role: 'Founder',
    initials: 'NR', avatar: 'from-amber-400 to-orange-500',
    heat: 'hot', score: 84,
    lastSignal: 'Followed you back this week', when: '5 days ago',
    signals: ['Followed back', 'Liked 2 posts', 'Profile view ×5'],
    suggestion: 'DM with a sharp question — he replies to good ones',
  },
  {
    id: 'w003', name: 'Sequoia Partner', firm: 'Sequoia Capital', role: 'Partner · AI Practice',
    initials: 'SP', avatar: 'from-emerald-400 to-teal-500',
    heat: 'hot', score: 92,
    lastSignal: 'DM\'d you about fund thesis', when: '2 days ago',
    signals: ['DM sent', 'Profile view ×8', 'Saved 3 posts'],
    suggestion: 'Already engaged — book the call this week',
  },
  {
    id: 'w004', name: 'Sarah Tavel', firm: 'Benchmark', role: 'General Partner',
    initials: 'ST', avatar: 'from-violet-500 to-purple-600',
    heat: 'warm', score: 58,
    lastSignal: 'Commented on your "1:1s" post', when: '1 week ago',
    signals: ['1 public comment', 'Liked 4 posts'],
    suggestion: 'Reply-back when she posts about hiring — your strong topic',
  },
  {
    id: 'w005', name: 'Bill Gurley', firm: 'Benchmark (advisor)', role: 'Special Partner',
    initials: 'BG', avatar: 'from-blue-500 to-indigo-500',
    heat: 'warm', score: 51,
    lastSignal: 'Followed you', when: '2 weeks ago',
    signals: ['Followed', 'Profile view ×2'],
    suggestion: 'Long-game — keep posting macro-analysis content',
  },
  {
    id: 'w006', name: 'Reid Hoffman', firm: 'Greylock Partners', role: 'Partner',
    initials: 'RH', avatar: 'from-cyan-400 to-blue-500',
    heat: 'cold', score: 12,
    lastSignal: 'No interaction yet', when: '—',
    signals: [],
    suggestion: 'Start by engaging on his posts about AI policy first',
  },
  {
    id: 'w007', name: 'Gokul Rajaram', firm: 'Coatue', role: 'GP · Operator',
    initials: 'GR', avatar: 'from-fuchsia-500 to-pink-500',
    heat: 'warm', score: 64,
    lastSignal: 'Liked 3 posts in last 30d', when: '6 days ago',
    signals: ['3 likes', 'Profile view ×4'],
    suggestion: 'Tag him in next "B2B SaaS" post — he RTs strategically',
  },
  {
    id: 'w008', name: 'Aaron Levie', firm: 'Box', role: 'CEO (also active angel)',
    initials: 'AL', avatar: 'from-zinc-700 to-zinc-900',
    heat: 'cold', score: 22,
    lastSignal: 'Profile view 5 days ago', when: '5 days ago',
    signals: ['Profile view ×1'],
    suggestion: 'He posts witty takes — engage with humor on his content',
  },
  {
    id: 'w009', name: 'Jason Lemkin', firm: 'SaaStr', role: 'Founder',
    initials: 'JL', avatar: 'from-orange-400 to-red-500',
    heat: 'warm', score: 55,
    lastSignal: 'Liked your hiring post', when: '1 week ago',
    signals: ['Liked 2 posts'],
    suggestion: 'Pitch as SaaStr Annual speaker — your pillars match perfectly',
  },
  {
    id: 'w010', name: 'Martin Casado', firm: 'Andreessen Horowitz', role: 'GP · Infra',
    initials: 'MC', avatar: 'from-teal-400 to-green-500',
    heat: 'cold', score: 8,
    lastSignal: 'No interaction', when: '—',
    signals: [],
    suggestion: 'He cares about infra/databases — adjust pillar mix to break in',
  },
];

STATE.watchlistStats = {
  hot: 2, warm: 5, cold: 3,
  newSignalsThisWeek: 7,
  warmingPctMonth: 35,
};

// ===== Growth: Referrals =====
STATE.referrals = {
  link: 'amplifiedx.com/r/vishal-kumar',
  shares: 8,
  signups: 3,
  paid: 1,
  earned: 300,
  pending: 600,
  reward: '$300 first month + 10% recurring',
  history: [
    { name: 'Aditya Mehta',   role: 'Director Product · Stripe',   status: 'paid',     date: 'Mar 12, 2026', earned: 300 },
    { name: 'Rohan Sharma',   role: 'CTO · Series-B Fintech',      status: 'trial',    date: 'Apr 18, 2026', earned: 0 },
    { name: 'Karan Patel',    role: 'VP Eng · DevTools Co.',       status: 'trial',    date: 'Apr 24, 2026', earned: 0 },
    { name: 'Anonymous',      role: 'Signed up via your link',     status: 'lead',     date: 'Apr 28, 2026', earned: 0 },
  ],
};

// ===== ADMIN-side data =====
STATE.clients = [
  {
    id: 'c001', name: 'Vishal Kumar', initials: 'VK',
    title: 'Director, GenAI · Microsoft', tier: 'PRO',
    am: 'Sara Mehta', writer: 'Sara M.',
    health: 92, status: 'healthy',
    mrr: 1500, lastLogin: '2h ago', postsMTD: 24,
    impressionsMTD: 47231, opps: 7,
    renewalDate: '2026-05-28', joined: '2025-09-12',
    avatar: 'from-cyan-400 to-violet-500',
    notes: 'Strong technical pillar performer. Wants more "personal story" angle next month.',
  },
  {
    id: 'c002', name: 'Farrukh Ahmed', initials: 'FA',
    title: 'Sales Director · Oracle', tier: 'ELITE',
    am: 'Sara Mehta', writer: 'Arjun K.',
    health: 88, status: 'healthy',
    mrr: 3000, lastLogin: '5h ago', postsMTD: 41,
    impressionsMTD: 89400, opps: 12,
    renewalDate: '2026-07-14', joined: '2025-06-03',
    avatar: 'from-emerald-400 to-teal-500',
    notes: 'Two podcast invites this month. Push for board advisory next.',
  },
  {
    id: 'c003', name: 'Saeed Hassan', initials: 'SH',
    title: 'CEO · WigoConnect', tier: 'PRO',
    am: 'Sara Mehta', writer: 'Arjun K.',
    health: 41, status: 'at-risk',
    mrr: 1500, lastLogin: '14d ago', postsMTD: 8,
    impressionsMTD: 9200, opps: 1,
    renewalDate: '2026-05-10', joined: '2025-11-01',
    avatar: 'from-amber-400 to-orange-500',
    notes: '🚨 No login in 14 days. 2 unapproved posts stalling. Sara has check-in scheduled Friday.',
  },
  {
    id: 'c004', name: 'Priya Raman', initials: 'PR',
    title: 'VP Engineering · Series-B SaaS', tier: 'PRO',
    am: 'Anjali Sharma', writer: 'Sara M.',
    health: 76, status: 'healthy',
    mrr: 1500, lastLogin: '1d ago', postsMTD: 22,
    impressionsMTD: 31800, opps: 4,
    renewalDate: '2026-08-22', joined: '2025-10-19',
    avatar: 'from-pink-500 to-rose-500',
    notes: 'Solid month. Asked about Newsletter Launch Kit — flag for upsell.',
  },
  {
    id: 'c005', name: 'Raj Patel', initials: 'RP',
    title: 'CTO · Fintech (Series A)', tier: 'SPARK',
    am: 'Anjali Sharma', writer: 'Arjun K.',
    health: 28, status: 'churning',
    mrr: 499, lastLogin: '23d ago', postsMTD: 2,
    impressionsMTD: 2400, opps: 0,
    renewalDate: '2026-05-04', joined: '2026-02-15',
    avatar: 'from-zinc-500 to-zinc-700',
    notes: '🔴 Likely to churn. Spark tier, low engagement, no inbound. Anjali sent save email yesterday.',
  },
  {
    id: 'c006', name: 'Anita Sharma', initials: 'AS',
    title: 'CMO · DevTools Co.', tier: 'ELITE',
    am: 'Anjali Sharma', writer: 'Sara M.',
    health: 95, status: 'expansion',
    mrr: 3000, lastLogin: '3h ago', postsMTD: 47,
    impressionsMTD: 124000, opps: 9,
    renewalDate: '2026-06-30', joined: '2025-08-08',
    avatar: 'from-violet-600 to-fuchsia-500',
    notes: '⭐ Champion. Asked about referral program. Upsell candidate to enterprise.',
  },
];

STATE.team = [
  { id: 'u001', name: 'Sara Mehta',     role: 'Account Manager', initials: 'SM', clients: 3, posts: 33, color: 'from-pink-400 to-orange-400' },
  { id: 'u002', name: 'Anjali Sharma',  role: 'Account Manager', initials: 'AN', clients: 3, posts: 28, color: 'from-cyan-400 to-blue-500' },
  { id: 'u003', name: 'Arjun Kapoor',   role: 'Senior Writer',   initials: 'AK', clients: 4, posts: 38, color: 'from-emerald-400 to-teal-500' },
  { id: 'u004', name: 'Riya Iyer',      role: 'Engagement Lead', initials: 'RI', clients: 6, posts: 0,  color: 'from-violet-500 to-purple-600' },
];

// ===== Engagement Pod (admin) =====
STATE.engagementTargets = [
  { id: 'e001', clientId: 'c001', client: 'Vishal Kumar', avatar: 'from-cyan-400 to-violet-500', target: 'Andrej Karpathy',  targetTitle: 'Building Eureka Labs', action: 'comment', context: 'On his post about LLM evaluation', priority: 'high',   status: 'pending' },
  { id: 'e002', clientId: 'c001', client: 'Vishal Kumar', avatar: 'from-cyan-400 to-violet-500', target: 'Sarah Chen',       targetTitle: 'CEO @ Substack',     action: 'like',    context: 'Recent founder essay',                       priority: 'med',    status: 'pending' },
  { id: 'e003', clientId: 'c002', client: 'Farrukh Ahmed', avatar: 'from-emerald-400 to-teal-500', target: 'Larry Ellison',  targetTitle: 'Co-founder Oracle',  action: 'comment', context: 'Post about cloud strategy',                  priority: 'high',   status: 'pending' },
  { id: 'e004', clientId: 'c002', client: 'Farrukh Ahmed', avatar: 'from-emerald-400 to-teal-500', target: 'Aaron Levie',    targetTitle: 'CEO @ Box',          action: 'connect', context: 'Mutual interest in enterprise AI',           priority: 'med',    status: 'done' },
  { id: 'e005', clientId: 'c003', client: 'Saeed Hassan', avatar: 'from-amber-400 to-orange-500', target: 'Naval Ravikant',  targetTitle: 'AngelList',          action: 'like',    context: 'Tweet thread about founders',                priority: 'low',    status: 'done' },
  { id: 'e006', clientId: 'c004', client: 'Priya Raman',  avatar: 'from-pink-500 to-rose-500',    target: 'Lenny Rachitsky', targetTitle: 'Lenny\'s Newsletter', action: 'comment', context: 'On his hiring engineering managers post',     priority: 'high',   status: 'pending' },
  { id: 'e007', clientId: 'c004', client: 'Priya Raman',  avatar: 'from-pink-500 to-rose-500',    target: 'Camille Fournier', targetTitle: 'Two Sigma',         action: 'like',    context: 'Post on engineering culture',                priority: 'med',    status: 'pending' },
  { id: 'e008', clientId: 'c006', client: 'Anita Sharma', avatar: 'from-violet-600 to-fuchsia-500', target: 'April Dunford', targetTitle: 'Positioning expert', action: 'comment', context: 'Post about B2B messaging frameworks',         priority: 'high',   status: 'pending' },
  { id: 'e009', clientId: 'c006', client: 'Anita Sharma', avatar: 'from-violet-600 to-fuchsia-500', target: 'Hiten Shah',    targetTitle: 'CEO @ Nira',         action: 'comment', context: 'New product launch post',                    priority: 'med',    status: 'pending' },
  { id: 'e010', clientId: 'c001', client: 'Vishal Kumar', avatar: 'from-cyan-400 to-violet-500', target: 'Mira Murati',     targetTitle: 'Ex OpenAI',          action: 'connect', context: 'Mutual: 12 connections',                     priority: 'med',    status: 'pending' },
  { id: 'e011', clientId: 'c002', client: 'Farrukh Ahmed', avatar: 'from-emerald-400 to-teal-500', target: 'Patrick Collison', targetTitle: 'CEO @ Stripe',     action: 'like',    context: 'Long post about payments',                   priority: 'low',    status: 'done' },
  { id: 'e012', clientId: 'c004', client: 'Priya Raman',  avatar: 'from-pink-500 to-rose-500',    target: 'Will Larson',     targetTitle: 'CTO @ Carta',        action: 'comment', context: 'Engineering ladder post',                    priority: 'med',    status: 'pending' },
];

STATE.engagementStats = {
  todayDelivered: 4,
  todayPlanned: 12,
  weekDelivered: 41,
  weekTarget: 60,
  reachLift: '+38%',
};

// ===== Brand Safety flags =====
STATE.safetyFlags = [
  {
    postId: 'p003',
    severity: 'med',
    flags: [
      { type: 'Factual claim', text: '"Hallucination rate is 23%"', advice: 'Source citation required before publish' },
      { type: 'Strong assertion', text: '"Skip any one and you ship slop"', advice: 'Consider softening — could read as condescending to peers' },
    ],
  },
  {
    postId: 'p004',
    severity: 'high',
    flags: [
      { type: 'Competitor mention', text: 'OpenAI named directly with negative framing', advice: 'Microsoft has partnership — review with comms before publish' },
      { type: 'Pricing claim', text: '"40% cheaper"', advice: 'Verify against current OpenAI public pricing' },
    ],
  },
  {
    postId: 'p005',
    severity: 'high',
    flags: [
      { type: 'Compensation disclosure', text: '"$300K offer"', advice: 'Mentions specific salary — confirm NDA does not cover offer terms' },
      { type: 'Identifiable employer', text: 'Could be reverse-engineered to identifying party', advice: 'Either anonymize further OR get written sign-off' },
    ],
  },
];

STATE.safetyStats = {
  flaggedThisWeek: 5,
  preventedIncidents: 3,
  avgResolutionHours: 4.2,
  passRate: 87,
};

// ===== Support Tickets (client-side, surfaced in admin) =====
STATE.tickets = JSON.parse(localStorage.getItem('ampx_tickets') || 'null') || [
  {
    id: 'T-1043', clientId: 'c001', client: 'Vishal Kumar',
    subject: 'Can we move my Friday post to Monday?',
    category: 'Content',
    priority: 'normal',
    status: 'open',
    createdAt: '2 hours ago',
    description: 'I have a big launch on Tuesday — would love the AI agents post to land Monday morning instead of Friday.',
  },
  {
    id: 'T-1042', clientId: 'c003', client: 'Saeed Hassan',
    subject: 'My LinkedIn account got rate-limited',
    category: 'Technical',
    priority: 'high',
    status: 'open',
    createdAt: '1 day ago',
    description: 'I think the engagement pod is being too aggressive — got a temporary restriction notice. Can we slow down?',
  },
];

STATE.faq = [
  { q: 'How do I approve posts faster?', a: 'Use the chatbot — say "approve all" or click any post in Approvals. WhatsApp reminders also help.' },
  { q: 'Can I add a delegate?', a: 'Yes — Settings → Team → Invite delegate. They get scoped Approver access.' },
  { q: 'When do I get my monthly report?', a: 'Auto-generated on the 1st of each month, emailed to you, also visible in Analytics.' },
  { q: 'How do I upgrade tier?', a: 'Billing → "Upgrade to ELITE" button. Pro-rated immediately, no commitment.' },
  { q: 'My post idea is urgent — what do I do?', a: 'Open the chatbot, say "new idea". Or go to Calendar → New Idea. Writer notified instantly.' },
];

STATE.adminMetrics = {
  mrr: 10999,
  arr: 131988,
  activeClients: 6,
  newThisMonth: 2,
  nrr: 118,
  churnRate: 4.2,
  nps: 67,
  pendingApprovalsTotal: 7,
  postsLiveToday: 4,
  revenueTrend: {
    labels: ['Nov','Dec','Jan','Feb','Mar','Apr','May'],
    data:   [4500, 5500, 6800, 8200, 9500, 10499, 10999],
  },
  healthDistribution: { healthy: 3, expansion: 1, atRisk: 1, churning: 1 },
  recentActivity: [
    { who: 'Anita Sharma',  what: 'Renewed ELITE — 12 month',   when: '2h ago',  type: 'win' },
    { who: 'Saeed Hassan',  what: 'Health dropped to at-risk',   when: '5h ago',  type: 'risk' },
    { who: 'Vishal Kumar',  what: 'Logged $50K investor opp',    when: '1d ago',  type: 'win' },
    { who: 'Raj Patel',     what: 'Save email sent by Anjali',   when: '1d ago',  type: 'risk' },
    { who: 'Farrukh Ahmed', what: 'Booked podcast — Lenny\'s',   when: '2d ago',  type: 'win' },
  ],
};
