// ═══════════════════════════════════════════
//  WEALTHHQ v5 — Data Layer
//  Updated: April 7, 2026
// ═══════════════════════════════════════════

export const GLOBAL = [
  { t:"VWRP",n:"Vanguard All-World",v:470.66,p:-1.32,c:"ETF",desc:"Tracks FTSE All-World Index. 3,700+ stocks across 49 countries.",sector:"Global" },
  { t:"VUAG",n:"Vanguard S&P 500",v:294.23,p:-2.42,c:"ETF",desc:"Tracks 500 largest US companies. Core US exposure.",sector:"US" },
  { t:"VFEG",n:"Vanguard EM",v:76.07,p:-2.26,c:"ETF",desc:"Emerging market exposure. China, India, Brazil, Taiwan.",sector:"Emerging" },
  { t:"SGLN",n:"iShares Gold",v:221.28,p:1.96,c:"Precious Metals",desc:"Physical gold ETC. Inflation hedge and crisis protection.",sector:"Commodities" },
  { t:"SSLN",n:"iShares Silver",v:114.21,p:-12.01,c:"Precious Metals",desc:"Physical silver ETC. Industrial + monetary metal.",sector:"Commodities" },
  { t:"RGLD",n:"Royal Gold",v:170.96,p:8.34,c:"Precious Metals",desc:"Gold streaming & royalty company. Leveraged gold exposure.",sector:"Mining" },
  { t:"SOFI",n:"SoFi Technologies",v:173.04,p:-7.74,c:"Growth",desc:"Digital financial services. Banking, lending, investing.",sector:"Fintech" },
  { t:"NVDA",n:"NVIDIA",v:210.02,p:-2.27,c:"Growth",desc:"AI chip leader. Data centre GPUs powering the AI revolution.",sector:"Semiconductors" },
  { t:"PLTR",n:"Palantir",v:120.87,p:-6.00,c:"Growth",desc:"AI/data analytics for governments and enterprises.",sector:"AI/Software" },
  { t:"CRWD",n:"CrowdStrike",v:25.99,p:0.43,c:"Growth",desc:"Cloud-native cybersecurity. Endpoint protection leader.",sector:"Cybersecurity" },
  { t:"AAPL",n:"Apple",v:68.59,p:-3.05,c:"Blue Chip",desc:"Consumer tech ecosystem. iPhone, Services, Wearables.",sector:"Tech" },
  { t:"AMZN",n:"Amazon",v:65.75,p:-3.56,c:"Blue Chip",desc:"E-commerce + AWS cloud. Largest cloud provider globally.",sector:"Tech" },
  { t:"GOOGL",n:"Alphabet",v:106.11,p:5.88,c:"Blue Chip",desc:"Search, YouTube, Cloud, Waymo. AI-first company.",sector:"Tech" },
  { t:"MSFT",n:"Microsoft",v:104.88,p:-12.89,c:"Blue Chip",desc:"Enterprise software, Azure cloud, Copilot AI.",sector:"Tech" },
  { t:"META",n:"Meta",v:60.00,p:-15.17,c:"Blue Chip",desc:"Social media + Reality Labs. Facebook, Instagram, WhatsApp.",sector:"Tech" },
  { t:"TSLA",n:"Tesla",v:51.06,p:-21.33,c:"Blue Chip",desc:"Electric vehicles, energy storage, autonomous driving.",sector:"Auto/Energy" },
  { t:"MU",n:"Micron",v:33.55,p:-12.33,c:"Sector",desc:"Memory chips. DRAM and NAND flash for AI servers.",sector:"Semiconductors" },
  { t:"SMH",n:"VanEck Semi",v:31.85,p:-2.06,c:"Sector",desc:"Semiconductor ETF. Broad chip industry exposure.",sector:"Semiconductors" },
  { t:"WTAI",n:"WisdomTree AI",v:18.82,p:-3.39,c:"Sector",desc:"AI-focused ETF. Companies driving AI adoption.",sector:"AI" },
  { t:"AMD",n:"AMD",v:18.01,p:-2.70,c:"Sector",desc:"CPUs and GPUs. Competing with Intel and NVIDIA.",sector:"Semiconductors" },
  { t:"ISPY",n:"L&G Cyber",v:13.16,p:1.23,c:"Sector",desc:"Cybersecurity ETF. ISE Cyber Security Index.",sector:"Cybersecurity" },
  { t:"O",n:"Realty Income",v:9.89,p:-0.90,c:"Sector",desc:"Monthly dividend REIT. 600+ tenants globally.",sector:"Real Estate" },
  { t:"HOOD",n:"Robinhood",v:9.89,p:-51.40,c:"Sector",desc:"Commission-free trading platform. Crypto + stocks.",sector:"Fintech" },
];

