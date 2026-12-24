// All site copy for Dominion Valnex - single source of truth.
// Keyword: Dominion Valnex. Target market: Australia.

export const SITE = {
  name: 'Dominion Valnex',
  url: 'https://dominionvalnex-au.com/',
  email: 'support@dominionvalnex-au.com',
  offerName: 'DominionValnex-Site',
  formEndpoint: 'https://meridianc-au.com/webactive-gb.php',
  tagline: 'Digital wealth management, built on institutional-grade security',
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-us' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Why Invest', to: '/why-invest' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact Us', to: '/contact-us' },
];

export const HERO = {
  titleLines: ['Smarter Trading Starts With', 'Dominion Valnex'],
  sub: 'An automated trading platform that reads the markets for you: crypto, forex, stocks and commodities. Built for Australians and runs in your browser.',
  chips: [
    'AI market scanning, 24/7',
    'Start with AU$250',
    'No app download needed',
    'Free registration in under 2 minutes',
  ],
  formNotice: '',
  formButton: 'Create My Free Account',
};

// Trust bar directly under the hero - mirrors the lead-gen homepage spec.
export const TRUST_BAR = {
  items: [
    { icon: 'users', text: 'Australian-focused support' },
    { icon: 'lock', text: 'Encrypted data (SSL)' },
    { icon: 'verified', text: 'Partnered with regulated brokers' },
    { icon: 'eye', text: 'Demo mode available' },
  ],
};

export const WHAT_IS = {
  title: 'What Is Dominion Valnex?',
  p1: 'Dominion Valnex is an AI trading platform made for everyday Australians. It uses machine learning to study price charts, news and market trends in real time. Then it turns that data into simple trade signals you can act on, or let run automatically.',
  p2: "You don't need years of trading experience. You set your budget and risk level, and the AI handles the heavy research work.",
};

export const WHY_AUSTRALIANS = {
  title: 'Why Australians Choose Dominion Valnex',
  lead: '',
  items: [
    {
      icon: 'cpu',
      title: 'AI That Never Sleeps',
      text: "Markets move 24/7. Dominion Valnex scans thousands of data points every second, so you don't miss a move while you sleep or work.",
    },
    {
      icon: 'sliders',
      title: 'Built-In Risk Controls',
      text: 'Set your own stop-loss, take-profit and daily limits. The AI works inside the rules you choose.',
    },
    {
      icon: 'devices',
      title: 'Browser-Based, No App Needed',
      text: 'Dominion Valnex works on any device through your web browser: desktop, laptop, tablet or phone. Nothing to download.',
    },
    {
      icon: 'chart',
      title: 'Beginner-Friendly Dashboard',
      text: 'Clean charts, plain-English signals and a simple layout. No confusing jargon.',
    },
    {
      icon: 'headset',
      title: 'Real Human Support',
      text: 'Every new user gets a dedicated account manager for setup and ongoing help.',
    },
    {
      icon: 'layers',
      title: 'Multi-Asset Access',
      text: 'Trade crypto, forex, stocks, gold and indices from one account.',
    },
  ],
};

export const MARKETS = {
  title: 'Markets You Can Trade With Dominion Valnex',
  lead: '',
  rows: [
    { market: 'Crypto', examples: 'Bitcoin, Ethereum, Solana', icon: 'coins' },
    { market: 'Forex', examples: 'AUD/USD, EUR/USD, GBP/USD', icon: 'globe' },
    { market: 'Stocks', examples: 'Tesla, Apple, BHP', icon: 'chart' },
    { market: 'Commodities', examples: 'Gold, Silver, Oil', icon: 'layers' },
    { market: 'Indices', examples: 'ASX 200, S&P 500, NASDAQ', icon: 'target' },
  ],
};

