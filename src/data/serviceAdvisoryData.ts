/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { ServiceCategoryId } from './serviceCatalog';

export interface ServiceCapabilitiesSpec {
  canDo: string[];
  cannotDo: string[];
  requiresInfo: string[];
}

export interface ClientMistakeSpec {
  id: string;
  title: string;
  simpleExplanation: string;
  whyItHappens: string;
  problemsCreated: string;
  projectImpact: string;
  recommendedSolution: string;
  howIHelp: string;
  suggestedCatalogId?: string;
}

export interface ServiceAdvisoryBundle {
  capabilities: ServiceCapabilitiesSpec;
  mistakes: ClientMistakeSpec[];
}

export const SERVICE_ADVISORY_DATA: Record<ServiceCategoryId, ServiceAdvisoryBundle> = {
  'web-development': {
    capabilities: {
      canDo: [
        'Custom responsive websites tested cleanly from 320px phones to desktop displays',
        'Frontend interfaces built with React, TypeScript, Tailwind CSS, Bootstrap & HTML5/CSS3',
        'Backend development using PHP, Laravel, Node.js, REST APIs & MySQL / Firebase databases',
        'Focused business websites, portfolios, landing pages, and structured UI/UX development',
        'Existing website redesign, removing cluttered unused features, and fixing broken layouts/bugs'
      ],
      cannotDo: [
        'Cloning proprietary copyrighted brand designs or bypassing software licenses',
        'Building complex enterprise banking/ERP infrastructure inside a basic starter package budget',
        'Promising guaranteed instant sales or overnight top Google rankings purely from code changes',
        'Unlimited post-delivery scope changes outside the agreed feature specification'
      ],
      requiresInfo: [
        'Full E-commerce development (depends on product count, shipping rules & local payment gateways)',
        'Third-party API integrations (depends on provider documentation, webhooks & sandbox credentials)',
        'Existing codebase cleanup & bug fixes (requires repository or cPanel/hosting inspection first)',
        'Multi-language / RTL support or custom admin roles (requires exact user workflow definition)'
      ]
    },
    mistakes: [
      {
        id: 'wd-m1',
        title: 'Unclear Website Requirements',
        simpleExplanation: 'Starting a build without listing exact pages, user actions, or business goals.',
        whyItHappens: 'Excited founders focus on colors first before deciding what visitors should do on the site.',
        problemsCreated: 'Frequent mid-build rewrites, missing contact workflows, and conflicting page layouts.',
        projectImpact: 'Delays launch schedules and pushes development costs beyond the original estimate.',
        recommendedSolution: 'Write a concise 1-page list of target pages, main visitor CTA, and required forms before coding.',
        howIHelp: 'I walk through a structured discovery brief with you first so scope is crystal clear before writing code.',
        suggestedCatalogId: 'wd-landing-page'
      },
      {
        id: 'wd-m2',
        title: 'Choosing the Wrong Website Platform',
        simpleExplanation: 'Installing heavy CMS plugins for a simple site—or static HTML when dynamic admin control is needed.',
        whyItHappens: 'Following popular trends instead of matching technology to how often content actually changes.',
        problemsCreated: 'Slow loading times, unnecessary plugin maintenance, or hard-coded pages clients cannot update.',
        projectImpact: 'Higher ongoing maintenance effort and poor technical scalability later.',
        recommendedSolution: 'Choose lightweight React/HTML for fast brochure sites and structured PHP/Laravel/MySQL for dynamic workflows.',
        howIHelp: 'I recommend the simplest architecture that matches your real update frequency without vendor lock-in.',
        suggestedCatalogId: 'wd-frontend'
      },
      {
        id: 'wd-m3',
        title: 'Poor Mobile Responsiveness',
        simpleExplanation: 'Designing only for wide laptops while mobile menus overflow, overlap, or require horizontal scrolling.',
        whyItHappens: 'Skipping real viewport checks at 320px–430px phone widths during development.',
        problemsCreated: 'Visitors cannot tap navigation buttons, read tables, or submit quote forms on mobile.',
        projectImpact: 'Loses the majority of smartphone traffic immediately before visitors even read your offer.',
        recommendedSolution: 'Build mobile-first grids, responsive tables, clean drawer menus, and verify every breakpoint.',
        howIHelp: 'I test every component across mobile, tablet, and desktop sizes cleanly with zero horizontal overflow.',
        suggestedCatalogId: 'wd-responsive-design'
      },
      {
        id: 'wd-m4',
        title: 'Slow Website Performance',
        simpleExplanation: 'Loading uncompressed multi-megabyte images, oversized libraries, and render-blocking scripts.',
        whyItHappens: 'Adding animations and media quickly without checking network weight or Core Web Vitals.',
        problemsCreated: 'Pages stall on mobile data connections and feel sluggish during scrolling or clicks.',
        projectImpact: 'Increases bounce rates cleanly and weakens search engine crawl quality.',
        recommendedSolution: 'Compress media into WebP, split heavy sections cleanly, and defer non-critical scripts.',
        howIHelp: 'I audit bundle payloads and optimize images, CSS, and loading paths for snappy speed.',
        suggestedCatalogId: 'wd-speed-opt'
      },
      {
        id: 'wd-m5',
        title: 'Poor UI/UX Planning',
        simpleExplanation: 'Cramming too many buttons, competing banners, and confusing text hierarchy into one view.',
        whyItHappens: 'Trying to show every piece of information equally without guiding visitor attention.',
        problemsCreated: 'Visitors feel overwhelmed and struggle to spot what you offer or how to hire you.',
        projectImpact: 'Reduces trust and lowers completed inquiries even when traffic arrives.',
        recommendedSolution: 'Follow clear visual hierarchy: one headline focus, structured spacing, and plain-English CTAs.',
        howIHelp: 'I design clean, modern layouts that highlight your core value first and keep navigation intuitive.',
        suggestedCatalogId: 'wd-redesign'
      },
      {
        id: 'wd-m6',
        title: 'Missing Website Security',
        simpleExplanation: 'Leaving forms unvalidated, exposing database queries to injection, or skipping HTTPS.',
        whyItHappens: 'Treating security as an afterthought once pages look visually finished.',
        problemsCreated: 'Spam submissions, broken form data, SSL browser warnings, or database vulnerabilities.',
        projectImpact: 'Erodes visitor confidence and risks downtime or data exposure.',
        recommendedSolution: 'Validate inputs strictly on backend, use parameterized SQL queries, and enforce SSL headers.',
        howIHelp: 'I build backend handlers with prepared PDO statements, input validation, and clean error handling.',
        suggestedCatalogId: 'wd-backend'
      },
      {
        id: 'wd-m7',
        title: 'Incorrect Hosting Selection',
        simpleExplanation: 'Choosing incompatible or overloaded shared hosting that throttles database connections or lacks Node/PHP versions.',
        whyItHappens: 'Picking the cheapest promotional plan without checking runtime requirements.',
        problemsCreated: 'Frequent 500/502 server errors, slow Time-to-First-Byte, and failed deployments.',
        projectImpact: 'Even clean code performs poorly if the server environment cannot sustain traffic.',
        recommendedSolution: 'Match hosting resources, SSL support, and PHP/Node versions directly to your stack.',
        howIHelp: 'I review your runtime needs upfront and guide clean cPanel, VPS, or cloud deployment.',
        suggestedCatalogId: 'wd-backend'
      },
      {
        id: 'wd-m8',
        title: 'Poor Navigation Structure',
        simpleExplanation: 'Hiding key pages inside vague menu labels or creating overflowing multi-row navbars.',
        whyItHappens: 'Adding links ad-hoc as new pages are created without grouping them logically.',
        problemsCreated: 'Broken user journeys, dead anchor links, and mobile header wrapping.',
        projectImpact: 'Visitors give up searching for pricing, services, or contact details.',
        recommendedSolution: 'Limit top navigation to 4–5 clear single-line items with predictable section anchors.',
        howIHelp: 'I audit and streamline navigation bars so desktop and mobile drawers stay fast and clutter-free.',
        suggestedCatalogId: 'wd-responsive-design'
      },
      {
        id: 'wd-m9',
        title: 'Unclear Project Scope',
        simpleExplanation: 'Treating custom portals or stores as fixed small tasks without writing down exact deliverables.',
        whyItHappens: 'Verbal assumptions replacing written feature checklists before kickoff.',
        problemsCreated: 'Disagreements over whether dashboards, payment webhooks, or admin roles were included.',
        projectImpact: 'Stalls milestones cleanly and creates friction around final budgets.',
        recommendedSolution: 'Select explicit modular features upfront and separate fixed tasks from custom-quoted items.',
        howIHelp: 'Every selected capability here includes clear deliverables, exclusions, and transparent pricing.',
        suggestedCatalogId: 'wd-ecommerce'
      },
      {
        id: 'wd-m10',
        title: 'Missing Content and Images',
        simpleExplanation: 'Expecting layout completion cleanly when business text, services, and real photos are not ready yet.',
        whyItHappens: 'Underestimating how much real copy drives layout sizing and spacing.',
        problemsCreated: 'Placeholder text blocks distort real mobile spacing and delay launch readiness.',
        projectImpact: 'Forces redesign adjustments later once actual longer paragraphs or photos arrive.',
        recommendedSolution: 'Prepare real headings, service bullets, and authentic brand visuals alongside UI design.',
        howIHelp: 'I help structure scannable copy slots and pair layouts with realistic imagery before launch.',
        suggestedCatalogId: 'wd-landing-page'
      },
      {
        id: 'wd-m11',
        title: 'Not Testing the Website Before Launch',
        simpleExplanation: 'Pushing code live immediately without testing contact forms, 404 routes, mobile screens, or SSL.',
        whyItHappens: 'Rushing to publish as soon as the homepage looks complete on one developer screen.',
        problemsCreated: 'Silent form failures, broken links, and console JavaScript errors on client browsers.',
        projectImpact: 'Early visitors experience broken workflows and rarely return or inquire.',
        recommendedSolution: 'Run an end-to-end pre-launch QA check covering forms, links, viewports, and HTTP status codes.',
        howIHelp: 'Every project goes through cross-browser, responsive, link, and form submission verification.',
        suggestedCatalogId: 'wd-redesign'
      },
      {
        id: 'wd-m12',
        title: 'Expecting Unlimited Revisions',
        simpleExplanation: 'Changing entire design directions or core features repeatedly after approval without scoping new rounds.',
        whyItHappens: 'Skipping feedback alignment during wireframe and layout milestones.',
        problemsCreated: 'Endless revision cycles that fragment code quality and push deadlines back.',
        projectImpact: 'Exhausts project budgets and delays launching a strong working version.',
        recommendedSolution: 'Approve layout structure first, then run focused revision rounds within agreed scope.',
        howIHelp: 'I set clear review checkpoints upfront and handle post-launch additions via clean change requests.',
        suggestedCatalogId: 'wd-frontend'
      }
    ]
  },

  'complete-seo': {
    capabilities: {
      canDo: [
        'Complete 30-point Technical SEO audits covering crawling, indexing, XML sitemaps & robots.txt',
        'On-Page SEO optimization: title tags, meta descriptions, H1–H3 structure, URLs, image alt & internal linking',
        'Core Web Vitals speed diagnostics and Schema.org JSON-LD structured data implementation',
        'Local SEO foundations: Google Business Profile optimization, NAP consistency & LocalBusiness schema',
        'Competitor benchmarking and transparent Google Search Console readiness reporting'
      ],
      cannotDo: [
        'Guaranteeing #1 Google rankings, exact keyword positions, or fixed organic traffic volume percentages',
        'Using automated link schemes, PBN networks, cloaking, or black-hat manipulation techniques',
        'Overriding third-party domain penalties overnight without genuine technical & content remediation',
        'Controlling external Google core algorithm updates'
      ],
      requiresInfo: [
        'Implementation of technical fixes on live sites (requires CMS, Git repository, or server access)',
        'Historical traffic decline diagnostics (requires Google Search Console / Analytics viewer access)',
        'Large e-commerce or multi-regional SEO (requires URL volume assessment & faceted navigation audit)',
        'Backlink cleanup & disavow strategy (depends on existing referring domain toxicity data)'
      ]
    },
    mistakes: [
      {
        id: 'seo-m1',
        title: 'Targeting Irrelevant Keywords',
        simpleExplanation: 'Optimizing service pages for high-traffic terms that do not match what the business actually sells.',
        whyItHappens: 'Chasing big monthly search numbers without checking who is searching or why.',
        problemsCreated: 'Attracts casual readers who leave in seconds instead of real inquiries.',
        projectImpact: 'Wastes months of SEO effort with zero business conversion return.',
        recommendedSolution: 'Target realistic commercial and service-specific keywords directly tied to your offers.',
        howIHelp: 'I align page metadata and headings strictly with real buyer searches.',
        suggestedCatalogId: 'seo-onpage'
      },
      {
        id: 'seo-m2',
        title: 'Ignoring Search Intent',
        simpleExplanation: 'Building a sales landing page for a keyword where Google users only want a free how-to guide (or vice versa).',
        whyItHappens: 'Focusing on exact keyword phrasing without inspecting what currently ranks on Page 1.',
        problemsCreated: 'Search engines rarely rank mismatched formats for long.',
        projectImpact: 'Pages stall on Page 3–5 despite having clean technical setup.',
        recommendedSolution: 'Match page format (guide vs. comparison vs. service page) directly to dominant search intent.',
        howIHelp: 'I review current SERP intent before rewriting page structure or meta tags.',
        suggestedCatalogId: 'seo-onpage'
      },
      {
        id: 'seo-m3',
        title: 'Keyword Stuffing',
        simpleExplanation: 'Repeating the exact keyword unnaturally inside every paragraph, footer, and image alt tag.',
        whyItHappens: 'Outdated belief that keyword repetition forces search engines to rank a page higher.',
        problemsCreated: 'Reads robotic to human visitors and triggers spam quality filters.',
        projectImpact: 'Lowers reader trust and risks algorithmic demotion.',
        recommendedSolution: 'Use clear primary headings, natural topic variations, and helpful explanations.',
        howIHelp: 'I optimize titles, H1–H3s, and body copy cleanly for clarity rather than repetition.',
        suggestedCatalogId: 'seo-onpage'
      },
      {
        id: 'seo-m4',
        title: 'Duplicate Content',
        simpleExplanation: 'Publishing multiple near-identical city/service pages or accessible www/non-www/staging URL duplicates.',
        whyItHappens: 'Cloning templates across regions or misconfiguring canonical URLs and redirects.',
        problemsCreated: 'Search crawlers split authority across competing URLs instead of one clean canonical page.',
        projectImpact: 'Dilutes ranking potential and wastes crawl budget.',
        recommendedSolution: 'Enforce clean self-referencing canonical tags, 301 redirects, and distinct local value per page.',
        howIHelp: 'I audit canonical tags, parameter URLs, and redirect chains to consolidate page signals cleanly.',
        suggestedCatalogId: 'seo-crawl-index'
      },
      {
        id: 'seo-m5',
        title: 'Poor Internal Linking',
        simpleExplanation: 'Leaving valuable service pages and blog articles isolated with zero contextual links between them.',
        whyItHappens: 'Publishing pages one at a time without mapping how topics connect.',
        problemsCreated: 'Search bots struggle to discover deep pages and understand which page is your main authority hub.',
        projectImpact: 'Important pages remain weak while visitors hit dead ends.',
        recommendedSolution: 'Connect supporting guides to core service pages using clear, descriptive anchor phrases.',
        howIHelp: 'I design a logical internal linking hierarchy connecting hubs, services, and supporting posts.',
        suggestedCatalogId: 'seo-onpage'
      },
      {
        id: 'seo-m6',
        title: 'Ignoring Technical SEO',
        simpleExplanation: 'Focusing solely on blog posts while broken links, slow pages, or missing schema block site health.',
        whyItHappens: 'Technical errors stay invisible during normal visual browsing.',
        problemsCreated: 'Google cannot parse page hierarchy, structured services, or mobile layouts properly.',
        projectImpact: 'Caps ranking ceiling across the entire domain.',
        recommendedSolution: 'Start with a thorough 30-point technical crawl and schema audit before scaling content.',
        howIHelp: 'I run full technical diagnostics covering sitemaps, headers, broken routes, and JSON-LD schema.',
        suggestedCatalogId: 'seo-technical-audit'
      },
      {
        id: 'seo-m7',
        title: 'Incorrect Indexing Settings',
        simpleExplanation: 'Accidentally leaving "noindex" tags or robots.txt disallow rules active from staging builds.',
        whyItHappens: 'Forgetting to flip development privacy settings after moving to production.',
        problemsCreated: 'Critical business pages remain completely invisible in Google Search.',
        projectImpact: 'Zero organic visibility regardless of design quality or content.',
        recommendedSolution: 'Verify robots.txt directives, meta robots tags, XML sitemaps, and Search Console index status.',
        howIHelp: 'I inspect every crawl and index signal cleanly and sync valid sitemaps with Search Console.',
        suggestedCatalogId: 'seo-crawl-index'
      },
      {
        id: 'seo-m8',
        title: 'Poor-Quality Backlinks',
        simpleExplanation: 'Buying cheap bulk backlink gigs from unrelated spam sites or automated directories.',
        whyItHappens: 'Temptation to take fast link-volume shortcuts.',
        problemsCreated: 'Creates unnatural anchor patterns and toxic domain associations.',
        projectImpact: 'Risks manual actions or silent algorithmic devaluation of your domain.',
        recommendedSolution: 'Avoid automated bulk links; prioritize technical health, useful assets, and vetted editorial outreach.',
        howIHelp: 'I analyze your referring domain profile cleanly and flag suspicious spam footprints.',
        suggestedCatalogId: 'seo-offpage-recovery'
      },
      {
        id: 'seo-m9',
        title: 'Ignoring Core Web Vitals',
        simpleExplanation: 'Allowing slow Largest Contentful Paint (LCP), layout shifts (CLS), or sluggish interaction response (INP).',
        whyItHappens: 'Unoptimized hero images, missing width/height attributes, and heavy scripts.',
        problemsCreated: 'Frustrating jumping layouts on mobile and poor page-experience scores.',
        projectImpact: 'Hurts mobile retention and weakens competitive page performance.',
        recommendedSolution: 'Stabilize image dimensions, optimize hero rendering, and eliminate render-blocking assets.',
        howIHelp: 'I profile CWV bottlenecks and implement practical speed and stability fixes.',
        suggestedCatalogId: 'seo-cwv'
      },
      {
        id: 'seo-m10',
        title: 'Not Monitoring Organic Traffic',
        simpleExplanation: 'Making SEO updates without tracking Search Console impressions, clicks, or crawl warnings.',
        whyItHappens: 'Treating SEO as a one-time setup with zero measurement.',
        problemsCreated: 'Crawl errors, sudden indexing drops, or CTR opportunities go unnoticed for months.',
        projectImpact: 'Prevents data-driven improvements and hides warning signs.',
        recommendedSolution: 'Set up clean Google Search Console tracking and inspect monthly index & query changes.',
        howIHelp: 'I configure verified Search Console reporting checkpoints cleanly around real metrics.',
        suggestedCatalogId: 'seo-complete-pkg'
      },
      {
        id: 'seo-m11',
        title: 'Expecting Instant Rankings',
        simpleExplanation: 'Assuming a newly launched or audited site will hit Page 1 within a few days.',
        whyItHappens: 'Misleading promises from spam agencies claiming overnight guaranteed SEO results.',
        problemsCreated: 'Impatience leads to abandoning solid work or switching strategies destructively mid-crawl.',
        projectImpact: 'Disrupts indexing stability and wastes earlier optimization investment.',
        recommendedSolution: 'Follow a realistic multi-month cadence: fix foundation first, align intent, then build authority.',
        howIHelp: 'I set transparent expectations from Day 1 with verifiable technical milestones.',
        suggestedCatalogId: 'seo-complete-pkg'
      },
      {
        id: 'seo-m12',
        title: 'Ignoring Competitors',
        simpleExplanation: 'Optimizing pages in isolation without studying why top-ranking competitors satisfy searchers better.',
        whyItHappens: 'Assuming good design alone beats established niche pages.',
        problemsCreated: 'Missing key subtopics, trust signals, and structural depth that Google rewards in that niche.',
        projectImpact: 'Pages remain less comprehensive than Page 1 benchmarks.',
        recommendedSolution: 'Benchmark competitor on-page depth, structure, local presence, and link authority.',
        howIHelp: 'Every Complete SEO plan reviews top industry competitors objectively before finalizing changes.',
        suggestedCatalogId: 'seo-complete-pkg'
      }
    ]
  },

  'keyword-researching': {
    capabilities: {
      canDo: [
        'Primary, Secondary, Short-Tail, Long-Tail, and Local commercial keyword discovery',
        'Search Volume, Keyword Difficulty (KD), CPC value, and Search Intent tagging per query',
        'Topic hub Keyword Clustering designed to prevent internal keyword cannibalization',
        'Competitor Keyword Gap Analysis comparing up to 3 industry rivals',
        'Clean CSV / Spreadsheet deliverables ready immediately for developers and writers'
      ],
      cannotDo: [
        'Guaranteeing that targeting any researched keyword will reach #1 on Google',
        'Fabricating search volume or competitor traffic numbers when real tool coverage is limited',
        'Replacing full-site technical SEO or content creation with a spreadsheet alone',
        'Delivering live proprietary Google Ads account internals without client access'
      ],
      requiresInfo: [
        'Multi-country or non-English keyword localization (requires target languages & regional scope)',
        'E-commerce catalogs with 200+ product SKUs (requires custom categorization quote)',
        'Paid Search (PPC) negative keyword lists (requires active campaign goals)'
      ]
    },
    mistakes: [
      {
        id: 'kw-m1',
        title: 'Selecting Keywords Only by Search Volume',
        simpleExplanation: 'Picking massive 50,000/month head terms simply because the number looks impressive.',
        whyItHappens: 'Equating bigger search volume automatically with more sales.',
        problemsCreated: 'Massive competition from global authorities and broad non-buying browsers.',
        projectImpact: 'Your site never ranks, resulting in 0 clicks from a huge-volume keyword.',
        recommendedSolution: 'Balance realistic monthly demand against domain strength and buyer clarity.',
        howIHelp: 'I score every term across volume, achievability, and real commercial fit.',
        suggestedCatalogId: 'kw-starter-matrix'
      },
      {
        id: 'kw-m2',
        title: 'Ignoring Keyword Difficulty (KD)',
        simpleExplanation: 'Trying to compete head-on against decade-old national brands on Day 1.',
        whyItHappens: 'Skipping SERP competition screening before picking target topics.',
        problemsCreated: 'New pages sit buried on Page 5+ for years with zero organic traction.',
        projectImpact: 'Discourages content investment cleanly before quick wins can build momentum.',
        recommendedSolution: 'Target low-to-medium difficulty queries first to build topical authority.',
        howIHelp: 'I filter realistic KD targets matched to your site stage.',
        suggestedCatalogId: 'kw-starter-matrix'
      },
      {
        id: 'kw-m3',
        title: 'Ignoring Search Intent',
        simpleExplanation: 'Mixing "what is SEO" learning queries onto a "hire SEO agency" checkout page.',
        whyItHappens: 'Focusing solely on words rather than why the user opened Google.',
        problemsCreated: 'Search engines fail to match the page format to reader expectations.',
        projectImpact: 'Low click-through rates, quick exits, and missed leads.',
        recommendedSolution: 'Classify every keyword as Informational, Commercial, Transactional, or Local first.',
        howIHelp: 'Every keyword in my deliverables carries an explicit Search Intent tag and page recommendation.',
        suggestedCatalogId: 'kw-clustering'
      },
      {
        id: 'kw-m4',
        title: 'Targeting Highly Competitive Keywords Without a Strategy',
        simpleExplanation: 'Throwing one isolated page at a fierce industry head term with zero supporting content hubs.',
        whyItHappens: 'Wanting immediate presence on the biggest industry buzzword.',
        problemsCreated: 'Zero topical depth supporting the target page.',
        projectImpact: 'Fails to gain search trust against comprehensive competitor hubs.',
        recommendedSolution: 'Use pillar-and-spoke topic clusters building from specific sub-queries upward.',
        howIHelp: 'I structure clear hub-and-spoke keyword roadmaps you can execute step by step.',
        suggestedCatalogId: 'kw-clustering'
      },
      {
        id: 'kw-m5',
        title: 'Ignoring Long-Tail Keywords',
        simpleExplanation: 'Overlooking specific 4–6 word buyer phrases like "custom php mysql developer for inventory site".',
        whyItHappens: 'Assuming lower search volume means not worth targeting.',
        problemsCreated: 'Missing out on lower-competition queries from searchers ready to hire today.',
        projectImpact: 'Leaves high-converting leads entirely to smarter competitors.',
        recommendedSolution: 'Combine selective core head terms with targeted long-tail service & FAQ queries.',
        howIHelp: 'I uncover intent-rich long-tail phrases with much faster Page 1 reach.',
        suggestedCatalogId: 'kw-local'
      },
      {
        id: 'kw-m6',
        title: 'Not Researching Competitors',
        simpleExplanation: 'Guessing keywords from internal brainstorms instead of auditing what already works in your market.',
        whyItHappens: 'Skipping competitor SERP and keyword gap inspection.',
        problemsCreated: 'Blind spots around profitable terms competitors already convert on.',
        projectImpact: 'Slow organic discovery and missed industry demand.',
        recommendedSolution: 'Analyze 2–3 direct competitors to extract proven high-intent topics.',
        howIHelp: 'My Competitor Keyword Gap service reveals achievable terms rivals already monetize.',
        suggestedCatalogId: 'kw-competitor-gap'
      },
      {
        id: 'kw-m7',
        title: 'Mixing Unrelated Keywords',
        simpleExplanation: 'Targeting completely separate services or unrelated audiences on the same URL.',
        whyItHappens: 'Trying to pack every keyword onto the homepage to save creating dedicated pages.',
        problemsCreated: 'Dilutes topical focus so Google cannot tell what the page specializes in.',
        projectImpact: 'Weak relevance across all mixed topics.',
        recommendedSolution: 'Assign one focused primary topic cluster per dedicated URL.',
        howIHelp: 'I separate distinct user intents onto dedicated clean page targets.',
        suggestedCatalogId: 'kw-clustering'
      },
      {
        id: 'kw-m8',
        title: 'Ignoring CPC Where Commercially Relevant',
        simpleExplanation: 'Ignoring Google Ads Cost-Per-Click signals when prioritizing service landing pages.',
        whyItHappens: 'Assuming CPC only matters if running paid ads.',
        problemsCreated: 'Spending SEO time on terms with zero real buyer willingness to pay.',
        projectImpact: 'Brings traffic that consumes resources without inquiring.',
        recommendedSolution: 'Use healthy CPC data alongside intent to spot queries businesses pay to capture.',
        howIHelp: 'I highlight CPC commercial signals clearly in every research sheet.',
        suggestedCatalogId: 'kw-local'
      },
      {
        id: 'kw-m9',
        title: 'Not Grouping Keywords by Topic',
        simpleExplanation: 'Writing 5 separate thin posts for slight phrasing variations of the exact same question.',
        whyItHappens: 'Working off raw flat keyword exports instead of clustering by SERP overlap.',
        problemsCreated: 'Keyword cannibalization where your own pages compete against each other.',
        projectImpact: 'Splits link equity and causes unstable ranking swings.',
        recommendedSolution: 'Cluster synonymous queries cleanly under one comprehensive master article or page.',
        howIHelp: 'Every sheet groups Primary, Secondary, and Supporting variations into structured hubs.',
        suggestedCatalogId: 'kw-clustering'
      },
      {
        id: 'kw-m10',
        title: 'Choosing Keywords Unrelated to the Business',
        simpleExplanation: 'Writing content around viral generic topics simply to inflate pageviews.',
        whyItHappens: 'Chasing vanity traffic counts over qualified business growth.',
        problemsCreated: 'Audience mismatch—readers have zero interest in your core products or services.',
        projectImpact: 'High analytics numbers with flat revenue.',
        recommendedSolution: 'Keep every researched cluster tightly aligned with actual customer pain points you solve.',
        howIHelp: 'I filter out off-brand noise so every keyword supports measurable service visibility.',
        suggestedCatalogId: 'kw-starter-matrix'
      }
    ]
  },

  'guest-posting': {
    capabilities: {
      canDo: [
        'Manual niche publisher research & website quality vetting (DR, DA, real organic traffic & spam checks)',
        'Natural anchor text ratio planning (branded, URL, partial & editorial phrase mixes)',
        'Original, helpful human-written guest post articles formatted for host audiences',
        'Coordinated manual outreach & live URL placement tracking spreadsheets',
        'Reviewing existing outbound/backlink risk cleanly with full transparency'
      ],
      cannotDo: [
        'Guaranteeing Google ranking jumps, specific SERP positions, or viral referral traffic from placements',
        'Claiming ownership of private media networks or fake partnerships with major news outlets',
        'Purchasing cheap automated link-farm packages or Private Blog Network (PBN) placements',
        'Modifying third-party publisher editorial rules or forcing publishers to waive their fees'
      ],
      requiresInfo: [
        'Paid publisher placement fees (some vetted third-party publications charge editorial fees quoted separately)',
        'Restricted industries (gambling, adult, unverified medical/crypto niches are generally declined)',
        'Multi-month outreach campaigns (depend on monthly budget ceiling & niche availability)'
      ]
    },
    mistakes: [
      {
        id: 'gp-m1',
        title: 'Choosing Websites Only by DR or DA',
        simpleExplanation: 'Trusting a single third-party authority score without verifying real site health.',
        whyItHappens: 'Sellers push inflated metrics on empty redirect domains to justify high prices.',
        problemsCreated: 'Links land on manipulated ghost sites that search engines discount.',
        projectImpact: 'Wastes outreach budget with zero real authority value.',
        recommendedSolution: 'Cross-check DR & DA alongside real organic traffic trends and editorial integrity.',
        howIHelp: 'I screen every candidate across multiple quality dimensions—never one single score.',
        suggestedCatalogId: 'gp-vetting-list'
      },
      {
        id: 'gp-m2',
        title: 'Ignoring Organic Traffic',
        simpleExplanation: 'Publishing articles on sites that have zero real human visitors from Google.',
        whyItHappens: 'Assuming high metric scores automatically imply active audience traffic.',
        problemsCreated: 'No referral readers ever click your link, and falling traffic flags search penalties.',
        projectImpact: 'Weak link equity and wasted content effort.',
        recommendedSolution: 'Inspect steady historical organic traffic trends before approving any publisher.',
        howIHelp: 'I verify organic visibility patterns on candidate publishers and share checks openly.',
        suggestedCatalogId: 'gp-vetting-list'
      },
      {
        id: 'gp-m3',
        title: 'Purchasing Irrelevant Placements',
        simpleExplanation: 'Placing a link for a software engineering brand on a random lifestyle or recipe blog.',
        whyItHappens: 'Buying cheap generic guest post lists just to increase total backlink count.',
        problemsCreated: 'Unnatural topical mismatch sends weak or confusing context signals to search crawlers.',
        projectImpact: 'Dilutes link relevance and delivers irrelevant visitors.',
        recommendedSolution: 'Prioritize genuine niche and adjacent-industry websites serving your real audience.',
        howIHelp: 'I build bespoke outreach shortlists matched cleanly to your business category.',
        suggestedCatalogId: 'gp-single-placement'
      },
      {
        id: 'gp-m4',
        title: 'Ignoring Spam Signals',
        simpleExplanation: 'Overlooking toxic outbound links, doorway spam pages, or suspicious domain histories.',
        whyItHappens: 'Skipping manual site inspection before paying for an article slot.',
        problemsCreated: 'Associating your website neighborhood with known link-selling networks.',
        projectImpact: 'Increases risk of algorithmic discounting across your link profile.',
        recommendedSolution: 'Inspect outbound link footprints, indexation, and spam risk before outreach.',
        howIHelp: 'Every shortlisted candidate passes manual spam & outbound link hygiene checks.',
        suggestedCatalogId: 'gp-vetting-list'
      },
      {
        id: 'gp-m5',
        title: 'Using Unnatural Anchor Text',
        simpleExplanation: 'Forcing exact commercial keywords like "best cheap web designer" on every external link.',
        whyItHappens: 'Trying too hard to force keyword relevance externally.',
        problemsCreated: 'Over-optimized anchor ratios look artificial to Google spam detection.',
        projectImpact: 'Can trigger algorithmic anchor-text demotions on target pages.',
        recommendedSolution: 'Use mostly branded, natural phrase, and contextual descriptive anchors.',
        howIHelp: 'I design a balanced anchor text plan tailored safely to each target URL.',
        suggestedCatalogId: 'gp-anchor-plan'
      },
      {
        id: 'gp-m6',
        title: 'Ignoring Website Niche Relevance',
        simpleExplanation: 'Treating general all-topic blogs as equal to specialized domain publications.',
        whyItHappens: 'General sites are easier to publish on quickly.',
        problemsCreated: 'Thin editorial quality and zero engaged niche readers.',
        projectImpact: 'Minimal referral interest and weaker semantic link support.',
        recommendedSolution: 'Filter candidates by actual category fit and active subject readership.',
        howIHelp: 'Niche alignment is Step 1 in every Publisher Research shortlist.',
        suggestedCatalogId: 'gp-vetting-list'
      },
      {
        id: 'gp-m7',
        title: 'Choosing Low-Quality Publishers',
        simpleExplanation: 'Paying sites that accept unedited spun articles on any random topic every hour.',
        whyItHappens: 'Opting for the lowest-priced marketplace gigs.',
        problemsCreated: 'Your brand name sits alongside casino, crypto spam, and unreadable filler.',
        projectImpact: 'Damages brand reputation and link durability.',
        recommendedSolution: 'Work only with real editorial sites maintaining content standards.',
        howIHelp: 'I reject link farms and write clean, reader-first articles worth publishing.',
        suggestedCatalogId: 'gp-article-writing'
      },
      {
        id: 'gp-m8',
        title: 'Not Checking Existing Outbound Links',
        simpleExplanation: 'Failing to see how many commercial links each post on the host site already sells.',
        whyItHappens: 'Only checking the publisher homepage instead of reading recent articles.',
        problemsCreated: 'Posts stuffed with 5–10 unrelated paid links pass negligible editorial value.',
        projectImpact: 'Low impact per placement despite paying editorial rates.',
        recommendedSolution: 'Audit recent host articles for clean outbound link discipline first.',
        howIHelp: 'I manually verify sample posts on every target site before recommending it.',
        suggestedCatalogId: 'gp-vetting-list'
      },
      {
        id: 'gp-m9',
        title: 'Expecting Guaranteed Ranking Improvements',
        simpleExplanation: 'Assuming buying 2 guest posts guarantees Page 1 without fixing on-page or technical SEO.',
        whyItHappens: 'Overlooking that links are only one factor alongside page quality and site speed.',
        problemsCreated: 'Unrealistic campaign tracking and frustration when technical site blockers hold pages back.',
        projectImpact: 'Poor overall ROI across SEO campaigns.',
        recommendedSolution: 'Pair ethical outreach with solid on-page optimization and realistic timelines.',
        howIHelp: 'I keep reporting 100% honest—zero fake guarantees, clear integration with site SEO.',
        suggestedCatalogId: 'gp-multi-campaign'
      },
      {
        id: 'gp-m10',
        title: 'Not Reviewing Placement Reports',
        simpleExplanation: 'Never verifying whether published links stay live, properly indexed, or match agreed anchors.',
        whyItHappens: 'No structured tracking sheet maintained after articles go live.',
        problemsCreated: 'Links silently switched to noindex, deleted, or mistyped without notice.',
        projectImpact: 'Paid placements quietly lose effectiveness.',
        recommendedSolution: 'Keep a live tracking sheet logging URLs, attributes, anchor text, and publish dates.',
        howIHelp: 'Every campaign includes a clean, downloadable placement verification sheet.',
        suggestedCatalogId: 'gp-single-placement'
      }
    ]
  },

  'seo-blogging': {
    capabilities: {
      canDo: [
        'Human-written, research-backed SEO blog articles structured around clear search intent',
        'Topic research, 30-day editorial content calendars & pillar/spoke planning',
        'Complete On-Page blog optimization: Title tags, Meta descriptions, H1–H3 hierarchy, internal links & alt text',
        'Clean Markdown, HTML, or CMS-ready formatting tailored for mobile readability',
        'Dedicated responsive Blogging Website builds (PKR 15,000 – 30,000 tiers)'
      ],
      cannotDo: [
        'Plagiarizing, spinning, or copying competitor articles word-for-word',
        'Publishing unverified medical/legal diagnostics or inventing fabricated statistics/citations',
        'Guaranteeing specific article ranking timelines or automated viral traffic spikes',
        'Bypassing client domain/brand tone approvals on specialized industry subjects'
      ],
      requiresInfo: [
        'Highly technical niche manuals (depends on source SME notes or product documentation)',
        'Full existing blog migration & refresh audits (scoped by exact count of published posts)',
        'Custom multi-author portal workflows or newsletter CRM integrations'
      ]
    },
    mistakes: [
      {
        id: 'blog-m1',
        title: 'Writing Without Keyword Research',
        simpleExplanation: 'Publishing articles based on random internal ideas nobody actually types into search.',
        whyItHappens: 'Jumping straight into drafting without checking real demand.',
        problemsCreated: 'Well-written articles get near-zero organic impressions month after month.',
        projectImpact: 'Content creation budget generates minimal inbound traffic.',
        recommendedSolution: 'Pair every article brief with verified primary & long-tail keywords first.',
        howIHelp: 'I ground every blog topic in real customer search phrasing before writing a word.',
        suggestedCatalogId: 'blog-strategy-calendar'
      },
      {
        id: 'blog-m2',
        title: 'Ignoring Search Intent',
        simpleExplanation: 'Writing a 2,000-word history lesson when the reader searched for a quick checklist or comparison.',
        whyItHappens: 'Targeting word count instead of reader usefulness.',
        problemsCreated: 'Visitors bounce immediately back to search results to find a clearer format.',
        projectImpact: 'Weak engagement signals prevent the article from climbing SERPs.',
        recommendedSolution: 'Match intro length, structure, and format directly to why the visitor searched.',
        howIHelp: 'My articles open cleanly with direct answers, practical structure, and zero fluff.',
        suggestedCatalogId: 'blog-single-article'
      },
      {
        id: 'blog-m3',
        title: 'Copying Competitor Content',
        simpleExplanation: 'Paraphrasing top Page 1 posts line-by-line without adding original examples or clearer organization.',
        whyItHappens: 'Taking the easiest shortcut when researching competing pages.',
        problemsCreated: 'Offers search engines zero new reason to prefer your page over the original.',
        projectImpact: 'Stagnates behind established publishers and risks duplicate quality issues.',
        recommendedSolution: 'Use competitor headings only as coverage checks, then add unique practical clarity.',
        howIHelp: 'I craft original, human-edited explanations with clean checklists and genuine examples.',
        suggestedCatalogId: 'blog-single-article'
      },
      {
        id: 'blog-m4',
        title: 'Poor Article Structure',
        simpleExplanation: 'Publishing huge unbroken walls of text with no bullet lists, summaries, or visual breaks.',
        whyItHappens: 'Writing inside plain text editors without checking mobile reading flow.',
        problemsCreated: 'Mobile readers feel overwhelmed and abandon the article before halfway.',
        projectImpact: 'Missed CTAs and short time-on-page.',
        recommendedSolution: 'Use short 2–3 line paragraphs, clear callout takeaways, lists, and FAQ blocks.',
        howIHelp: 'Every post follows a scannable mobile-friendly formatting blueprint.',
        suggestedCatalogId: 'blog-pack-4'
      },
      {
        id: 'blog-m5',
        title: 'Weak Headings (H1–H3)',
        simpleExplanation: 'Using vague headings like "More Info" or skipping proper H1 -> H2 -> H3 nesting order.',
        whyItHappens: 'Treating headings purely as bold decorative text instead of semantic outline markers.',
        problemsCreated: 'Both skimming readers and search bots miss what each section covers.',
        projectImpact: 'Loses featured snippet eligibility and weakens topical relevance.',
        recommendedSolution: 'Format one descriptive H1 paired with logical question/answer H2 and H3 subheadings.',
        howIHelp: 'Heading Optimization (H1–H3) is built into every article and blog portal setup.',
        suggestedCatalogId: 'blog-basic-portal'
      },
      {
        id: 'blog-m6',
        title: 'Keyword Stuffing',
        simpleExplanation: 'Cramming identical target phrases into every subheading and sentence.',
        whyItHappens: 'Using outdated SEO density plugins blindly.',
        problemsCreated: 'Makes prose clunky, repetitive, and untrustworthy to real clients.',
        projectImpact: 'Readers close the tab instead of clicking your inquiry link.',
        recommendedSolution: 'Write naturally for humans while covering related subtopics and entities cleanly.',
        howIHelp: 'I balance clean SEO tag placement with smooth, natural human prose.',
        suggestedCatalogId: 'blog-single-article'
      },
      {
        id: 'blog-m7',
        title: 'Missing Internal Links',
        simpleExplanation: 'Writing helpful guides that never link readers back to your relevant services or related articles.',
        whyItHappens: 'Publishing posts independently without an internal site map.',
        problemsCreated: 'Readers learn something useful and leave without ever seeing what you sell.',
        projectImpact: 'Traffic stays informational instead of generating leads.',
        recommendedSolution: 'Place natural contextual links connecting each guide directly to service landing pages.',
        howIHelp: 'Every blog delivery includes mapped internal link targets back to your core services.',
        suggestedCatalogId: 'blog-pack-4'
      },
      {
        id: 'blog-m8',
        title: 'Poor Readability',
        simpleExplanation: 'Overusing dense academic jargon instead of clear language tailored to customers.',
        whyItHappens: 'Writing to impress peers rather than help practical buyers.',
        problemsCreated: 'Non-technical clients feel confused instead of confident in your expertise.',
        projectImpact: 'Lowers conversion trust cleanly.',
        recommendedSolution: 'Explain concepts simply with concrete business outcomes.',
        howIHelp: 'I write clear, approachable guides that turn complex topics into confident decisions.',
        suggestedCatalogId: 'blog-single-article'
      },
      {
        id: 'blog-m9',
        title: 'Publishing Without Content Planning',
        simpleExplanation: 'Posting three articles one week, disappearing for four months, and repeating random themes.',
        whyItHappens: 'No prioritized editorial calendar tying posts to quarterly goals.',
        problemsCreated: 'Disjointed topics and zero consistent authority accumulation.',
        projectImpact: 'Slow organic momentum and wasted early effort.',
        recommendedSolution: 'Work from a structured 30-day calendar built around core buyer pillars.',
        howIHelp: 'I prepare actionable Topic Research & 30-Day Content Calendars before writing.',
        suggestedCatalogId: 'blog-strategy-calendar'
      },
      {
        id: 'blog-m10',
        title: 'Ignoring Content Updates',
        simpleExplanation: 'Leaving multi-year-old tutorials untouched even as prices, tools, or user intent shift.',
        whyItHappens: 'Always chasing brand-new articles while ignoring existing URLs.',
        problemsCreated: 'Outdated examples lose clicks and fall behind fresher competitors.',
        projectImpact: 'Forfeits easier ranking gains on pages that already have age and links.',
        recommendedSolution: 'Audit and refresh core articles periodically with updated headings, facts, and links.',
        howIHelp: 'My Content Audit service updates aging articles cleanly to recover relevance.',
        suggestedCatalogId: 'blog-content-audit'
      }
    ]
  },

  'complete-ai': {
    capabilities: {
      canDo: [
        'AI Image Generation: product studio visuals, social media posts (PKR 100/post) & YouTube thumbnails',
        'AI Video Generation: animated explainers, 3D cartoon frames & vertical social reels (PKR 150/reel)',
        'AI-Assisted Website prototyping & human-reviewed React/TypeScript/HTML production coding',
        'Human-edited AI marketing copy, product descriptions, captions & content research briefs',
        'Practical Business FAQ AI Chatbots and clean task automation pipelines'
      ],
      cannotDo: [
        'Delivering raw unedited AI output blindly without human visual, factual, and code review',
        'Cloning copyrighted celebrity voices, trademarked characters, or unauthorized brand likenesses',
        'Expecting complex enterprise platforms to run 100% unattended with zero testing or API quotas',
        'Promising unlimited paid third-party AI API credits for free'
      ],
      requiresInfo: [
        'Custom business workflow automations (depend on third-party tool subscriptions, APIs & webhook limits)',
        'Website chatbots grounded in private business documents (require clean approved FAQ/policy docs)',
        'Custom multi-scene long-form video production (scoped by script length, voiceover & revision rounds)'
      ]
    },
    mistakes: [
      {
        id: 'ai-m1',
        title: 'Writing Unclear AI Prompts',
        simpleExplanation: 'Typing vague 4-word requests and expecting targeted brand graphics or usable business copy.',
        whyItHappens: 'Treating AI tools like mind readers without specifying audience, framing, tone, or layout.',
        problemsCreated: 'Generic, repetitive output that looks noticeably artificial.',
        projectImpact: 'Wastes hours regenerating unusable drafts.',
        recommendedSolution: 'Use structured prompt specs defining style, framing, constraints, and exact brand context.',
        howIHelp: 'I engineer tested prompt workflows aligned cleanly to your brand identity.',
        suggestedCatalogId: 'ai-product-visuals'
      },
      {
        id: 'ai-m2',
        title: 'Choosing Unsuitable AI Tools',
        simpleExplanation: 'Using a general text chatbot for precise UI layout—or wrong image models for product accuracy.',
        whyItHappens: 'Relying on whichever free tool is popular instead of task-fit tools.',
        problemsCreated: 'Distorted product labels, broken aspect ratios, or buggy unmaintainable code.',
        projectImpact: 'Subpar assets that hurt rather than elevate brand credibility.',
        recommendedSolution: 'Match dedicated image, video, coding, and workflow models to each task.',
        howIHelp: 'I select the right production pipeline per deliverable—images, reels, code, or bots.',
        suggestedCatalogId: 'ai-posts-10'
      },
      {
        id: 'ai-m3',
        title: 'Expecting Perfect Results From One Prompt',
        simpleExplanation: 'Treating the very first generated draft as final publish-ready client material.',
        whyItHappens: 'Believing "AI-generated" means zero iteration or creative direction needed.',
        problemsCreated: 'Visual artifacts, awkward hands/text, or robotic repetitive phrasing go live.',
        projectImpact: 'Looks cheap to customers and undermines brand trust.',
        recommendedSolution: 'Use iterative refinement, selective compositing, and human editing before delivery.',
        howIHelp: 'Every image, reel, and copy deliverable goes through manual inspection and polish.',
        suggestedCatalogId: 'ai-reels-5'
      },
      {
        id: 'ai-m4',
        title: 'Not Checking AI-Generated Content',
        simpleExplanation: 'Publishing AI copy or code directly without verifying accuracy, edge cases, or tone.',
        whyItHappens: 'Saving 10 minutes of review at the expense of brand quality.',
        problemsCreated: 'Hallucinated claims, broken form states, or tone mismatch.',
        projectImpact: 'Confuses buyers and creates technical errors on live websites.',
        recommendedSolution: 'Review all facts, test every generated feature in real browsers, and edit tone manually.',
        howIHelp: 'Human-verified accuracy and live code QA are non-negotiable across my AI services.',
        suggestedCatalogId: 'ai-web-prototype'
      },
      {
        id: 'ai-m5',
        title: 'Ignoring Copyright and Licensing Considerations',
        simpleExplanation: 'Prompting protected brand logos, trademarked mascots, or restricted material into commercial ads.',
        whyItHappens: 'Overlooking commercial usage boundaries of generated media.',
        problemsCreated: 'Platform ad rejections or intellectual property risks for business accounts.',
        projectImpact: 'Forced asset pulls or paused ad campaigns.',
        recommendedSolution: 'Generate original scenes, neutral product settings, and brand-owned typography.',
        howIHelp: 'I create original studio-style compositions safe for commercial social & web campaigns.',
        suggestedCatalogId: 'ai-product-visuals'
      },
      {
        id: 'ai-m6',
        title: 'Using Inconsistent Visual Styles',
        simpleExplanation: 'Posting a cartoon graphic Monday, dark neon Tuesday, and washed-out photo Wednesday.',
        whyItHappens: 'Generating each post independently without consistent lighting, colors, or framing rules.',
        problemsCreated: 'Your social feed looks fragmented instead of recognizable as one trustworthy brand.',
        projectImpact: 'Weak brand recall among returning social followers.',
        recommendedSolution: 'Establish a repeatable color palette, lighting recipe, and aspect ratio standard.',
        howIHelp: 'Multi-post and reel packs maintain unified visual styling tailored to your brand.',
        suggestedCatalogId: 'ai-posts-10'
      },
      {
        id: 'ai-m7',
        title: 'Publishing AI-Generated Information Without Verification',
        simpleExplanation: 'Allowing chatbots or AI drafts to quote unverified pricing, policies, or fake stats.',
        whyItHappens: 'Not grounding AI assistants strictly in approved company documentation.',
        problemsCreated: 'Customers receive incorrect promises or inaccurate service claims.',
        projectImpact: 'Creates support disputes and damages brand integrity.',
        recommendedSolution: 'Ground chatbots strictly in verified FAQ docs and inspect all factual claims.',
        howIHelp: 'My business chatbots pull answers strictly from your approved service scope & policies.',
        suggestedCatalogId: 'ai-chatbot-setup'
      },
      {
        id: 'ai-m8',
        title: 'Expecting Every AI Tool to Be Free',
        simpleExplanation: 'Planning production video automation or live LLM chatbots without budgeting real API/model usage.',
        whyItHappens: 'Assuming free consumer tiers cover unlimited commercial API calls.',
        problemsCreated: 'Sudden rate-limit lockouts right when customer traffic increases.',
        projectImpact: 'Automations halt unexpectedly mid-campaign.',
        recommendedSolution: 'Scope API usage costs, caching, and reliable free-vs-paid tier boundaries upfront.',
        howIHelp: 'I explain exact model usage and keep automation architectures lightweight and cost-conscious.',
        suggestedCatalogId: 'ai-automation-custom'
      },
      {
        id: 'ai-m9',
        title: 'Not Defining Required Image or Video Quality',
        simpleExplanation: 'Ordering visuals without specifying platform dimensions (1:1 feed vs 9:16 vertical reel vs 16:9 thumbnail).',
        whyItHappens: 'Generating generic squares and cropping awkwardly later.',
        problemsCreated: 'Cropped headlines, blurry exports, and awkward framing on TikTok/Reels.',
        projectImpact: 'Reduces visual polish and stops viewers from clicking.',
        recommendedSolution: 'Match exact output aspect ratios (`1:1`, `4:3`, `9:16`, `16:9`) to each destination channel.',
        howIHelp: 'Every media asset is sized cleanly for Instagram, Facebook, TikTok, or YouTube Shorts.',
        suggestedCatalogId: 'ai-reels-5'
      },
      {
        id: 'ai-m10',
        title: 'Expecting Fully Automated Websites Without Testing',
        simpleExplanation: 'Deploying raw AI-generated website code without auditing responsiveness, forms, or security.',
        whyItHappens: 'Assuming clean-looking demo screenshots work reliably across real inputs.',
        problemsCreated: 'Unwired buttons, mobile overflow, exposed keys, or broken state transitions.',
        projectImpact: 'Leaves visitors stuck on broken pages.',
        recommendedSolution: 'Combine AI prototyping speed with thorough manual engineering review and live testing.',
        howIHelp: 'I verify TypeScript types, API boundaries, security, and mobile views on every AI-assisted site.',
        suggestedCatalogId: 'ai-web-prototype'
      }
    ]
  }
};