export const NGX = [
  { t:"MTNN",n:"MTN Nigeria",v:228000,p:18.41,u:300,pr:760,c:"Telecom",desc:"Largest telco in Africa. 77M+ subscribers in Nigeria." },
  { t:"SEPLAT",n:"Seplat Energy",v:181998,p:0.13,u:20,pr:9099.90,c:"Oil & Gas",desc:"Leading Nigerian E&P company. Dual-listed on LSE." },
  { t:"ZENITH",n:"Zenith Bank",v:128853,p:0.35,u:1251,pr:103,c:"Banking",desc:"Tier-1 Nigerian bank. Strong dividend history." },
  { t:"GTCO",n:"GT Holding Co",v:100000,p:8.38,u:800,pr:125,c:"Banking",desc:"Financial holding company. Banking, payments, pension." },
  { t:"FIDELITY",n:"Fidelity Bank",v:97920,p:-1.29,u:5100,pr:19.20,c:"Banking",desc:"Mid-tier bank with strong retail and SME focus." },
  { t:"NEM",n:"NEM Insurance",v:77836,p:-3.62,u:2440,pr:31.90,c:"Insurance",desc:"Leading non-life insurer. General and special risks." },
  { t:"DANGCEM",n:"Dangote Cement",v:64800,p:-3.00,u:80,pr:810,c:"Industrial",desc:"Africa's largest cement producer. Pan-African operations." },
  { t:"NGXGROUP",n:"NGX Group",v:41650,p:-2.92,u:245,pr:170,c:"Financial",desc:"Operator of the Nigerian Exchange. Market infrastructure." },
  { t:"ARADEL",n:"Aradel Holdings",v:36685,p:0.85,u:29,pr:1265,c:"Oil & Gas",desc:"Upstream oil & gas. Ogbele and Omerelu fields." },
  { t:"PRESCO",n:"Presco",v:31680,p:-5.06,u:16,pr:1980,c:"Agriculture",desc:"Palm oil production. Largest in Nigeria." },
  { t:"JAIZ",n:"Jaiz Bank",v:30800,p:2.61,u:3080,pr:10,c:"Banking",desc:"Nigeria's first non-interest (Islamic) bank." },
  { t:"OKOMU",n:"Okomu Oil Palm",v:28240,p:5.18,u:16,pr:1765,c:"Agriculture",desc:"Palm oil and rubber. Vertically integrated." },
  { t:"LAFARGE",n:"Lafarge Africa",v:15050,p:-5.76,u:70,pr:215,c:"Industrial",desc:"Cement and building materials. Holcim subsidiary." },
  { t:"ETRANZACT",n:"E-Tranzact",v:8200,p:-4.18,u:400,pr:20.50,c:"Fintech",desc:"Payment technology. POS terminals and e-payments." },
];

export const CRYPTO = [
  { t:"BTC",n:"Bitcoin",v:51.17,p:2.34,a:"0.00085979 BTC",desc:"Digital gold. Decentralised store of value." },
  { t:"ETH",n:"Ethereum",v:15.66,p:4.40,a:"0.00858862 ETH",desc:"Smart contract platform. DeFi and NFT backbone." },
  { t:"SOL",n:"Solana",v:4.02,p:0.50,a:"0.05715 SOL",desc:"High-speed blockchain. Low fees, fast transactions." },
];

