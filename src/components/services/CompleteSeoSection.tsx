/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Search,
  Wrench,
  FileText,
  Link2,
  MapPin,
  Download,
  CheckCircle2,
  SlidersHorizontal
} from 'lucide-react';
import {
  ServiceHeroHeader,
  ServiceWorkflow,
  ServiceDeliverablesAndTools,
  ExpandableSpecDrawer,
  ServiceSpecificFaq
} from './ServiceShared';
import ServiceAdvisoryAndOrderSystem, {
  SemanticMetricComparisonCard
} from './ServiceAdvisoryAndOrderSystem';

const completeSeoFaqs = [
  {
    question: 'What is the difference between Technical SEO and On-Page SEO?',
    answer: 'Technical SEO fixes crawling, indexing, XML sitemaps, robots.txt, canonicals, schema markup, and Core Web Vitals speed. On-Page SEO optimizes visible page signals—title tags, meta descriptions, H1–H3 structure, internal links, URLs, and image alt text.'
  },
  {
    question: 'Why might a clean-looking website still fail to appear in Google search?',
    answer: 'Common silent blockers include accidental noindex tags, robots.txt disallow rules, missing sitemaps, slow mobile rendering, or page titles and headings that do not match actual user search intent.'
  },
  {
    question: 'Do you include Local SEO and Google Business Profile optimization?',
    answer: 'Yes. For location-based businesses, Complete SEO covers Google Business Profile accuracy, local service-city keywords, consistent NAP directory citations, and LocalBusiness JSON-LD schema.'
  },
  {
    question: 'Do you use automated spam backlinks in Off-Page SEO?',
    answer: 'Never. Off-Page SEO checks review existing link profile health, identify toxic risks, and benchmark authority ethically against real industry competitors without automated spam links.'
  }
];

interface CompleteSeoSectionProps {
  onContactService: (serviceName: string) => void;
  onDownloadResource: (filename: string, content: string, fileType?: string) => void;
}

type SeoCategoryKey = 'technical' | 'onpage' | 'offpage' | 'local';

const seoCategories: Record<
  SeoCategoryKey,
  {
    title: string;
    whyItMatters: string;
    icon: React.ComponentType<{ className?: string }>;
    items: { name: string; explanation: string }[];
  }
