/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ServiceCategoryId =
  | 'web-development'
  | 'complete-seo'
  | 'keyword-researching'
  | 'guest-posting'
  | 'seo-blogging'
  | 'complete-ai';

export type PricingStructureType =
  | 'fixed'
  | 'starting'
  | 'requirement_based'
  | 'custom_quote';

export type RequestStatusType =
  | 'Draft'
  | 'Submitted'
  | 'Under Review'
  | 'Approved'
  | 'In Progress'
  | 'Modification Requested'
  | 'Cancellation Requested'
  | 'Cancelled'
  | 'Completed';

export interface ServiceCatalogItem {
  id: string;
  serviceId: ServiceCategoryId;
  name: string;
  shortDesc: string;
  pricingType: PricingStructureType;
  priceUsd: number | null;
  deliveryInfo: string;
  additionalRequirements?: string;
}

export interface CountryOption {
  code: string;
  name: string;
  regionNote: string;
  preferredPrimaryCurrency: 'PKR' | 'USD';
  applicableNote: string;
}

export interface ExchangeRateInfo {
  usdToPkr: number;
  lastUpdated: string;
  source: string;
  isLive: boolean;
  isEstimate: boolean;
}

export const VERIFIED_FALLBACK_EXCHANGE_RATE: ExchangeRateInfo = {
  usdToPkr: 278.5,
  lastUpdated: '2026-12-03',
  source: 'Verified Configured Rate (Offline Estimate)',
  isLive: false,
  isEstimate: true
};

export const SUPPORTED_COUNTRIES: CountryOption[] = [
  {
    code: 'PK',
    name: 'Pakistan',
    regionNote: 'Local bank transfer, JazzCash / EasyPaisa, and SadaPay / NayaPay supported.',
    preferredPrimaryCurrency: 'PKR',
    applicableNote: 'Prices displayed in both PKR and USD. Final invoice can settle cleanly in PKR.'
  },
  {
    code: 'IN',
    name: 'India',
    regionNote: 'International remote collaboration across IST time zone.',
    preferredPrimaryCurrency: 'USD',
    applicableNote: 'Billed via international invoice in USD; PKR equivalent shown for catalog transparency.'
  },
  {
    code: 'US',
    name: 'United States',
    regionNote: 'EST / PST async milestone reviews & English documentation.',
    preferredPrimaryCurrency: 'USD',
    applicableNote: 'Standard USD quotation with international wire or freelancer milestone billing.'
  },
  {
    code: 'UK',
    name: 'United Kingdom',
    regionNote: 'GMT / BST overlap for quick sprint walkthroughs.',
    preferredPrimaryCurrency: 'USD',
    applicableNote: 'Quoted in USD & PKR equivalent; UK VAT rules handled per invoice agreement.'
  },
  {
    code: 'CA',
    name: 'Canada',
    regionNote: 'North American business hours overlap & bilingual-ready layouts.',
    preferredPrimaryCurrency: 'USD',
    applicableNote: 'Quoted in USD & PKR equivalent; CAD equivalents available upon custom invoice.'
  },
  {
    code: 'AE',
    name: 'United Arab Emirates',
    regionNote: 'Gulf / Dubai time zone friendly (+1 hr) with RTL/English coordination.',
    preferredPrimaryCurrency: 'USD',
    applicableNote: 'Supports international USD billing or GCC transfer options upon confirmation.'
  },
  {
    code: 'SA',
    name: 'Saudi Arabia',
    regionNote: 'Riyadh / Jeddah friendly support for business & e-commerce sites.',
    preferredPrimaryCurrency: 'USD',
    applicableNote: 'Custom localization (Arabic/English) scoped under Web Development requirements.'
  },
  {
    code: 'AU',
    name: 'Australia',
    regionNote: 'AEST structured handovers and transparent async milestone updates.',
    preferredPrimaryCurrency: 'USD',
    applicableNote: 'Quoted in USD & PKR equivalent for clear budgeting before kickoff.'
  },
  {
    code: 'OTHER',
    name: 'Other Countries',
    regionNote: 'Worldwide remote project delivery in English.',
    preferredPrimaryCurrency: 'USD',
    applicableNote: 'International remote delivery with both USD and PKR pricing shown upfront.'
  }
];

export const SERVICE_CATEGORY_LABELS: Record<ServiceCategoryId, string> = {
  'web-development': 'Web Development',
  'complete-seo': 'Complete SEO',
  'keyword-researching': 'Keyword Researching',
  'guest-posting': 'Guest Posting',
  'seo-blogging': 'SEO Blogging',
  'complete-ai': 'Complete AI'
};