export const TRIGGERS = [
  { t:"SOFI",ty:"Tranche 2",tg:"$14",s:"waiting" },
  { t:"NVDA",ty:"Tranche 2",tg:"$160",s:"waiting" },
  { t:"PLTR",ty:"Tranche 2",tg:"$125",s:"waiting" },
  { t:"SOFI",ty:"Tranche 3",tg:"$50 · May 4",s:"earnings" },
  { t:"PLTR",ty:"Tranche 3",tg:"$30 · May 11",s:"earnings" },
  { t:"NVDA",ty:"Tranche 3",tg:"$40 · May 20",s:"earnings" },
  { t:"ZENITH",ty:"Tranche 2",tg:"Post-div dip",s:"waiting" },
  { t:"JAIZ",ty:"Tranche 2",tg:"₦8-9",s:"waiting" },
  { t:"SEPLAT",ty:"Add",tg:"₦7.5-8K",s:"watching" },
  { t:"WEMA",ty:"New entry",tg:"₦20-22",s:"watching" },
];

export const CALENDAR = [
  { d:"Sun 8PM",e:"Weekly price check",ty:"recurring" },
  { d:"1st/month",e:"Health check",ty:"recurring" },
  { d:"15th/month",e:"€200 + €50 crypto",ty:"recurring" },
  { d:"Apr 8",e:"MTNN ₦15/share div qualify",ty:"urgent" },
  { d:"Apr 14",e:"Zenith ex-dividend",ty:"urgent" },
  { d:"May 4",e:"SOFI earnings (T3: $50)",ty:"earnings" },
  { d:"May 11",e:"PLTR earnings (T3: $30)",ty:"earnings" },
  { d:"May 15",e:"Seplat dividend qualify",ty:"dividend" },
  { d:"May 20",e:"NVDA earnings (T3: $40)",ty:"earnings" },
  { d:"Jun 30",e:"Half-year review",ty:"review" },
];

export const THESIS = [
  "What does this company do? (One sentence)",
  "FCF/Share — growing or shrinking over 3 years?",
  "Revenue growth — accelerating or decelerating?",
  "Outsider CEO? Contrarian, long-term, skin in game?",
  "Insider buying — cluster buying last 6 months?",
  "What's the bull case MISSING?",
  "Priced for perfection or priced for failure?",
  "Entry target — what gives 3x in 5 years?",
  "Does this beat your existing positions?",
  "Final: BUY / WATCHLIST / SKIP — at what price?",
];

export const HEALTH = [
  "Did any thesis break?","Position >25% of portfolio?","All triggers valid?",
  "FX impact on NGX?","Earnings this month?","Precious metals allocation?",
  "Contributions on track?","Insider buying signals?","NGX beating T-bills (15-20%)?",
  "Crypto DCA on schedule?","Positions to exit?","Emergency fund adequate?",
];

export const RULES_BUILD = [
  "Concentration > diversification at small capital",
  "FCF/Share > P/E — cash can't lie",
  "Entry price determines returns",
  "Every new ticker → thesis prompt first",
  "Feed winners. Stop looking for new names",
  "Did the BUSINESS change or just PRICE?",
  "Buy in tranches, never all at once",
  "Sell only when thesis breaks",
  "Execution > discovery for next 12 months",
  "Dividends matter at €50K+, not now",
];

export const RULES_WEALTH = [
  "Shift concentration → diversification",
  "Dividend income = real strategy",
  "Position sizing > stock picking",
  "Tax optimisation worth it",
  "Rebalance quarterly",
];

export const QUOTES = [
  { q:"The best time to plant a tree was 20 years ago. The second best time is now.", a:"African Proverb" },
  { q:"Small small catch monkey.", a:"Nigerian Proverb" },
  { q:"₦10,000 monthly at 20% becomes ₦9.5M in 10 years. The math doesn't lie.", a:"WealthHQ" },
  { q:"Consistency is the compound interest of effort.", a:"WealthHQ" },
  { q:"Your grandchildren's wealth starts with today's ₦5,000.", a:"WealthHQ" },
  { q:"Oju ti ri owo, ko le da'hun mo. Eyes that have seen money cannot be silenced.", a:"Yoruba Proverb" },
  { q:"A river that forgets its source will dry up.", a:"Igbo Proverb" },
  { q:"If you want to go fast, go alone. If you want to go far, go together.", a:"African Proverb" },
];