> = {
  technical: {
    title: 'Technical SEO',
    whyItMatters: 'Makes sure Google can crawl, understand, render, and index your website cleanly without speed or structural blockers.',
    icon: Wrench,
    items: [
      { name: 'Website Auditing', explanation: 'Full diagnostic sweep identifying crawl traps, index blockers, and site health errors.' },
      { name: 'Crawling and Indexing', explanation: 'Ensuring important business pages appear properly in Google Search Console.' },
      { name: 'XML Sitemap', explanation: 'Clean automated sitemap structure guiding search engines to priority URLs.' },
      { name: 'Robots.txt', explanation: 'Precise crawler directives preventing accidental blocking or wasted crawl budget.' },
      { name: 'Canonical Tags', explanation: 'Eliminating duplicate-page confusion so link authority consolidates cleanly.' },
      { name: 'Core Web Vitals', explanation: 'Optimizing LCP load time, INP responsiveness, and CLS visual stability.' },
      { name: 'Website Speed Optimization', explanation: 'Compressing assets, deferring blocking scripts, and trimming heavy payloads.' },
      { name: 'Mobile SEO', explanation: 'Ensuring viewport usability, legible sizing, and clean mobile rendering.' },
      { name: 'Structured Data / Schema Markup', explanation: 'JSON-LD schemas helping search engines parse services, FAQs, and articles.' },
      { name: 'Technical Error Detection', explanation: 'Spotting and resolving 404 errors, broken links, and redirect chains.' }
    ]
  },
  onpage: {
    title: 'On-Page SEO',
    whyItMatters: 'Clarifies what each page offers so search engines match your pages with relevant user searches and encourage clicks.',
    icon: FileText,
    items: [
      { name: 'Title Tag Optimization', explanation: 'Clear, keyword-relevant page titles formatted cleanly for search snippets.' },
      { name: 'Meta Description', explanation: 'Compelling snippet summaries improving organic click-through rates.' },
      { name: 'Heading Optimization', explanation: 'Structured H1, H2, and H3 hierarchy organizing topic depth for readers and bots.' },
      { name: 'Internal Linking', explanation: 'Logical links connecting supporting articles directly to core service pages.' },
      { name: 'Image SEO', explanation: 'Descriptive alt text, proper dimensions, and lightweight WebP image formats.' },
      { name: 'URL Optimization', explanation: 'Readable, concise URL slugs without messy query parameters.' },
      { name: 'Content Optimization', explanation: 'Refining clarity, topic coverage, and readability so visitors stay longer.' },
      { name: 'Search Intent Analysis', explanation: 'Aligning page layout with informational, commercial, or service-buying intent.' }
    ]
  },
  offpage: {
    title: 'Off-Page SEO',
    whyItMatters: 'Builds genuine domain credibility and competitive authority signals outside your own website.',
    icon: Link2,
    items: [
      { name: 'Backlink Analysis', explanation: 'Reviewing your existing referring domains for quality, relevance, and toxic risks.' },
      { name: 'Link Building', explanation: 'Ethical outreach focused on relevant editorial placements rather than spam.' },
      { name: 'Authority Analysis', explanation: 'Benchmarking domain strength realistically against competing websites.' },
      { name: 'Competitor Backlink Research', explanation: 'Identifying where top industry sites earn genuine mentions and citations.' },
      { name: 'Link Profile Monitoring', explanation: 'Tracking lost, broken, or low-quality links to keep your profile healthy.' }
    ]
  },
  local: {
    title: 'Local SEO',
    whyItMatters: 'Helps local customers find your business on Google Search and Google Maps when searching nearby.',
    icon: MapPin,
    items: [
      { name: 'Google Business Profile Optimization', explanation: 'Accurate business categories, service descriptions, hours, and updates.' },
      { name: 'Local Keyword Research', explanation: 'Targeting city, region, and service-near-me search queries.' },
      { name: 'Local Citations', explanation: 'Consistent Name, Address, and Phone (NAP) listings across trusted directories.' },
      { name: 'Local Ranking Optimization', explanation: 'Location-aligned landing content and local schema markup.' }
    ]
  }
};

const auditMetricsBeforeAfter = [
  { metric: 'Crawl & Index Health', before: 52, after: 96, unit: '%' },
  { metric: 'Core Web Vitals Score', before: 46, after: 92, unit: '%' },
  { metric: 'On-Page Metadata & H1-H3', before: 48, after: 98, unit: '%' },
  { metric: 'Mobile & Schema Readiness', before: 55, after: 95, unit: '%' }
];

const illustrativeTrajectory = [
  { month: 'M1', score: 34, traffic: 24 },
  { month: 'M2', score: 51, traffic: 36 },
  { month: 'M3', score: 66, traffic: 52 },
  { month: 'M4', score: 78, traffic: 68 },
  { month: 'M5', score: 87, traffic: 82 },
  { month: 'M6', score: 94, traffic: 95 }
];

