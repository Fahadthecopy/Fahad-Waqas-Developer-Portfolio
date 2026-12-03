/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  KeyRound,
  Search,
  BarChart3,
  Target,
  Layers,
  MapPin,
  TrendingUp,
  Download,
  CheckCircle2,
  Info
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

const keywordResearchFaqs = [
  {
    question: 'Why are high Search Volume keywords not always the best starting point?',
    answer: 'Broad high-volume terms often carry high Keyword Difficulty (KD) and vague informational intent. Focused long-tail keywords with lower KD and clear buyer or local intent convert faster for growing businesses.'
  },
  {
    question: 'What does CPC (Cost Per Click) tell us during organic Keyword Researching?',
    answer: 'Higher Google Ads CPC shows advertisers already spend money per click on that query—which strongly indicates real commercial buyer intent even for organic SEO landing pages.'
  },
  {
    question: 'How does Keyword Clustering prevent pages from competing against each other?',
    answer: 'Clustering groups closely related terms into one primary pillar topic and supporting spoke guides, ensuring each URL targets a distinct search intent rather than causing keyword cannibalization.'
  },
  {
    question: 'What format do I receive when ordering Keyword Researching?',
    answer: 'You receive a clean organized sheet/CSV grouped by Search Intent, Search Volume, Keyword Difficulty, CPC, Competitor Keyword Gaps, and recommended page/article targets.'
  }
];

interface KeywordResearchSectionProps {
  onContactService: (serviceName: string) => void;
  onDownloadResource: (filename: string, content: string, fileType?: string) => void;
}

type IntentType = 'All' | 'Commercial' | 'Transactional' | 'Informational' | 'Local';

interface SampleKeywordRow {
  keyword: string;
  volume: number;
  difficulty: number;
  cpc: number;
  intent: Exclude<IntentType, 'All'>;
  type: 'Primary' | 'Secondary' | 'Long-Tail' | 'Local';
}

const sampleKeywords: SampleKeywordRow[] = [
  {
    keyword: 'custom business website development service',
    volume: 2400,
    difficulty: 28,
    cpc: 3.4,
    intent: 'Commercial',
    type: 'Primary'
  },
  {
    keyword: 'hire full stack php laravel developer',
    volume: 1300,
    difficulty: 34,
    cpc: 4.8,
    intent: 'Transactional',
    type: 'Long-Tail'
  },
  {
    keyword: 'technical seo audit checklist for small business',
    volume: 3200,
    difficulty: 22,
    cpc: 1.9,
    intent: 'Informational',
    type: 'Long-Tail'
  },
  {
    keyword: 'ecommerce website design agency near me',
    volume: 1900,
    difficulty: 31,
    cpc: 5.2,
    intent: 'Local',
    type: 'Local'
  },
  {
    keyword: 'fix mobile responsive layout issues css',
    volume: 2900,
    difficulty: 19,
    cpc: 1.4,
    intent: 'Informational',
    type: 'Secondary'
  },
  {
    keyword: 'affordable seo package for startups',
    volume: 1600,
    difficulty: 26,
    cpc: 4.1,
    intent: 'Commercial',
    type: 'Long-Tail'
  },
  {
    keyword: 'website speed optimization service pricing',
    volume: 1100,
    difficulty: 24,
    cpc: 3.9,
    intent: 'Transactional',
    type: 'Secondary'
  },
  {
    keyword: 'local seo specialist for service business',
    volume: 880,
    difficulty: 21,
    cpc: 4.5,
    intent: 'Local',
    type: 'Local'
  }
];