export const MODES = {
  title: 'Automated Trading Or Manual Signals: You Decide',
  lead: '',
  cards: [
    {
      icon: 'cpu',
      title: 'Automated Mode',
      text: 'The AI opens and closes trades based on your settings. Good for busy people.',
    },
    {
      icon: 'eye',
      title: 'Signal Mode',
      text: 'The AI suggests the trade and you approve it. Good if you want full control.',
    },
  ],
  note: 'You can switch between modes at any time.',
};

export const SAFETY_HOME = {
  title: 'Is Dominion Valnex Safe And Legit?',
  lead: 'We know trust matters. Here is how Dominion Valnex protects you:',
  items: [
    { icon: 'lock', title: 'Data Security', text: '256-bit SSL encryption on every page' },
    { icon: 'verified', title: 'Regulated Broker Partners', text: 'Your funds are held by the broker, not by Dominion Valnex' },
    { icon: 'receipt', title: 'Transparent Fees', text: 'No hidden charges for registration' },
    { icon: 'unlock', title: 'Full Control', text: 'Withdraw or pause trading whenever you want' },
  ],
  reviewNote: 'Read our full Dominion Valnex Review for an honest breakdown.',
};

export const WHO_FOR = {
  title: 'Who Is Dominion Valnex For?',
  lead: '',
  items: [
    {
      icon: 'user',
      title: 'Beginners',
      text: 'You want to try trading without learning complex charts.',
    },
    {
      icon: 'clock',
      title: 'Busy Professionals',
      text: "You can't watch the markets all day.",
    },
    {
      icon: 'chart',
      title: 'Experienced Traders',
      text: 'You want faster data and automation.',
    },
    {
      icon: 'globe',
      title: 'Australian Investors',
      text: 'You want a platform focused on Australia with real support.',
    },
  ],
};

// Homepage steps + FAQ - from the lead-gen homepage spec.
export const HOME_STEPS = {
  title: 'How Dominion Valnex Works: 3 Simple Steps',
  lead: '',
  items: [
    {
      icon: 'user',
      title: 'Register Free',
      text: 'Fill in the short form. It takes less than 2 minutes.',
    },
    {
      icon: 'card',
      title: 'Fund Your Account',
      text: 'Start with a minimum deposit of AU$250 through a partner broker. Your account manager will guide you.',
    },
    {
      icon: 'cpu',
      title: 'Trade With AI',
      text: 'Choose manual signals or automated trading. Set your limits, then track every trade on your dashboard.',
    },
  ],
  cta: { label: 'Start My Free Registration', href: 'https://vectorai360.com/' },
};

export const HOME_FAQS = [
  {
    q: 'What is Dominion Valnex?',
    a: 'Dominion Valnex is an AI trading platform for Australians. It analyses markets and gives trade signals or runs automated trades.',
  },
  {
    q: 'Is there a Dominion Valnex app?',
    a: 'No download is needed. Dominion Valnex runs fully in your web browser on any device.',
  },
  {
    q: 'How much do I need to start?',
    a: 'The minimum deposit is AU$250.',
  },
  {
    q: 'Is Dominion Valnex available in Australia?',
    a: 'Yes. Dominion Valnex is built for Australian users only.',
  },
  {
    q: 'Do I need trading experience?',
    a: 'No. The platform is beginner-friendly, and an account manager helps you get started.',
  },
  {
    q: 'Can I withdraw my money?',
    a: 'Yes. You can request a withdrawal from your dashboard at any time.',
  },
  {
    q: 'Does AI trading guarantee profits?',
    a: 'No. AI improves speed and analysis, but all trading carries risk. Only trade what you can afford to lose.',
  },
];