export default function CompleteSeoSection({
  onContactService,
  onDownloadResource
}: CompleteSeoSectionProps) {
  const [activeCat, setActiveCat] = useState<SeoCategoryKey>('technical');
  const [chartView, setChartView] = useState<'health' | 'trajectory'>('health');

  const currentCat = seoCategories[activeCat];
  const CatIcon = currentCat.icon;

  return (
    <div id="service-complete-seo" className="scroll-mt-24 space-y-6">
      <ServiceHeroHeader
        indexLabel="02. Complete SEO"
        categoryLabel="Technical · On-Page · Off-Page · Local SEO"
        title="Search Engine Optimization Built on Technical Accuracy & Real User Intent"
        subtitle="A complete, transparent SEO system fixing how search engines crawl your site, how pages match buyer intent, and how local and organic visitors discover your business."
        accentColor="emerald"
        primaryCtaLabel="Request SEO Audit"
        onPrimaryCta={() => onContactService('Complete SEO')}
        whatsappMessage="Hi Fahad, I want a Complete SEO Audit and optimization plan for my website."
        highlights={[
          { label: 'On-Page SEO', value: 'From PKR 10,000' },
          { label: 'Complete SEO Package', value: 'From PKR 20,000' },
          { label: 'Audit Scope', value: '27 Verified Checks' },
          { label: 'Standards', value: 'Ethical White-Hat Only' }
        ]}
      />

      {/* Visual SEO Performance Dashboard (Clearly labeled Illustrative Benchmark) */}
      <div className="p-5 sm:p-7 rounded-3xl bg-[#0b101e]/85 border border-white/[0.08]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-mono text-emerald-400">
              SEO Performance Dashboard · Illustrative Audit Benchmark Model
            </div>
            <h4 className="font-display text-white text-lg sm:text-xl font-bold mt-0.5">
              Website Health Score, Technical Audit & Organic Trajectory
            </h4>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#050811] border border-white/[0.08] w-fit">
            <button
              type="button"
              onClick={() => setChartView('health')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                chartView === 'health'
                  ? 'bg-emerald-400 text-slate-950 font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Audit & Health Score
            </button>
            <button
              type="button"
              onClick={() => setChartView('trajectory')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                chartView === 'trajectory'
                  ? 'bg-emerald-400 text-slate-950 font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Ranking & Traffic Curve
            </button>
          </div>
        </div>

        {chartView === 'health' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            {/* Health Score Gauge */}
            <div className="lg:col-span-4 p-5 rounded-2xl bg-[#050811]/90 border border-white/[0.07] flex flex-col items-center text-center">
              <div className="relative w-36 h-36">
                <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="rgba(255,255,255,0.07)"
                    strokeWidth="10"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="#34d399"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 50 * 0.95} ${2 * Math.PI * 50}`}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-display font-bold text-white tabular-nums">95</span>
                  <span className="text-[11px] font-mono text-emerald-400">Target Health</span>
                </div>
              </div>
              <div className="text-xs font-semibold text-white mt-3">
                Technical Benchmark Standard
              </div>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                Target audit score after resolving crawl blocks, missing tags, and Core Web Vitals bottlenecks.
              </p>
            </div>

            {/* Technical Audit Comparison Bars */}
            <div className="lg:col-span-8 p-5 rounded-2xl bg-[#050811]/90 border border-white/[0.07] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 pb-2 border-b border-white/[0.06]">
                <span className="font-semibold text-white">Pre-Audit Baseline vs. Post-Optimization Target</span>
                <div className="flex items-center gap-4 text-[11px] font-mono">
                  <span className="text-slate-400">■ Baseline</span>
                  <span className="text-emerald-400">■ Optimized</span>
                </div>
              </div>

              {auditMetricsBeforeAfter.map((row) => (
                <div key={row.metric} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-200 font-medium">{row.metric}</span>
                    <span className="font-mono tabular-nums text-slate-300">
                      <span className="text-slate-500">{row.before}{row.unit}</span>
                      <span className="mx-1.5 text-slate-600">→</span>
                      <span className="text-emerald-400 font-semibold">{row.after}{row.unit}</span>
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/[0.05] overflow-hidden relative">
                    <div
                      style={{ width: `${row.after}%` }}
                      className="h-full bg-emerald-500/85 rounded-full transition-all duration-300"
                    />
                    <div
                      style={{ width: `${row.before}%` }}
                      className="h-full bg-slate-500/50 rounded-full absolute top-0 left-0"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-8 p-5 rounded-2xl bg-[#050811]/90 border border-white/[0.07]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="text-xs font-semibold text-white">
                  Illustrative 6-Month Technical Readiness & Organic Index Curve
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  Demo Progression Model (Not a Guaranteed Traffic Promise)
                </span>
              </div>

              <div className="w-full overflow-x-auto">
                <svg viewBox="0 0 540 190" className="w-full min-w-[420px] h-44">
                  {/* Horizontal Grid */}
                  {[40, 80, 120, 160].map((y) => (
                    <line
                      key={y}
                      x1="40"
                      y1={y}
                      x2="515"
                      y2={y}
                      stroke="rgba(255,255,255,0.06)"
                      strokeDasharray="3 3"
                    />
                  ))}

                  {/* Organic Trajectory Area */}
                  <polygon
                    points="60,160 60,136 146,122 232,100 318,78 404,58 490,38 490,160"
                    fill="rgba(52, 211, 153, 0.12)"
                  />
                  {/* Organic Trajectory Line */}
                  <polyline
                    fill="none"
                    stroke="#34d399"
                    strokeWidth="2.5"
                    points="60,136 146,122 232,100 318,78 404,58 490,38"
                  />
                  {/* Index Readiness Line */}
                  <polyline
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    points="60,124 146,98 232,76 318,60 404,48 490,39"
                  />

                  {/* Data points & X-axis labels */}
                  {illustrativeTrajectory.map((pt, i) => {
                    const x = 60 + i * 86;
                    const yTraffic = 165 - pt.traffic * 1.3;
                    return (
                      <g key={pt.month}>
                        <circle cx={x} cy={yTraffic} r="4" fill="#34d399" />
                        <text
                          x={x}
                          y="180"
                          textAnchor="middle"
                          className="fill-slate-400 text-[11px] font-mono"
                        >
                          {pt.month}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            <div className="lg:col-span-4 p-5 rounded-2xl bg-[#050811]/90 border border-white/[0.07] space-y-3">
              <div className="text-xs font-semibold text-white">Why Organic Growth Takes Discipline</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Search engines reward clean technical foundations first (Months 1–2), followed by intent-matched page structure and authority signals.
              </p>
              <div className="pt-2 border-t border-white/[0.06] space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-sky-400 font-mono">--- Technical Health</span>
                  <span className="text-slate-300 tabular-nums">Weeks 1–4</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-emerald-400 font-mono">— Content & Index Growth</span>
                  <span className="text-slate-300 tabular-nums">Ongoing</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 4 SEO Category Explorer (Technical, On-Page, Off-Page, Local) */}
      <div className="p-5 sm:p-7 rounded-3xl bg-[#0b101e]/85 border border-white/[0.08]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-mono text-emerald-400">4 Complete SEO Disciplines</div>
            <h4 className="font-display text-white text-lg sm:text-xl font-bold">
              Explore Every Technical, On-Page, Off-Page & Local Capability
            </h4>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#050811] border border-white/[0.08] w-fit">
            {(
              [
                { id: 'technical', label: 'Technical SEO (10)' },
                { id: 'onpage', label: 'On-Page SEO (8)' },
                { id: 'offpage', label: 'Off-Page SEO (5)' },
                { id: 'local', label: 'Local SEO (4)' }
              ] as { id: SeoCategoryKey; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCat(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                  activeCat === tab.id
                    ? 'bg-emerald-400 text-slate-950 font-semibold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Explanation */}
        <div className="p-4 rounded-2xl bg-[#050811]/85 border border-white/[0.07] flex items-start space-x-3 mb-5">
          <CatIcon className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <div className="text-white text-sm font-semibold">
              Why {currentCat.title} Matters for Your Business
            </div>
            <p className="text-slate-400 text-xs sm:text-sm mt-0.5 leading-relaxed">
              {currentCat.whyItMatters}
            </p>
          </div>
        </div>

        {/* Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {currentCat.items.map((item) => (
            <div
              key={item.name}
              className="p-4 rounded-2xl bg-[#050811]/80 border border-white/[0.06] hover:border-emerald-400/30 transition-colors duration-200"
            >
              <div className="flex items-center space-x-2 mb-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <h5 className="text-white text-sm font-semibold">{item.name}</h5>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">{item.explanation}</p>
            </div>
          ))}
        </div>
      </div>

      {/* SEO Workflow Diagram */}
      <ServiceWorkflow
        heading="5-Stage Complete SEO Execution Workflow"
        subheading="Structured optimization without guesswork or risky shortcuts."
        accentText="text-emerald-400"
        steps={[
          { step: '01', title: 'Site Crawl & Audit', description: 'Inspect indexing, sitemaps, speed, and 404/canonical errors.' },
          { step: '02', title: 'Technical Fixes', description: 'Resolve Core Web Vitals, schema JSON-LD, robots.txt & mobile UX.' },
          { step: '03', title: 'On-Page Tuning', description: 'Optimize title tags, headings, URLs, alt text & internal links.' },
          { step: '04', title: 'Authority & Local', description: 'Review backlink quality, local citations, and Google Business Profile.' },
          { step: '05', title: 'Content Intent', description: 'Align page copy with real search queries customers use.' },
          { step: '06', title: 'Report & Track', description: 'Deliver verifiable Search Console & audit benchmarks.' }
        ]}
      />

      {/* Explicit SEO Strategy Pillars */}
      <div className="p-5 sm:p-7 rounded-3xl bg-[#0b101e]/85 border border-white/[0.08] space-y-4">
        <div>
          <div className="text-xs font-mono text-emerald-400">SEO Strategy Roadmap</div>
          <h4 className="font-display text-white text-lg sm:text-xl font-bold mt-0.5">
            Four-Pillar Search Strategy Tailored to Sustainable Growth
          </h4>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            { phase: '01 · Crawl & Index Foundation', desc: 'Eliminate technical errors, broken links, and duplicate URLs so Google trusts your site structure.' },
            { phase: '02 · Search Intent Alignment', desc: 'Map commercial and informational buyer searches cleanly onto focused service and guide pages.' },
            { phase: '03 · On-Page & Schema Clarity', desc: 'Structure title tags, H1–H3 hierarchies, internal links, and JSON-LD schema around target topics.' },
            { phase: '04 · Authority & Local Signals', desc: 'Strengthen domain credibility via clean backlink profiles, citations, and Google Business Profile.' }
          ].map((pillar) => (
            <div key={pillar.phase} className="p-4 rounded-2xl bg-[#050811]/90 border border-white/[0.07]">
              <div className="text-xs font-semibold text-emerald-400">{pillar.phase}</div>
              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Expandable Audit Checklist, Live Diagnostics & Pricing Tiers */}
      <ExpandableSpecDrawer
        title="30-Point Technical SEO Audit Checklist & Complete SEO Packages"
        summary="Review technical checks inspected in every audit, transparent PKR pricing tiers, or download the checklist template (.md)."
        icon={SlidersHorizontal}
      >
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { name: 'Keyword Research Add-On', price: 'From PKR 5,000', desc: 'Low-KD commercial keyword & competitor gap roadmap.' },
              { name: 'On-Page SEO Optimization', price: 'From PKR 10,000', desc: 'Title tags, meta descriptions, H1–H3, image alt text & internal links.' },
              { name: 'Complete SEO Package', price: 'From PKR 20,000', desc: 'Technical SEO audit, Core Web Vitals, schema, on-page & competitor strategy.' }
            ].map((tier) => (
              <div key={tier.name} className="p-3.5 rounded-xl bg-[#0b101e] border border-white/[0.08]">
                <div className="text-xs font-semibold text-white">{tier.name}</div>
                <div className="text-sm font-mono font-bold text-emerald-400 mt-1 tabular-nums">{tier.price}</div>
                <p className="text-[11px] text-slate-400 mt-1">{tier.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-white/[0.06]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
              <span>· XML Sitemap & Robots.txt Validation</span>
              <span>· Canonical Tag & Duplicate URL Check</span>
              <span>· Core Web Vitals (LCP, INP, CLS)</span>
              <span>· Schema.org JSON-LD Verification</span>
              <span>· Title, Meta & H1–H3 Hierarchy</span>
              <span>· Broken Links & 301 Redirect Hygiene</span>
            </div>
            <button
              type="button"
              onClick={() =>
                onDownloadResource(
                  'complete-technical-seo-checklist.md',
                  `# Complete Technical & On-Page SEO Audit Checklist\n\n## 1. Technical SEO\n- [ ] Google Search Console Crawl & Indexing Verification\n- [ ] XML Sitemap & Robots.txt Syntax\n- [ ] Canonical URLs & Redirect Chains\n- [ ] Core Web Vitals (LCP < 2.5s, INP < 200ms, CLS < 0.1)\n- [ ] Schema.org JSON-LD Markup\n\n## 2. On-Page SEO\n- [ ] Title Tag & Meta Description Intent Match\n- [ ] Clean H1-H3 Structure & Internal Links\n- [ ] Image Alt Text & WebP Compression\n\n## 3. Off-Page & Local SEO\n- [ ] Backlink Toxicity & Authority Check\n- [ ] Google Business Profile & Local Citations`
                )
              }
              className="px-4 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-semibold text-xs transition-colors flex items-center justify-center space-x-2 cursor-pointer shrink-0 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Checklist (.MD)</span>
            </button>
          </div>
        </div>
      </ExpandableSpecDrawer>

      {/* Illustrative Semantic SEO Health & Risk Delta Card */}
      <SemanticMetricComparisonCard
        title="Complete SEO Audit Indicators (Illustrative Benchmark)"
        subtitle="Comparing common crawl/metadata gaps against technical SEO completion benchmarks."
        isSample={true}
        rows={[
          {
            label: 'Indexable Pages & Canonical Clarity',
            previousPercent: 58,
            currentPercent: 98,
            higherIsBetter: true,
            note: 'Removing accidental noindex blocks & consolidating duplicates'
          },
          {
            label: 'On-Page Tag & H1–H3 Coverage',
            previousPercent: 45,
            currentPercent: 96,
            higherIsBetter: true,
            note: 'Unique search-aligned titles, meta summaries & schema markup'
          },
          {
            label: 'Crawl Error & Broken Link Rate',
            previousPercent: 34,
            currentPercent: 2,
            higherIsBetter: false,
            note: 'Cleaning 404 endpoints & unnecessary redirect chains'
          },
          {
            label: 'Existing Verified Backlink Equity',
            previousPercent: 100,
            currentPercent: 100,
            higherIsBetter: true,
            note: 'Preserved safely via proper 301 canonical mapping'
          }
        ]}
      />

      {/* Complete SEO Capabilities, Client Mistakes, Solutions & Dynamic Order Configurator */}
      <ServiceAdvisoryAndOrderSystem serviceId="complete-seo" />

      {/* Deliverables & CTA */}
      <ServiceDeliverablesAndTools
        deliverables={[
          'Full Technical SEO Audit Report highlighting priority fixes',
          'Updated Title Tags, Meta Descriptions, H1–H3 & Schema JSON-LD',
          'Verified XML Sitemap, Robots.txt & Google Search Console sync',
          'Core Web Vitals speed & mobile optimization recommendations'
        ]}
        benefits={[
          'Eliminates hidden technical blockers holding back Google indexing',
          'Clearer search snippets that attract relevant high-intent visitors',
          'Faster mobile pages improving user retention and conversions',
          'Ethical optimization aligned with long-term search guidelines'
        ]}
        tools={['Google Search Console', 'PageSpeed Insights', 'Screaming Frog', 'Schema Validator', 'Google Business Profile', 'Keyword & Backlink Audits']}
        ctaTitle="Want to Know Why Your Site Isn't Ranking?"
        ctaDescription="Send your website URL for a straightforward review of crawl errors, speed bottlenecks, and on-page gaps."
        ctaButtonText="Request Complete SEO Plan"
        onCtaClick={() => onContactService('Complete SEO')}
        whatsappText="Hi Fahad, I want a Complete SEO Audit and optimization service for my website."
      />

      {/* Complete SEO-Only FAQs */}
      <ServiceSpecificFaq
        serviceTitle="Complete SEO"
        accentText="text-emerald-400"
        items={completeSeoFaqs}
      />
    </div>
  );
}