const metricExplainers = [
  {
    metric: 'Search Volume',
    simple: 'How many times people search that phrase per month.',
    tip: 'Higher isn’t always better—1,000 targeted buyers beat 20,000 casual browsers.'
  },
  {
    metric: 'Keyword Difficulty (KD)',
    simple: 'Estimated difficulty (0–100) to rank on Page 1 against existing sites.',
    tip: 'New or growing websites win fastest by targeting low-to-medium KD (under 35).'
  },
  {
    metric: 'Cost Per Click (CPC)',
    simple: 'What advertisers pay per click in Google Ads for that term.',
    tip: 'Higher CPC signals strong commercial buyer intent—people spend money on those clicks.'
  },
  {
    metric: 'Search Intent',
    simple: 'Why the user is searching: to learn, compare options, find local help, or hire.',
    tip: 'Matching page type to intent is the difference between traffic and actual inquiries.'
  }
];

const keywordClusters = [
  {
    id: 'cluster-web',
    pillar: 'Web Development Hub',
    primary: 'custom business website development',
    spokes: [
      'responsive landing page design',
      'php mysql admin dashboard build',
      'website redesign for slow sites',
      'fix broken checkout webhook'
    ]
  },
  {
    id: 'cluster-seo',
    pillar: 'Technical SEO Hub',
    primary: 'complete website seo audit',
    spokes: [
      'fix core web vitals lcp cls',
      'xml sitemap and canonical setup',
      'schema markup for service pages',
      'on-page title and heading tuning'
    ]
  },
  {
    id: 'cluster-ai',
    pillar: 'AI Solutions Hub',
    primary: 'ai automation and content workflows',
    spokes: [
      'ai product image generation',
      'ai customer support chatbot setup',
      'ai promotional short video reels',
      'ai assisted landing page prototype'
    ]
  }
];

const all14Capabilities = [
  { name: 'Primary Keyword Research', desc: 'Core revenue-driving phrases defining each service or product page.' },
  { name: 'Secondary Keyword Research', desc: 'Supporting sub-topic variations expanding natural page relevance.' },
  { name: 'Long-Tail Keywords', desc: 'Specific 4+ word queries with lower competition and higher buyer intent.' },
  { name: 'Short-Tail Keywords', desc: 'Broad category head terms mapped cleanly to pillar hubs.' },
  { name: 'Search Volume Analysis', desc: 'Realistic monthly demand assessment across seasonality and regions.' },
  { name: 'Keyword Difficulty Analysis', desc: 'Evaluating SERP strength so you target achievable ranking wins.' },
  { name: 'CPC Analysis', desc: 'Using ad-bid value as a signal for commercial conversion potential.' },
  { name: 'Search Intent Analysis', desc: 'Tagging every query as Informational, Commercial, Transactional, or Local.' },
  { name: 'Keyword Clustering', desc: 'Grouping related keywords into clean page topics to prevent cannibalization.' },
  { name: 'Competitor Keyword Research', desc: 'Discovering terms driving traffic to top-performing industry competitors.' },
  { name: 'Keyword Gap Analysis', desc: 'Finding valuable search topics competitors cover that your site misses.' },
  { name: 'Trending Keyword Research', desc: 'Spotting rising industry searches before competition saturates.' },
  { name: 'Local Keyword Research', desc: 'Geo-modified city and region keywords for local service leads.' },
  { name: 'Content Opportunity Research', desc: 'Turning keyword clusters into concrete blog and landing page briefs.' }
];