// Market ticker - indicative prices, refreshed for display purposes only.
export const MARKET_TICKER = [
  { k: 'BTC', v: 'A$102,480', change: '+2.4%', dir: 'up' },
  { k: 'ETH', v: 'A$5,290', change: '+1.1%', dir: 'up' },
  { k: 'SOL', v: 'A$312', change: '-0.8%', dir: 'down' },
  { k: 'XRP', v: 'A$3.42', change: '+4.2%', dir: 'up' },
  { k: 'BNB', v: 'A$1,180', change: '+0.6%', dir: 'up' },
  { k: 'ADA', v: 'A$1.87', change: '-1.3%', dir: 'down' },
  { k: 'DOGE', v: 'A$0.52', change: '+3.1%', dir: 'up' },
  { k: 'AVAX', v: 'A$58.40', change: '+0.9%', dir: 'up' },
];

// Indicative allocation of the flagship Balanced vault.
export const ALLOCATION = [
  { label: 'Bitcoin', pct: 40, color: '#1d4ed8' },
  { label: 'Ethereum', pct: 30, color: '#3b82f6' },
  { label: 'Stablecoins', pct: 15, color: '#7dd3fc' },
  { label: 'Alt coins', pct: 10, color: '#d99a06' },
  { label: 'Cash reserve', pct: 5, color: '#94a3b8' },
];

export const STATS = [
  { value: '70+', label: 'Assets supported' },
  { value: '42M+', label: 'Verified users' },
  { value: 'A$440M+', label: 'Transaction turnover' },
  { value: '100+', label: 'Countries served' },
];

export const SECURITY = {
  title: 'Protection Woven Through Every Layer',
  lead: 'From the moment you register to the second a withdrawal lands in your bank, every step of your journey is protected by independent safeguards.',
  items: [
    {
      icon: 'shield-check',
      title: 'Qualified Custodians',
      text: 'Your assets sit with regulated third-party custodians - never on our own balance sheet.',
    },
    {
      icon: 'key',
      title: 'MPC Custody',
      text: 'Multi-party computation splits your keys across independent parties, so no single point of failure exists.',
    },
    {
      icon: 'snowflake',
      title: 'Cold Storage',
      text: 'The vast majority of holdings stay offline, out of reach of online threats.',
    },
    {
      icon: 'lock',
      title: 'MFA Withdrawals',
      text: 'Every withdrawal demands multi-factor confirmation before a single dollar moves.',
    },
    {
      icon: 'eye',
      title: 'Audited Security',
      text: 'Independent firms audit our controls and custody arrangements year-round.',
    },
    {
      icon: 'umbrella',
      title: 'Insurance Eligibility',
      text: 'Client holdings may be eligible for insurance cover through our custodial partners.',
    },
  ],
};

export const PORTFOLIO = {
  title: 'A portfolio you can see into, any time',
  lead: 'Real-time balances, holdings and statements - everything visible in one calm dashboard, not buried in menus.',
  chart: {
    label: 'Balanced vault · 5 years',
    ytd: '+12.4%',
    points: '0,96 40,88 80,90 120,78 160,80 200,66 240,70 280,52 320,58 360,40 400,46 440,26 480,32 520,14 560,22 600,4',
    // Normalised to a 600x100 viewBox; area fill reuses the same points.
  },
  cards: [
    { label: 'Growth vault', value: '+18.2% YTD', tone: 'up' },
    { label: 'Balanced vault', value: '+12.4% YTD', tone: 'up' },
    { label: 'Income mode', value: '6.1% yield', tone: 'gold' },
  ],
};

export const CALCULATOR = {
  title: 'Model your own growth plan',
  lead: 'Move the sliders to see how a structured plan could compound over time. Figures are illustrative - returns are never guaranteed.',
  defaults: { deposit: 180, monthly: 14300, years: 5, rate: 12 },
  ranges: {
    deposit: { min: 180, max: 9000, step: 100 },
    monthly: { min: 0, max: 29000, step: 100 },
  },
  note: 'Illustrative figures. Actual returns vary with market conditions and can be negative.',
};

