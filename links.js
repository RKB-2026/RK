/* =====================================================================
   LINKS.JS  —  THE ONLY FILE YOU NEED TO EDIT
   ---------------------------------------------------------------------
   HOW TO CHANGE A LINK
   1. Find the line with the site name (example: name:"Mercor").
   2. Replace only the web address inside the quotes after  url:
   3. Click "Commit changes" on GitHub. Site updates in ~1 minute.

   HOW TO ADD A NEW SITE
   - Copy one whole line that starts with  { name:  and ends with  },
   - Paste it right below, then change the name, sub, and url.

   HOW TO REMOVE A SITE
   - Delete that whole line.

   RULES (important)
   - Keep every  "quotes"  and every  comma ,  exactly as they are.
   - Colors look like  #7c5cff  (search "color picker" on Google to pick one).
   ===================================================================== */


/* ---------- 1. TOP OF THE PAGE ---------- */
var SITE = {
  small:   "Welcome back",              // small text above the title (changes with time of day automatically)
  heading: "RK Behera · Command Deck",  // big title
  footer:  "RK Behera · Personal launchpad"
};


/* ---------- 2. MAIN CARDS (centre of the page) ---------- */
var SECTIONS = [

  { title: "Work Platforms", cards: [
    { name:"Mercor",          sub:"Applications", url:"https://work.mercor.com/home?tab=applications", color:"#2dd4bf" },
    { name:"Alignerr",        sub:"Home",         url:"https://app.alignerr.com/home",                 color:"#f59e0b" },
    { name:"Braintrust",      sub:"Talent network", url:"https://app.usebraintrust.com/",              color:"#6366f1" },
    { name:"Crossing Hurdles",sub:"Opportunities", url:"https://www.crossinghurdles.com/",             color:"#ec4899" }
  ]},

  { title: "AI Assistants", cards: [
    { name:"Claude",     sub:"Anthropic",     url:"https://claude.ai/",                 color:"#d97757" },
    { name:"ChatGPT",    sub:"OpenAI",        url:"https://chatgpt.com/",               color:"#10a37f" },
    { name:"Perplexity", sub:"Answer engine", url:"https://www.perplexity.ai/",         color:"#20b8cd" },
    { name:"DeepSeek",   sub:"Chat",          url:"https://chat.deepseek.com/",         color:"#4d6bfe" },
    { name:"Gemini",     sub:"Google",        url:"https://gemini.google.com/",         color:"#4285f4" },
    { name:"Copilot",    sub:"Microsoft",     url:"https://copilot.microsoft.com/",     color:"#0ea5e9" },
    { name:"Grok",       sub:"xAI",           url:"https://grok.com/",                  color:"#9ca3af" }
  ]},

  { title: "Social & Mail", cards: [
    { name:"Facebook", sub:"Social",       url:"https://www.facebook.com/", color:"#1877f2", letter:"f"  },
    { name:"X",        sub:"Social",       url:"https://x.com/",            color:"#9ca3af"               },
    { name:"Reddit",   sub:"Social",       url:"https://www.reddit.com/",   color:"#ea4335"               },
    { name:"LinkedIn", sub:"Professional", url:"https://www.linkedin.com/", color:"#0a66c2", letter:"in" },
    { name:"Gmail",    sub:"Inbox",        url:"https://mail.google.com/",  color:"#ea4335"               }
  ]},

  { title: "My Properties", cards: [
    { name:"InternetAiTools",              sub:"Tool suite",       url:"https://internetaitools.com/",                        color:"#22d3ee", letter:"IA" },
    { name:"US Top Trending News",         sub:"News",             url:"https://ustoptrendingnews.com/",                      color:"#f43f5e", letter:"US" },
    { name:"Trending Breaking News India", sub:"Blog",             url:"https://trendingbreakingnewsindia.blogspot.com/",     color:"#84cc16", letter:"TB" },
    { name:"CashProofDomains",             sub:"Domain portfolio", url:"https://cashproofdomains.com/",                       color:"#eab308", letter:"CP" },
    { name:"PayPrompts",                   sub:"AI prompts",       url:"https://payprompts.blogspot.com/",                    color:"#fb7185", letter:"PP" },
    { name:"PromptBase",                   sub:"Marketplace",      url:"https://promptbase.com/",                             color:"#38bdf8", letter:"Pb" }
  ]}

];


/* ---------- 3. LEFT SIDEBAR LINKS ---------- */
var SIDEBAR = [

  { title: "Google & Publishing", links: [
    { icon:"✉️", name:"Gmail",                 url:"https://mail.google.com/" },
    { icon:"📝", name:"Blogger Dashboard",     url:"https://www.blogger.com/" },
    { icon:"⚙️", name:"Blogger Settings",      url:"https://www.blogger.com/blog/settings" },
    { icon:"🎨", name:"Blogger Theme / HTML",  url:"https://www.blogger.com/blog/themes" },
    { icon:"🔍", name:"Search Console (GSC)",  url:"https://search.google.com/search-console" },
    { icon:"📊", name:"Google Analytics",      url:"https://analytics.google.com/" },
    { icon:"💰", name:"AdSense",               url:"https://www.google.com/adsense/" },
    { icon:"📈", name:"Google Trends",         url:"https://trends.google.com/trends/" },
    { icon:"🗂️", name:"Google Drive",          url:"https://drive.google.com/" },
    { icon:"🅱️", name:"Bing Webmaster",        url:"https://www.bing.com/webmasters" }
  ]},

  { title: "Dev & Domains", links: [
    { icon:"🐙", name:"GitHub",           url:"https://github.com/" },
    { icon:"➕", name:"New Repository",   url:"https://github.com/new" },
    { icon:"🐙", name:"GitHub Edit",           url:"https://github.com/RKB-2026/RK/edit/main/links.js" },
    { icon:"🌐", name:"Namecheap",        url:"https://www.namecheap.com/myaccount/" },
    { icon:"🏷️", name:"GoDaddy Domains",  url:"https://dcc.godaddy.com/domains" },
    { icon:"🖼️", name:"Canva",            url:"https://www.canva.com/" },
    { icon:"📌", name:"Pinterest",        url:"https://www.pinterest.com/" }
  ]},

  { title: "Energy & Markets", links: [
    { icon:"🥇", name:"MCX Gold / Crude (INR)",     url:"https://www.mcxindia.com/market-data/market-watch" },
    { icon:"📉", name:"Nifty / NSE India",          url:"https://www.nseindia.com/" },
    { icon:"🇮🇳", name:"Nifty 50 (Google Finance)", url:"https://www.google.com/finance/quote/NIFTY_50:INDEXNSE" },
    { icon:"⚡", name:"IEX India",                  url:"https://www.iexindia.com/" },
    { icon:"⛏️", name:"Coal India",                 url:"https://www.coalindia.in/" },
    { icon:"🛢️", name:"Commodities (Investing)",    url:"https://www.investing.com/commodities/" },
    { icon:"🌍", name:"Trading Economics",          url:"https://tradingeconomics.com/commodities" },
    { icon:"🎙️", name:"Infollion",                  url:"https://www.infollion.com/" }
  ]}

];


/* ---------- 4. LIVE PRICE BOXES (sidebar bottom, auto-update) ----------
   Add or remove a line. Use TradingView codes.
   Indian exchange codes (NSE / BSE) do NOT show in free widgets.        */
var MARKETS = [
  "TVC:GOLD",        // Gold
  "TVC:SILVER",      // Silver
  "TVC:USOIL",       // WTI Crude
  "TVC:UKOIL",       // Brent Crude
  "FX_IDC:USDINR"    // US Dollar to Indian Rupee
];