export default function KeywordResearchSection({
  onContactService,
  onDownloadResource
}: KeywordResearchSectionProps) {
  const [intentFilter, setIntentFilter] = useState<IntentType>('All');
  const [sortBy, setSortBy] = useState<'volume' | 'difficulty' | 'cpc'>('volume');
  const [selectedClusterId, setSelectedClusterId] = useState<string>('cluster-web');

  const filteredKeywords = sampleKeywords
    .filter((k) => intentFilter === 'All' || k.intent === intentFilter)
    .sort((a, b) =>
      sortBy === 'volume'
        ? b.volume - a.volume
        : sortBy === 'difficulty'
        ? a.difficulty - b.difficulty
        : b.cpc - a.cpc
    );

  const maxVolume = Math.max(...filteredKeywords.map((k) => k.volume), 1);
  const maxCpc = Math.max(...filteredKeywords.map((k) => k.cpc), 1);

  const intentCounts = {
    Commercial: sampleKeywords.filter((k) => k.intent === 'Commercial').length,
    Transactional: sampleKeywords.filter((k) => k.intent === 'Transactional').length,
    Informational: sampleKeywords.filter((k) => k.intent === 'Informational').length,
    Local: sampleKeywords.filter((k) => k.intent === 'Local').length
  };

  const activeCluster =
    keywordClusters.find((c) => c.id === selectedClusterId) || keywordClusters[0];

  return (
    <div id="service-keyword-research" className="scroll-mt-24 space-y-6">
      <ServiceHeroHeader
        indexLabel="03. Keyword Researching"
        categoryLabel="Search Intent · Clustering · Competitor & Gap Analysis"
        title="Find Exact Search Terms Customers Type When Ready to Hire or Buy"
        subtitle="Keyword research explained simply—prioritizing achievable low-competition opportunities, commercial intent, and clean topic clusters rather than chasing vanity search volume."
        accentColor="amber"
        primaryCtaLabel="Order Keyword Matrix"
        onPrimaryCta={() => onContactService('Keyword Researching')}
        whatsappMessage="Hi Fahad, I need custom Keyword Research & Competitor Gap Analysis for my website!"
        highlights={[
          { label: 'Starting Price', value: 'From PKR 5,000' },
          { label: 'Core Focus', value: 'Low KD + Buyer Intent' },
          { label: 'Format', value: 'Clustered CSV / Sheet' },
          { label: 'Coverage', value: '14 Research Methods' }
        ]}
      />

      {/* Plain-English Metric Explainers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {metricExplainers.map((item) => (
          <div
            key={item.metric}
            className="p-4 rounded-2xl bg-[#0b101e]/85 border border-white/[0.08]"
          >
            <div className="text-xs font-mono text-amber-400 font-semibold">{item.metric}</div>
            <p className="text-white text-xs font-medium mt-1.5 leading-relaxed">{item.simple}</p>
            <p className="text-slate-400 text-[11px] mt-2 leading-relaxed border-t border-white/[0.06] pt-2">
              {item.tip}
            </p>
          </div>
        ))}
      </div>

      {/* Interactive Keyword Research Dashboard (Explicitly Sample Demo Data) */}
      <div className="p-5 sm:p-7 rounded-3xl bg-[#0b101e]/85 border border-white/[0.08] space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono text-amber-400">
              <Info className="w-3.5 h-3.5 shrink-0" />
              <span>Sample Demo Dataset · Illustrative Research Format Only</span>
            </div>
            <h4 className="font-display text-white text-lg sm:text-xl font-bold mt-1">
              Interactive Keyword Research Dashboard
            </h4>
            <p className="text-slate-400 text-xs mt-1">
              Filter by search intent or sort metrics to preview how volume, difficulty, CPC, and intent work together. Real client sheets use live niche data.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Intent Filter */}
            <div className="flex flex-wrap gap-1 p-1 rounded-xl bg-[#050811] border border-white/[0.08]">
              {(['All', 'Commercial', 'Transactional', 'Informational', 'Local'] as IntentType[]).map(
                (intent) => (
                  <button
                    key={intent}
                    type="button"
                    onClick={() => setIntentFilter(intent)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      intentFilter === intent
                        ? 'bg-amber-400 text-slate-950 font-semibold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {intent}
                  </button>
                )
              )}
            </div>

            {/* Sort Control */}
            <select
              aria-label="Sort sample keywords"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'volume' | 'difficulty' | 'cpc')}
              className="px-3 py-1.5 rounded-xl bg-[#050811] border border-white/[0.1] text-xs text-slate-200 focus:outline-none focus:border-amber-400 cursor-pointer"
            >
              <option value="volume">Sort: Search Volume</option>
              <option value="difficulty">Sort: Lowest Difficulty</option>
              <option value="cpc">Sort: Highest CPC</option>
            </select>
          </div>
        </div>

        {/* 3 Visual Charts Row: Search Volume + KD, CPC Comparison, Search Intent Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Volume & Difficulty Bars */}
          <div className="lg:col-span-5 p-4 rounded-2xl bg-[#050811]/90 border border-white/[0.07] space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-white">Volume & Difficulty (Sample)</span>
              <span className="font-mono text-[11px] text-slate-400">Vol / KD</span>
            </div>
            <div className="space-y-3">
              {filteredKeywords.slice(0, 4).map((row) => (
                <div key={row.keyword} className="space-y-1">
                  <div className="flex justify-between items-center gap-2 text-[11px]">
                    <span className="text-slate-300 truncate">{row.keyword}</span>
                    <span className="font-mono text-amber-300 shrink-0 tabular-nums">
                      {row.volume.toLocaleString()} · KD {row.difficulty}
                    </span>
                  </div>
                  <div className="grid grid-cols-12 gap-1.5 items-center">
                    <div className="col-span-8 h-2 rounded-full bg-white/[0.05] overflow-hidden">
                      <div
                        style={{ width: `${Math.round((row.volume / maxVolume) * 100)}%` }}
                        className="h-full bg-amber-400/85 rounded-full"
                      />
                    </div>
                    <div className="col-span-4 h-2 rounded-full bg-white/[0.05] overflow-hidden">
                      <div
                        style={{ width: `${row.difficulty}%` }}
                        className="h-full bg-emerald-400/80 rounded-full"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CPC Comparison Chart */}
          <div className="lg:col-span-4 p-4 rounded-2xl bg-[#050811]/90 border border-white/[0.07] space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-white">CPC Commercial Value (Sample)</span>
              <span className="font-mono text-[11px] text-slate-400">USD $</span>
            </div>
            <div className="space-y-2.5">
              {filteredKeywords.slice(0, 4).map((row) => (
                <div key={row.keyword} className="space-y-1">
                  <div className="flex justify-between items-center gap-2 text-[11px]">
                    <span className="text-slate-300 truncate">{row.keyword}</span>
                    <span className="font-mono text-sky-300 shrink-0 tabular-nums">
                      ${row.cpc.toFixed(2)}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white/[0.05] overflow-hidden">
                    <div
                      style={{ width: `${Math.round((row.cpc / maxCpc) * 100)}%` }}
                      className="h-full bg-sky-400/85 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Search Intent Distribution */}
          <div className="lg:col-span-3 p-4 rounded-2xl bg-[#050811]/90 border border-white/[0.07] flex flex-col justify-between">
            <div>
              <div className="text-xs font-semibold text-white mb-1">Intent Distribution</div>
              <p className="text-[11px] text-slate-400 mb-3">Balanced funnel coverage across sample dataset</p>
              <div className="space-y-2 text-xs">
                {[
                  { label: 'Commercial', count: intentCounts.Commercial, color: 'bg-amber-400' },
                  { label: 'Transactional', count: intentCounts.Transactional, color: 'bg-emerald-400' },
                  { label: 'Informational', count: intentCounts.Informational, color: 'bg-sky-400' },
                  { label: 'Local', count: intentCounts.Local, color: 'bg-indigo-400' }
                ].map((it) => (
                  <div key={it.label} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className={`w-2 h-2 rounded-full ${it.color}`} />
                      <span className="text-slate-300 text-[11px]">{it.label}</span>
                    </div>
                    <span className="font-mono text-[11px] text-slate-300 tabular-nums">
                      {Math.round((it.count / sampleKeywords.length) * 100)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 h-2.5 rounded-full overflow-hidden flex bg-white/[0.05]">
              <div className="w-1/4 bg-amber-400" />
              <div className="w-1/4 bg-emerald-400" />
              <div className="w-1/4 bg-sky-400" />
              <div className="w-1/4 bg-indigo-400" />
            </div>
          </div>
        </div>

        {/* Example Keyword Opportunity Table */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <div className="text-xs font-semibold text-white">
              Keyword Opportunity Table (Sample Demo Format)
            </div>
            <button
              type="button"
              onClick={() =>
                onDownloadResource(
                  'sample-keyword-research-demo.csv',
                  `Keyword,Search Volume (Demo),Difficulty (Demo),CPC USD (Demo),Search Intent\n${filteredKeywords
                    .map((k) => `"${k.keyword}",${k.volume},${k.difficulty},$${k.cpc.toFixed(2)},${k.intent}`)
                    .join('\n')}`,
                  'text/csv'
                )
              }
              className="px-3.5 py-1.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-slate-200 text-xs font-medium flex items-center space-x-1.5 transition-colors cursor-pointer w-fit whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Sample CSV</span>
            </button>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/[0.07] bg-[#050811]/85">
            <table className="w-full min-w-[600px] text-left text-xs">
              <thead className="bg-[#080d1a] text-slate-400 font-mono text-[11px] border-b border-white/[0.08]">
                <tr>
                  <th className="p-3.5 font-medium">Keyword (Sample)</th>
                  <th className="p-3.5 font-medium">Search Volume</th>
                  <th className="p-3.5 font-medium">Difficulty</th>
                  <th className="p-3.5 font-medium">CPC</th>
                  <th className="p-3.5 font-medium">Search Intent</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05] text-slate-300">
                {filteredKeywords.map((row) => (
                  <tr key={row.keyword} className="hover:bg-white/[0.02] transition-colors">
                    <td className="p-3.5 font-semibold text-white">
                      {row.keyword}
                      <span className="ml-2 text-[10px] font-mono text-slate-500">· {row.type}</span>
                    </td>
                    <td className="p-3.5 font-mono tabular-nums">{row.volume.toLocaleString()}/mo</td>
                    <td className="p-3.5 font-mono tabular-nums text-emerald-400">
                      {row.difficulty}/100
                    </td>
                    <td className="p-3.5 font-mono tabular-nums text-sky-300">${row.cpc.toFixed(2)}</td>
                    <td className="p-3.5 font-medium text-amber-300">{row.intent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Interactive Keyword Clustering Visualization */}
      <div className="p-5 sm:p-7 rounded-3xl bg-[#0b101e]/85 border border-white/[0.08]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          <div>
            <div className="text-xs font-mono text-amber-400">Keyword Clustering Visualization</div>
            <h4 className="font-display text-white text-lg sm:text-xl font-bold mt-0.5">
              Organizing Keywords into Clear Topic Hubs (Preventing Cannibalization)
            </h4>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#050811] border border-white/[0.08] w-fit">
            {keywordClusters.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedClusterId(c.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  selectedClusterId === c.id
                    ? 'bg-amber-400 text-slate-950 font-semibold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {c.pillar}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-4 p-4 rounded-2xl bg-[#050811] border border-amber-400/35">
            <div className="text-[11px] font-mono text-amber-400">Primary Pillar Page</div>
            <div className="text-white text-sm font-semibold mt-1">{activeCluster.primary}</div>
            <p className="text-xs text-slate-400 mt-1.5">
              Main service landing page targeting commercial & transactional buyer searches.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {activeCluster.spokes.map((spoke, i) => (
              <div
                key={spoke}
                className="p-3.5 rounded-2xl bg-[#050811]/90 border border-white/[0.07] flex items-center justify-between gap-2"
              >
                <div>
                  <div className="text-[10px] font-mono text-slate-400">Supporting Spoke 0{i + 1}</div>
                  <div className="text-xs font-semibold text-white mt-0.5">{spoke}</div>
                </div>
                <Layers className="w-4 h-4 text-amber-400 shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Expandable 14 Keyword Research Capabilities */}
      <ExpandableSpecDrawer
        title="All 14 Keyword Research & Competitor Analysis Methods"
        summary="See how we combine long-tail discovery, gap analysis, local queries, and trending topics."
        icon={KeyRound}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {all14Capabilities.map((item) => (
            <div key={item.name} className="p-3 rounded-xl bg-[#0b101e] border border-white/[0.07]">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="text-xs font-semibold text-white">{item.name}</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </ExpandableSpecDrawer>

      {/* Process Workflow */}
      <ServiceWorkflow
        heading="6-Step Keyword Research Process"
        subheading="Turning raw search numbers into a prioritized content and service-page roadmap."
        accentText="text-amber-400"
        steps={[
          { step: '01', title: 'Niche Discovery', description: 'Identify your core offers, target buyers, and geographic markets.' },
          { step: '02', title: 'Competitor Audit', description: 'Analyze top-ranking competitors to uncover proven traffic topics.' },
          { step: '03', title: 'Gap Discovery', description: 'Find high-intent queries competitors rank for that you miss.' },
          { step: '04', title: 'Metric Screening', description: 'Evaluate search volume, difficulty (KD), CPC, and trends.' },
          { step: '05', title: 'Intent Clustering', description: 'Group terms cleanly into landing pages and supporting guides.' },
          { step: '06', title: 'Action Sheet', description: 'Deliver organized spreadsheet ready for writers and developers.' }
        ]}
      />

      {/* Illustrative Keyword Strategy Delta Benchmarks */}
      <SemanticMetricComparisonCard
        title="Keyword Portfolio Structure Comparison (Sample Model)"
        subtitle="How intent filtering and clustering rebalance a typical unorganized keyword list."
        isSample={true}
        rows={[
          {
            label: 'Buyer & Commercial Intent Alignment',
            previousPercent: 28,
            currentPercent: 76,
            higherIsBetter: true,
            note: 'Prioritizing service & high-CPC queries over broad vanity terms'
          },
          {
            label: 'Topic Cluster & Funnel Coverage',
            previousPercent: 35,
            currentPercent: 92,
            higherIsBetter: true,
            note: 'Grouping keywords cleanly into pillar & spoke targets'
          },
          {
            label: 'Unreachable High-KD Term Exposure',
            previousPercent: 78,
            currentPercent: 18,
            higherIsBetter: false,
            note: 'Shifting effort toward realistic low-to-medium competition wins'
          },
          {
            label: 'Core Branded Term Focus',
            previousPercent: 100,
            currentPercent: 100,
            higherIsBetter: true,
            note: 'Primary brand & core service identity maintained steadily'
          }
        ]}
      />

      {/* Keyword Research Capabilities, Client Mistakes, Solutions & Dynamic Order Configurator */}
      <ServiceAdvisoryAndOrderSystem serviceId="keyword-researching" />

      {/* Deliverables & CTA */}
      <ServiceDeliverablesAndTools
        deliverables={[
          'Organized Keyword Matrix spreadsheet grouped by Search Intent & Priority',
          'Primary, secondary, long-tail & local keyword clusters mapped per page',
          'Competitor Keyword Gap summary highlighting achievable quick wins',
          'Recommended H1/Title targets & content brief angles for each cluster'
        ]}
        benefits={[
          'Stop wasting content budget on keywords that bring zero inquiries',
          'Prevent internal pages from competing against each other',
          'Target realistic low-competition queries suited to your domain age',
          'Clear roadmap usable immediately by any writer or web developer'
        ]}
        tools={['Search Volume & KD Tools', 'Competitor SERP Audits', 'Intent Classification', 'Topic Clustering Sheets', 'Google Trends', 'Local Query Mapping']}
        ctaTitle="Want a Clear Keyword Roadmap Before Writing Content?"
        ctaDescription="Tell me your business niche and target location—I will research achievable, high-intent keywords tailored to your services."
        ctaButtonText="Order Keyword Research"
        onCtaClick={() => onContactService('Keyword Researching')}
        whatsappText="Hi Fahad, I want a custom Keyword Researching & Competitor Gap sheet for my business."
      />

      {/* Keyword Researching-Only FAQs */}
      <ServiceSpecificFaq
        serviceTitle="Keyword Researching"
        accentText="text-amber-400"
        items={keywordResearchFaqs}
      />
    </div>
  );
}