export const DISCOVER = [
  { emoji:"📊", title:"How to Read a Stock Chart", desc:"Understanding candlesticks, volume, and support levels in 5 minutes.", tag:"Beginner", cat:"learn" },
  { emoji:"🧮", title:"The Power of Compound Interest", desc:"Why Einstein called it the eighth wonder of the world.", tag:"Essential", cat:"learn" },
  { emoji:"🇳🇬", title:"Investing on the NGX: A Beginner's Guide", desc:"How to open a CSCS account, pick a broker, and buy your first shares.", tag:"Nigeria", cat:"learn" },
  { emoji:"🌍", title:"Building a Global Portfolio from Africa", desc:"How diaspora investors can access US, EU, and Asian markets.", tag:"Diaspora", cat:"learn" },
  { emoji:"₿", title:"Crypto DCA: The Boring Strategy That Works", desc:"Why buying €50/month beats trying to time the market.", tag:"Crypto", cat:"learn" },
  { emoji:"🛡️", title:"What Is FCF/Share and Why It Matters", desc:"The one metric that separates real companies from hype.", tag:"Advanced", cat:"learn" },
  { emoji:"⚡", title:"The 10-Step Thesis Test", desc:"Never buy a stock without running it through this framework.", tag:"Framework", cat:"tools" },
  { emoji:"🎯", title:"Entry Price = Returns", desc:"Cisco grew 4x in 20 years. Stock went nowhere. Here's why.", tag:"Lesson", cat:"learn" },
  { emoji:"📈", title:"Instance 1: Cheap → Explosive", desc:"PLTR $6 → $180. How to spot undervalued businesses.", tag:"Pattern", cat:"learn" },
  { emoji:"💎", title:"Instance 2: Bleed → Recovery", desc:"NVDA -66% → +800%. Why holding through pain is the edge.", tag:"Pattern", cat:"learn" },
  { emoji:"🏦", title:"NGX vs T-Bills: When Stocks Win", desc:"Your NGX growth must beat 15-20% T-bill rates. Here's how to check.", tag:"Nigeria", cat:"learn" },
  { emoji:"🔄", title:"Savings Plan Strategy", desc:"Set up automated monthly investing and never think about timing again.", tag:"Strategy", cat:"tools" },
];

export const PIE = [
  { t:"VWRP",w:30 },{ t:"SOFI",w:20 },{ t:"NVDA",w:15 },
  { t:"SGLN",w:10 },{ t:"PLTR",w:10 },{ t:"VFEG",w:10 },{ t:"CRWD",w:5 },
];

export const CATS = {
  ETF:"#3b82f6","Precious Metals":"#eab308",Growth:"#a855f7","Blue Chip":"#22c55e",
  Sector:"#64748b",Banking:"#3b82f6","Oil & Gas":"#f97316",Telecom:"#06b6d4",
  Insurance:"#8b5cf6",Industrial:"#6b7280",Financial:"#10b981",Agriculture:"#84cc16",Fintech:"#ec4899"
};

export const FX = 0.00055;

// ─── Utils ───
export const fe = n => "€" + n.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});
export const fn = n => "₦" + n.toLocaleString(undefined,{minimumFractionDigits:0});
export const fk = (n,c="€") => {
  if(Math.abs(n)>=1e6) return c+(n/1e6).toFixed(1)+"M";
  if(Math.abs(n)>=1e3) return c+(n/1e3).toFixed(1)+"K";
  return c+n.toFixed(2);
};
export const grp = (a,k) => {const m={};a.forEach(x=>{if(!m[x[k]])m[x[k]]=[];m[x[k]].push(x)});return m};
export const compound = (m,y,r) => {let t=0;for(let i=0;i<y*12;i++)t=(t+m)*(1+r/12);return t};

// ─── Storage ───
export const load = (k,fallback) => {try{const d=localStorage.getItem(k);return d?JSON.parse(d):fallback}catch(e){return fallback}};
export const save = (k,v) => {try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
export const loadStr = (k,fallback) => {try{return localStorage.getItem(k)||fallback}catch(e){return fallback}};
export const saveStr = (k,v) => {try{localStorage.setItem(k,v)}catch(e){}};