export const THREE_STEPS = {
  title: 'From Signup To Your First Trade',
  lead: 'Six steps, one clear path - registration, funding, strategy and tools, all in order.',
  items: [
    {
      icon: 'user',
      title: 'Create Your Account',
      text: 'Just the basics - name, email and a phone number.',
    },
    {
      icon: 'mail',
      title: 'Confirm Your Email',
      text: 'One click unlocks the charts, tools and dashboard.',
    },
    {
      icon: 'unlock',
      title: 'Enter The Platform',
      text: 'Fund from A$250. Bigger amounts are optional, and fees are always shown first.',
    },
    {
      icon: 'card',
      title: 'Add Funds Your Way',
      text: 'Bank transfer, e-wallet or card - whatever suits you.',
    },
    {
      icon: 'sliders',
      title: 'Set Your Strategy',
      text: 'Pick risk levels and markets. AI signals suggest, never override.',
    },
    {
      icon: 'chart',
      title: 'Explore The Markets',
      text: 'Watch live prices and plan your trades in real time.',
    },
  ],
};

export const TRANSPARENCY = {
  title: 'Protection you can see for yourself',
  lead: 'We publish the things most platforms keep quiet: where your money sits, who audits it, and how you can leave whenever you like.',
  items: [
    { icon: 'file', title: 'Real-time statements', text: 'Every position, fee and movement - itemised and downloadable, day or night.' },
    { icon: 'shield', title: 'Segregated client funds', text: 'Your deposits are ring-fenced from company assets, by design and by law.' },
    { icon: 'search', title: 'Annual third-party audits', text: 'Independent auditors review our systems, custody and capital controls each year.' },
    { icon: 'unlock', title: 'No lock-in periods', text: 'Withdraw any time. Most requests complete within one business day.' },
  ],
};

export const ANALYST = {
  title: 'Two Minds On Every Move',
  lead: 'Dominion Valnex pairs a market-scanning engine with human judgement - so no position is taken on automation alone.',
  items: [
    {
      icon: 'cpu',
      title: 'The Engine Spots What Matters',
      text: 'Our engine watches markets around the clock and surfaces what deserves attention.',
    },
    {
      icon: 'verified',
      title: 'A Qualified Analyst Reviews It',
      text: 'Every flagged position is checked against your risk limits before it enters your vault.',
    },
    {
      icon: 'check',
      title: 'You Stay In Control',
      text: 'You set your risk profile and can pause, adjust or withdraw at any time.',
    },
  ],
};

export const FEATURES = {
  title: 'Key Features Of The Platform',
  lead: 'Seven things traders ask for most - all built in from day one.',
  items: [
    {
      icon: 'cpu',
      title: 'AI-Driven Stack',
      text: 'Technology that keeps your trading fast, accurate and always on.',
    },
    {
      icon: 'card',
      title: 'Flexible Funding',
      text: 'Debit cards, bank transfers and PayPal - top up however you like.',
    },
    {
      icon: 'devices',
      title: 'Trade On Any Device',
      text: 'The full platform on desktop, tablet and mobile.',
    },
    {
      icon: 'target',
      title: 'Up To 85% Signal Accuracy',
      text: 'Curated signals help you spot the moves worth acting on.',
    },
    {
      icon: 'globe',
      title: 'Every Instrument',
      text: 'Forex, equities, crypto and commodities in one place.',
    },
    {
      icon: 'headset',
      title: '24/7 Support',
      text: 'Real humans on standby around the clock.',
    },
  ],
};

export const CTA_BAND = {
  title: 'Start Trading in Minutes',
  lead: 'Join Australians using AI to make smarter trading decisions. Registration is free and takes under 2 minutes.',
  cta: { label: 'Get Started with Dominion Valnex', to: '/sign-up' },
  note: '',
};