export const SERVICE_CATALOG: ServiceCatalogItem[] = [
  // 1. Web Development
  {
    id: 'wd-landing-page',
    serviceId: 'web-development',
    name: 'Landing Page',
    shortDesc: 'Focused single-page responsive layout structured for clarity and inquiry capture.',
    pricingType: 'fixed',
    priceUsd: 36,
    deliveryInfo: '3–5 business days',
    additionalRequirements: 'Brand headline copy, logo, and preferred contact links.'
  },
  {
    id: 'wd-responsive-design',
    serviceId: 'web-development',
    name: 'Responsive Website Design',
    shortDesc: 'Mobile-first UI/UX layout overhaul tested from 320px phones to 4K desktops.',
    pricingType: 'starting',
    priceUsd: 40,
    deliveryInfo: '4–6 business days',
    additionalRequirements: 'Existing page list or layout references.'
  },
  {
    id: 'wd-frontend',
    serviceId: 'web-development',
    name: 'Frontend Development',
    shortDesc: 'Interactive React, TypeScript, Tailwind CSS, or clean HTML5/JS multi-section frontend.',
    pricingType: 'starting',
    priceUsd: 55,
    deliveryInfo: '5–8 business days',
    additionalRequirements: 'Approved page structure or UI references.'
  },
  {
    id: 'wd-backend',
    serviceId: 'web-development',
    name: 'Backend Development',
    shortDesc: 'Secure PHP, Laravel, or Node.js business logic, forms, authentication & MySQL schemas.',
    pricingType: 'starting',
    priceUsd: 75,
    deliveryInfo: '7–12 business days',
    additionalRequirements: 'Hosting/database specs & required data fields.'
  },
  {
    id: 'wd-speed-opt',
    serviceId: 'web-development',
    name: 'Website Speed Optimization',
    shortDesc: 'Asset compression, blocking-script deferral, and Core Web Vitals front-end cleanup.',
    pricingType: 'fixed',
    priceUsd: 30,
    deliveryInfo: '2–4 business days',
    additionalRequirements: 'Live website URL and hosting/repo access.'
  },
  {
    id: 'wd-redesign',
    serviceId: 'web-development',
    name: 'Website Redesign & Feature Cleanup',
    shortDesc: 'Modernize outdated layout, remove bloated extra options, and simplify navigation.',
    pricingType: 'starting',
    priceUsd: 50,
    deliveryInfo: '5–9 business days',
    additionalRequirements: 'Existing site URL or codebase + list of features to keep/remove.'
  },
  {
    id: 'wd-api-integration',
    serviceId: 'web-development',
    name: 'API Integration',
    shortDesc: 'Connect REST APIs, webhooks, CRM forms, or third-party endpoints cleanly.',
    pricingType: 'requirement_based',
    priceUsd: 45,
    deliveryInfo: '3–7 business days (endpoint dependent)',
    additionalRequirements: 'API provider documentation & sandbox test credentials.'
  },
  {
    id: 'wd-ecommerce',
    serviceId: 'web-development',
    name: 'E-commerce Development',
    shortDesc: 'Complete store catalog, cart flow, checkout webhooks, and inventory admin dashboard.',
    pricingType: 'custom_quote',
    priceUsd: null,
    deliveryInfo: 'Scoped after requirements review',
    additionalRequirements: 'Product count, payment gateway country, and shipping rules required.'
  },

  // 2. Complete SEO
  {
    id: 'seo-technical-audit',
    serviceId: 'complete-seo',
    name: 'Technical SEO Website Audit (30-Point)',
    shortDesc: 'Full crawl, indexing, canonical, redirect, schema, and Core Web Vitals diagnostic report.',
    pricingType: 'fixed',
    priceUsd: 36,
    deliveryInfo: '2–3 business days',
    additionalRequirements: 'Website URL and read-only Google Search Console access (recommended).'
  },
  {
    id: 'seo-onpage',
    serviceId: 'complete-seo',
    name: 'On-Page SEO Optimization (Up to 5 Pages)',
    shortDesc: 'Title tags, meta descriptions, H1–H3 structure, URL cleanup, alt text & internal links.',
    pricingType: 'starting',
    priceUsd: 36,
    deliveryInfo: '3–5 business days',
    additionalRequirements: 'Target URL list and CMS/code access.'
  },
  {
    id: 'seo-crawl-index',
    serviceId: 'complete-seo',
    name: 'Crawling, Indexing & Sitemap/Robots Fix',
    shortDesc: 'Resolve noindex blocks, broken XML sitemaps, robots.txt errors, and canonical loops.',
    pricingType: 'fixed',
    priceUsd: 25,
    deliveryInfo: '2–3 business days',
    additionalRequirements: 'Search Console & server/CMS file access.'
  },
  {
    id: 'seo-cwv',
    serviceId: 'complete-seo',
    name: 'Core Web Vitals & Mobile SEO Tuning',
    shortDesc: 'Improve LCP, INP, and CLS metrics alongside mobile rendering and Schema.org JSON-LD.',
    pricingType: 'starting',
    priceUsd: 45,
    deliveryInfo: '4–6 business days',
    additionalRequirements: 'Live site access or theme source code.'
  },
  {
    id: 'seo-local',
    serviceId: 'complete-seo',
    name: 'Local SEO & Google Business Profile',
    shortDesc: 'Optimize business categories, service descriptions, LocalBusiness schema & NAP consistency.',
    pricingType: 'fixed',
    priceUsd: 35,
    deliveryInfo: '3–5 business days',
    additionalRequirements: 'Business address, phone, service area, and GBP manager invite.'
  },
  {
    id: 'seo-complete-pkg',
    serviceId: 'complete-seo',
    name: 'Complete SEO Foundation Package',
    shortDesc: 'Combined Technical SEO Audit + On-Page Optimization + Schema + Priority Roadmap.',
    pricingType: 'starting',
    priceUsd: 72,
    deliveryInfo: '6–10 business days',
    additionalRequirements: 'Website URL, priority pages, and target region.'
  },
  {
    id: 'seo-offpage-recovery',
    serviceId: 'complete-seo',
    name: 'Backlink Audit & Custom SEO Retainer',
    shortDesc: 'Ongoing monthly monitoring, toxic link disavow review, and competitor benchmarking.',
    pricingType: 'custom_quote',
    priceUsd: null,
    deliveryInfo: 'Monthly / scoped after audit',
    additionalRequirements: 'Site history, traffic logs, and target market competition.'
  },

  // 3. Keyword Researching
  {
    id: 'kw-starter-matrix',
    serviceId: 'keyword-researching',
    name: 'Starter Keyword Research Matrix',
    shortDesc: 'Primary, secondary, and long-tail keywords scored by volume, KD, CPC & buyer intent.',
    pricingType: 'fixed',
    priceUsd: 18,
    deliveryInfo: '2–3 business days',
    additionalRequirements: 'Business niche, services list, and target country/city.'
  },
  {
    id: 'kw-competitor-gap',
    serviceId: 'keyword-researching',
    name: 'Competitor Keyword Gap Analysis (3 Rivals)',
    shortDesc: 'Uncover high-value search queries up to 3 direct competitors target that you miss.',
    pricingType: 'fixed',
    priceUsd: 28,
    deliveryInfo: '3–4 business days',
    additionalRequirements: 'Your website URL + 2 to 3 competitor domains (optional).'
  },
  {
    id: 'kw-clustering',
    serviceId: 'keyword-researching',
    name: 'Search Intent & Topic Clustering Sheet',
    shortDesc: 'Organize keywords into clean pillar-and-spoke page hubs to prevent cannibalization.',
    pricingType: 'fixed',
    priceUsd: 35,
    deliveryInfo: '3–5 business days',
    additionalRequirements: 'Target service categories or content calendar goals.'
  },
  {
    id: 'kw-local',
    serviceId: 'keyword-researching',
    name: 'Local & Commercial Buyer Keyword Map',
    shortDesc: 'City-level and high-CPC transactional terms focused on direct lead generation.',
    pricingType: 'fixed',
    priceUsd: 22,
    deliveryInfo: '2–3 business days',
    additionalRequirements: 'Target cities, regions, and main profit-center services.'
  },
  {
    id: 'kw-enterprise',
    serviceId: 'keyword-researching',
    name: 'Multi-Market Enterprise Keyword Architecture',
    shortDesc: 'Comprehensive multi-language or large catalog keyword research across 100+ clusters.',
    pricingType: 'custom_quote',
    priceUsd: null,
    deliveryInfo: 'Scoped by category count',
    additionalRequirements: 'Full sitemap, product categories, and target countries.'
  },

  // 4. Guest Posting
  {
    id: 'gp-vetting-list',
    serviceId: 'guest-posting',
    name: 'Publisher Research & Quality Vetting Shortlist',
    shortDesc: 'Screened list of niche-relevant candidate sites checked for DR, DA, traffic & spam score.',
    pricingType: 'fixed',
    priceUsd: 25,
    deliveryInfo: '3–4 business days',
    additionalRequirements: 'Target website URL, niche, and minimum quality criteria.'
  },
  {
    id: 'gp-anchor-plan',
    serviceId: 'guest-posting',
    name: 'Anchor Text Strategy & Pitch Planning',
    shortDesc: 'Safe ratio planning (branded, URL, partial match) plus tailored publisher pitch topics.',
    pricingType: 'fixed',
    priceUsd: 20,
    deliveryInfo: '2 business days',
    additionalRequirements: 'Target URLs and existing backlink profile summary (if available).'
  },
  {
    id: 'gp-article-writing',
    serviceId: 'guest-posting',
    name: 'Original Editorial Guest Post Article (1,000+ Words)',
    shortDesc: 'Human-edited, publisher-ready informational article with contextual reference placement.',
    pricingType: 'fixed',
    priceUsd: 30,
    deliveryInfo: '2–4 business days',
    additionalRequirements: 'Target URL, preferred anchor text, and host topic guidelines.'
  },
  {
    id: 'gp-single-placement',
    serviceId: 'guest-posting',
    name: 'Managed Niche Outreach & Single Placement',
    shortDesc: 'Manual publisher outreach, editorial coordination, and verified live placement report.',
    pricingType: 'starting',
    priceUsd: 55,
    deliveryInfo: '7–14 business days (publisher review dependent)',
    additionalRequirements: 'Publisher publication fees (if any) are transparent & approved by you first.'
  },
  {
    id: 'gp-multi-campaign',
    serviceId: 'guest-posting',
    name: 'Custom Multi-Publisher Outreach Campaign',
    shortDesc: 'Ongoing monthly niche outreach, screening, writing, and transparent tracking sheet.',
    pricingType: 'custom_quote',
    priceUsd: null,
    deliveryInfo: 'Scoped by monthly volume & niche',
    additionalRequirements: 'Niche restrictions, monthly budget ceiling, and target pages.'
  },

  // 5. SEO Blogging
  {
    id: 'blog-single-article',
    serviceId: 'seo-blogging',
    name: 'Single SEO Blog Article (1,200+ Words)',
    shortDesc: 'Human-written article with search intent alignment, H1–H3 structure, meta tags & internal links.',
    pricingType: 'fixed',
    priceUsd: 18,
    deliveryInfo: '2–3 business days',
    additionalRequirements: 'Topic or target keyword + audience tone preference.'
  },
  {
    id: 'blog-pack-4',
    serviceId: 'seo-blogging',
    name: 'Monthly 4-Article SEO Blogging Pack',
    shortDesc: '4 structured articles with topic research, clean headings, FAQ blocks & internal link map.',
    pricingType: 'fixed',
    priceUsd: 65,
    deliveryInfo: '7–10 business days',
    additionalRequirements: 'Website URL and core business services to link internally.'
  },
  {
    id: 'blog-strategy-calendar',
    serviceId: 'seo-blogging',
    name: 'Topic Research & 30-Day Content Calendar',
    shortDesc: 'Prioritized content strategy brief with search intent notes, H1–H3 outlines & keywords.',
    pricingType: 'fixed',
    priceUsd: 25,
    deliveryInfo: '3 business days',
    additionalRequirements: 'Business niche and primary customer questions.'
  },
  {
    id: 'blog-basic-portal',
    serviceId: 'seo-blogging',
    name: 'Basic Blogging Website Package',
    shortDesc: 'Clean, mobile-friendly blog portal with structured H1–H3 typography and media support.',
    pricingType: 'fixed',
    priceUsd: 54,
    deliveryInfo: '5–7 business days',
    additionalRequirements: 'Brand name, logo, and initial category structure.'
  },
  {
    id: 'blog-advanced-portal',
    serviceId: 'seo-blogging',
    name: 'Standard / Advanced Blogging Portal',
    shortDesc: 'Custom categorized editorial portal, internal link widgets & optimized reading UX.',
    pricingType: 'starting',
    priceUsd: 90,
    deliveryInfo: '7–12 business days',
    additionalRequirements: 'Custom layout sections and newsletter/CMS requirements.'
  },
  {
    id: 'blog-content-audit',
    serviceId: 'seo-blogging',
    name: 'Existing Blog Refresh & Content Audit',
    shortDesc: 'Review and upgrade outdated articles for readability, H1–H3 headings & search intent.',
    pricingType: 'custom_quote',
    priceUsd: null,
    deliveryInfo: 'Scoped by number of articles',
    additionalRequirements: 'List of existing blog URLs needing updates.'
  },

  // 6. Complete AI
  {
    id: 'ai-posts-10',
    serviceId: 'complete-ai',
    name: 'AI Social Media Posts Pack (10 Posts @ PKR 100/post)',
    shortDesc: '10 custom branded promotional & product graphics sized for IG, FB, or LinkedIn.',
    pricingType: 'fixed',
    priceUsd: 3.6,
    deliveryInfo: '2–3 business days',
    additionalRequirements: 'Brand colors, logo, and key offer text per post.'
  },
  {
    id: 'ai-reels-5',
    serviceId: 'complete-ai',
    name: 'AI Video Reels Pack (5 Reels @ PKR 150/reel)',
    shortDesc: '5 vertical AI promotional reels or animated clips for IG Reels, TikTok & Shorts.',
    pricingType: 'fixed',
    priceUsd: 2.7,
    deliveryInfo: '3–4 business days',
    additionalRequirements: 'Product highlights, preferred style, and short script notes.'
  },
  {
    id: 'ai-product-visuals',
    serviceId: 'complete-ai',
    name: 'AI Product Studio Image Set (6 Visuals)',
    shortDesc: 'Clean studio backdrops, e-commerce scenes, or YouTube thumbnails with human polish.',
    pricingType: 'fixed',
    priceUsd: 18,
    deliveryInfo: '2–4 business days',
    additionalRequirements: 'Reference product photos or scene descriptions.'
  },
  {
    id: 'ai-web-prototype',
    serviceId: 'complete-ai',
    name: 'AI-Assisted Website Prototype & Code Review',
    shortDesc: 'Fast UI prototype refined manually for responsive layout, clean code & usability.',
    pricingType: 'starting',
    priceUsd: 45,
    deliveryInfo: '4–6 business days',
    additionalRequirements: 'Target page sections and functional goals.'
  },
  {
    id: 'ai-chatbot-setup',
    serviceId: 'complete-ai',
    name: 'Business FAQ & Lead-Intake AI Chatbot',
    shortDesc: 'Custom web chat assistant grounded in your service docs to answer questions cleanly.',
    pricingType: 'starting',
    priceUsd: 65,
    deliveryInfo: '5–8 business days',
    additionalRequirements: 'Website platform details & approved FAQ / knowledge documents.'
  },
  {
    id: 'ai-automation-custom',
    serviceId: 'complete-ai',
    name: 'Custom AI Workflow & Productivity Automation',
    shortDesc: 'Tailored intake forms, research pipelines, and API automations built around team workflows.',
    pricingType: 'custom_quote',
    priceUsd: null,
    deliveryInfo: 'Scoped after workflow discovery',
    additionalRequirements: 'Current tools used, API access, and manual steps to automate.'
  }
];

export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

export function formatPkr(usdAmount: number, usdToPkrRate: number): string {
  const pkr = Math.round(usdAmount * usdToPkrRate);
  return `Rs. ${pkr.toLocaleString('en-PK')}`;
}

export interface ServiceRequestHistoryEntry {
  timestamp: string;
  action: string;
  statusAfter: RequestStatusType;
  note: string;
}

export interface PersistedServiceRequest {
  reference: string;
  serviceId: ServiceCategoryId;
  serviceCategoryName: string;
  country: string;
  clientName: string;
  clientEmail: string;
  clientPhone?: string;
  websiteUrl?: string;
  additionalNotes: string;
  selectedItemIds: string[];
  selectedItemsSnapshot: {
    id: string;
    name: string;
    pricingType: PricingStructureType;
    priceUsd: number | null;
  }[];
  confirmedFixedUsd: number;
  estimatedStartingUsd: number;
  totalEstimatedUsd: number;
  totalEstimatedPkr: number;
  customQuoteCount: number;
  exchangeRateUsed: ExchangeRateInfo;
  status: RequestStatusType;
  createdAt: string;
  updatedAt: string;
  history: ServiceRequestHistoryEntry[];
}