export const TESTIMONIALS = {
  title: 'What our users say',
  lead: '4.7 stars from 124 client reviews, based on 337 ratings.',
  items: [
    {
      name: 'Eleanor W.',
      city: 'Sydney',
      since: '2023',
      stars: 5,
      text: 'I moved part of my savings across in an afternoon. The dashboard made the whole thing feel calm, not complicated.',
    },
    {
      name: 'Marcus T.',
      city: 'Melbourne',
      since: '2024',
      stars: 5,
      text: 'Recurring buys took the emotion out of it. I check once a month and nothing is ever on fire.',
    },
    {
      name: 'Priya S.',
      city: 'Brisbane',
      since: '2023',
      stars: 5,
      text: 'My first withdrawal landed in my bank the same day. That is what convinced me the platform was safe.',
    },
    {
      name: 'Daniel O.',
      city: 'Perth',
      since: '2024',
      stars: 4,
      text: 'Support walked me through verification on a Saturday evening. Genuinely impressed by the patience.',
    },
    {
      name: 'Hannah L.',
      city: 'Adelaide',
      since: '2023',
      stars: 5,
      text: 'The one-click tax report saved my accountant half a day. Worth it for that alone.',
    },
    {
      name: 'Tom B.',
      city: 'Hobart',
      since: '2024',
      stars: 4,
      text: 'Started with A$250, stayed for the staking. My balance grows quietly in the background.',
    },
  ],
};

export const FAQS = [
  {
    q: 'What is the minimum deposit?',
    a: 'You can open an account for free and fund your vault from as little as A$250. There is no obligation to invest further, and you can add funds whenever you like.',
  },
  {
    q: 'How quickly can I withdraw?',
    a: 'Most withdrawal requests are processed within one business day. Every withdrawal requires multi-factor confirmation, and funds are only ever sent to an account in your name.',
  },
  {
    q: 'How is my capital protected?',
    a: 'Client assets are held with regulated third-party custodians, segregated from company funds, with the majority kept in cold storage. Independent auditors review our controls annually.',
  },
  {
    q: 'How long does registration take?',
    a: 'The form takes about two minutes. Identity verification usually completes within the same day, and you can fund your account as soon as it is approved.',
  },
  {
    q: 'What fees does Dominion Valnex charge?',
    a: 'Opening an account is free and there are no hidden charges. Fees are shown transparently before you commit to any product - full details are in our Terms of Use.',
  },
  {
    q: 'Is there a minimum age to join?',
    a: 'Yes - you must be at least 18 years old and a verified resident of Australia to open an account.',
  },
  {
    q: 'Which payment methods are accepted?',
    a: 'We accept Australian bank transfers and major debit and credit cards. Deposits are credited once cleared, and withdrawals return to your registered account.',
  },
  {
    q: 'When is support available?',
    a: 'Our Australia-based support team is online Monday to Friday, 9:00-18:00 AEST. Urgent security issues are monitored around the clock.',
  },
  {
    q: 'Am I responsible for my own taxes?',
    a: 'Yes. Any gains or income from your holdings are your responsibility to declare. Our one-click tax reports make that easier, but we cannot give tax advice.',
  },
  {
    q: 'What documents do I need for KYC?',
    a: 'A government-issued photo ID and proof of Australian address, such as a recent utility bill or bank statement. Verification is encrypted and handled in minutes.',
  },
  {
    q: 'Do I need investment experience?',
    a: 'Not at all. Managed vaults are designed for first-timers, and every product page explains its risks in plain English before you invest.',
  },
  {
    q: 'Who manages my portfolio?',
    a: 'Our market-scanning engine flags opportunities and qualified analysts approve them against your risk profile. You always keep the final say.',
  },
  {
    q: 'Is Dominion Valnex regulated?',
    a: 'We operate under ASIC-regulated security standards with regulated custodians and audited controls. Full details are published in our Risk Disclosure.',
  },
  {
    q: 'Can I add funds later?',
    a: 'Yes - you can top up your vault any time by bank transfer or card, or set a recurring plan so it happens automatically.',
  },
];

export const BENEFITS = {
  title: 'Why members stay with Dominion Valnex',
  lead: 'Modern traders choose us for protection, clarity, AI tools and a clean interface.',
  items: [
    {
      icon: 'shield-check',
      title: 'Bank-grade protection',
      text: 'Encrypted from login to withdrawal, with your funds held apart from ours.',
    },
    {
      icon: 'user',
      title: 'Trading that fits you',
      text: 'Risk settings, markets and pace - all shaped around your goals.',
    },
    {
      icon: 'cpu',
      title: 'Smarter AI tools',
      text: 'Analytics that surface what matters instead of burying you in noise.',
    },
    {
      icon: 'zap',
      title: 'Automation that runs all day',
      text: 'Bots keep working around the clock, following rules you set.',
    },
    {
      icon: 'chart',
      title: 'Signals you can act on',
      text: 'Clear, timely alerts for the moves worth your attention.',
    },
    {
      icon: 'devices',
      title: 'An interface that never fights you',
      text: 'Clean screens and simple flows, from first click to daily use.',
    },
  ],
};

export const STRESS_BAND = {
  title: 'Trading without the stress',
  copy: 'Hold Bitcoin, Ethereum and Dogecoin with confidence - our tools handle the noise while you keep the controls.',
  cta: { label: 'Get Started', to: '/sign-up' },
};

export const GLOBAL = {
  title: 'Built to grow worldwide',
  lead: 'Speed, precision and reach - wherever you trade from.',
  items: [
    {
      icon: 'globe',
      title: 'One login, every market',
      text: 'Crypto, forex, stocks and commodities together under one roof.',
    },
    {
      icon: 'zap',
      title: 'Orders that fill fast',
      text: 'Low-latency execution keeps your entries and exits sharp.',
    },
    {
      icon: 'chart',
      title: 'Analytics in real time',
      text: 'Live feeds and indicators update as the market moves.',
    },
  ],
};

export const PAYMENTS = {
  title: 'We accept payments from all over the world',
  methods: ['Visa', 'Mastercard', 'PayPal', 'Bank transfer'],
};

export const ABOUT_SUMMARY = {
  title: 'About the platform',
  lead: 'One international platform, one unified workflow - low-latency performance, layered security and a design built for beginners and advanced users alike.',
  groups: [
    {
      icon: 'globe',
      title: 'Markets',
      items: [
        'Top and emerging crypto assets',
        'Forex with live feeds',
        'Global stocks and equity options',
        'Commodities',
      ],
    },
    {
      icon: 'zap',
      title: 'Performance',
      items: [
        'Fast order processing',
        'Continuous market data',
        'Analytics built in',
        'Manual and automated support',
      ],
    },
    {
      icon: 'shield-check',
      title: 'Security',
      items: [
        'Encrypted communication',
        'Identity verification and multi-layer protocols',
        'Monitored transactions',
        'Dependable global infrastructure',
      ],
    },
  ],
};

export const RATING = {
  stars: 4.7,
  meta: '124 client reviews · 337 ratings',
  quote: 'An intuitive platform with automation built in and real learning resources alongside it.',
};

export const FOOTER = {
  blurb:
    'Dominion Valnex is a digital wealth platform for verified Australian residents. Segregated vaults, cold storage and audited controls - protected at every layer.',
  legal: [
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Terms of Use', to: '/terms-of-use' },
    { label: 'Risk Disclosure', to: '/risk-disclosure' },
  ],
  disclaimer:
    'Trading crypto, forex and CFDs involves high risk and may not suit every investor. You could lose some or all of your deposit. Past performance does not guarantee future results. Dominion Valnex does not provide financial advice. Please read our Disclosure and Terms before trading.',
};

export const CONTACTS = {
  title: 'Talk To A Human',
  lead: 'Questions before you join? Our Australia-based support team is online Monday to Friday, 9:00-18:00 AEST.',
  email: 'support@dominionvalnex-au.com',
  support: 'Mon-Fri 9:00-18:00 AEST',
  security: 'Security issues monitored 24/7',
};
