/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Link2,
  ShieldCheck,
  Search,
  BarChart3,
  FileText,
  Send,
  ClipboardCheck,
  AlertCircle,
  Download,
  CheckCircle2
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

const guestPostingFaqs = [
  {
    question: 'How do you evaluate whether a publisher website is worth a guest post?',
    answer: 'Every candidate site is cross-checked across four signals: topical niche relevance, Domain Rating (DR) & Domain Authority (DA) consistency, real steady organic traffic trends, and low spam score / clean outbound link history.'
  },
  {
    question: 'Why do you avoid PBNs and automated link-farm packages?',
    answer: 'Private Blog Networks (PBNs) and generic link farms carry high spam footprints and offer zero real audience value. Manual outreach to genuine niche editorial sites keeps your backlink profile clean and durable.'
  },
  {
    question: 'How are anchor texts and links placed inside guest post articles?',
    answer: 'Links are woven contextually inside helpful editorial paragraphs using balanced branded, natural phrase, and topic-relevant anchors—never stuffed artificially into footers or bio spam blocks.'
  },
  {
    question: 'Do you share candidate websites and live reporting sheets transparently?',
    answer: 'Yes. Target niches, vetting criteria, anchor plans, and verified live URLs are documented in a clear placement sheet—without invented metrics, fake publisher claims, or unrealistic ranking guarantees.'
  }
];

interface GuestPostingSectionProps {
  onContactService: (serviceName: string) => void;
  onDownloadResource: (filename: string, content: string, fileType?: string) => void;
}

const capabilityGroups = [
  {
    group: 'Website Vetting & Research',
    items: [
      { title: 'Publisher Research', desc: 'Identifying genuine editorial blogs and industry publishers aligned with your business topic.' },
      { title: 'Website Selection', desc: 'Filtering out generic link farms so every outreach candidate matches your niche audience.' },
      { title: 'Website Authority Analysis', desc: 'Reviewing real editorial footprint, outbound link hygiene, and domain reputation.' },
      { title: 'Domain Rating (DR) Analysis', desc: 'Evaluating third-party backlink strength indicators cleanly without relying on a single score.' },
      { title: 'Domain Authority (DA) Analysis', desc: 'Cross-checking domain authority alongside real site quality and indexation health.' },
      { title: 'Organic Traffic Analysis', desc: 'Verifying steady real search traffic trends rather than sudden artificial spikes or drops.' },
      { title: 'Spam Score Analysis', desc: 'Screening candidate domains for spam signals, adult/gambling footprints, or toxic backlinks.' }
    ]
  },
  {
    group: 'Editorial Placement & Reporting',
    items: [
      { title: 'Backlink Quality Assessment', desc: 'Reviewing referring domain diversity and avoiding Private Blog Networks (PBNs).' },
      { title: 'Anchor Text Planning', desc: 'Balancing branded, natural phrase, and contextual anchors to keep profiles natural.' },
      { title: 'Contextual Link Placement', desc: 'Integrating references naturally inside helpful body paragraphs rather than footer spam.' },
      { title: 'Content Quality', desc: 'Writing informative, original editorial articles that publishers actually want to publish.' },
      { title: 'Publisher Outreach', desc: 'Manual, respectful outreach and topic pitching directly with site editors.' },
      { title: 'Guest Post Placement', desc: 'Coordinating publication, formatting, media, and editorial revisions cleanly.' },
      { title: 'Placement Reporting', desc: 'Transparent tracking sheet logging live URLs, anchor types, and link attributes.' }
    ]
  }
];

const evaluationCriteriaBars = [
  { label: 'Niche & Audience Relevance', vetted: 94, rejected: 22 },
  { label: 'Real Organic Search Trend', vetted: 88, rejected: 14 },
  { label: 'Low Spam & Clean History', vetted: 96, rejected: 18 },
  { label: 'Editorial Content Context', vetted: 92, rejected: 20 }
];

interface SamplePlacementRow {
  id: string;
  slotLabel: string;
  niche: string;
  drCheck: string;
  trafficCheck: string;
  spamCheck: string;
  anchorType: string;
  linkAttr: 'dofollow' | 'editorial';
  status: 'Published' | 'Editorial Review' | 'Outreach';
}

const sampleTrackingRows: SamplePlacementRow[] = [
  {
    id: 'gp-1',
    slotLabel: 'Sample Slot #01 (Template)',
    niche: 'SaaS & Web Engineering',
    drCheck: 'Vetted per campaign',
    trafficCheck: 'Verified organic',
    spamCheck: 'Low risk screened',
    anchorType: 'Branded / Natural',
    linkAttr: 'dofollow',
    status: 'Published'
  },
  {
    id: 'gp-2',
    slotLabel: 'Sample Slot #02 (Template)',
    niche: 'Small Business Tech',
    drCheck: 'Vetted per campaign',
    trafficCheck: 'Verified organic',
    spamCheck: 'Low risk screened',
    anchorType: 'Partial Phrase',
    linkAttr: 'dofollow',
    status: 'Editorial Review'
  },
  {
    id: 'gp-3',
    slotLabel: 'Sample Slot #03 (Template)',
    niche: 'Digital Marketing Journal',
    drCheck: 'Vetted per campaign',
    trafficCheck: 'Verified organic',
    spamCheck: 'Low risk screened',
    anchorType: 'Contextual Guide',
    linkAttr: 'editorial',
    status: 'Outreach'
  },
  {
    id: 'gp-4',
    slotLabel: 'Sample Slot #04 (Template)',
    niche: 'E-Commerce Operations',
    drCheck: 'Vetted per campaign',
    trafficCheck: 'Verified organic',
    spamCheck: 'Low risk screened',
    anchorType: 'Branded URL',
    linkAttr: 'dofollow',
    status: 'Published'
  }
];

export default function GuestPostingSection({
  onContactService,
  onDownloadResource
}: GuestPostingSectionProps) {
  const [statusFilter, setStatusFilter] = useState<'All' | 'Published' | 'Editorial Review' | 'Outreach'>('All');

  const filteredRows =
    statusFilter === 'All'
      ? sampleTrackingRows
      : sampleTrackingRows.filter((row) => row.status === statusFilter);

  return (
    <div id="service-guest-posting" className="scroll-mt-24 space-y-6">
      <ServiceHeroHeader
        indexLabel="04. Guest Posting"
        categoryLabel="Niche Outreach · Authority Vetting · Transparent Reporting"
        title="Ethical Niche Guest Posting & Quality-Screened Editorial Placements"
        subtitle="Build relevant industry authority and referral visibility through real niche websites vetted for organic readership, low spam risk, and natural editorial context—with zero fake metrics or automated link schemes."
        accentColor="rose"
        primaryCtaLabel="Discuss Outreach Campaign"
        onPrimaryCta={() => onContactService('Guest Posting')}
        whatsappMessage="Hi Fahad, I want to discuss an ethical Guest Posting & Website Outreach campaign."
        highlights={[
          { label: 'Outreach Model', value: '100% Manual & Niche-First' },
          { label: 'Quality Checks', value: 'DR / DA / Traffic / Spam' },
          { label: 'Placement Context', value: 'In-Article Editorial' },
          { label: 'Reporting', value: 'Full Live URL Sheet' }
        ]}
      />

      {/* Website Metrics Evaluation Dashboard & Quality Comparison Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: How Website Quality Is Evaluated (4 Core Metric Pillars) */}
        <div className="lg:col-span-6 p-5 sm:p-6 rounded-3xl bg-[#0b101e]/85 border border-white/[0.08] space-y-4">
          <div>
            <div className="text-xs font-mono text-rose-400">Website Metrics Vetting Dashboard</div>
            <h4 className="font-display text-white text-lg font-bold mt-0.5">
              How Every Candidate Website Is Screened Before Outreach
            </h4>
            <p className="text-slate-400 text-xs mt-1 leading-relaxed">
              We never shortlist sites based on a single metric alone. Every publication is reviewed across four qualitative and quantitative checks before pitching.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              {
                title: 'DR & DA Cross-Check',
                desc: 'Compare Domain Rating (DR) & Domain Authority (DA) together to avoid artificially inflated metrics.',
                icon: BarChart3
              },
              {
                title: 'Organic Traffic Check',
                desc: 'Confirm the site ranks for real topical keywords and maintains consistent search visitors.',
                icon: Search
              },
              {
                title: 'Spam Score Screening',
                desc: 'Inspect outbound link ratio, toxic anchor footprints, and indexation integrity.',
                icon: ShieldCheck
              },
              {
                title: 'Editorial Context Check',
                desc: 'Ensure articles are written for real readers with natural anchor text and contextual placement.',
                icon: FileText
              }
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="p-3.5 rounded-2xl bg-[#050811]/90 border border-white/[0.07]"
                >
                  <div className="flex items-center space-x-2 mb-1.5">
                    <Icon className="w-4 h-4 text-rose-400 shrink-0" />
                    <span className="text-xs font-semibold text-white">{card.title}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Website Quality Comparison Chart */}
        <div className="lg:col-span-6 p-5 sm:p-6 rounded-3xl bg-[#0b101e]/85 border border-white/[0.08] flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <div className="text-xs font-mono text-rose-400">Quality Comparison Benchmark</div>
                <h4 className="font-display text-white text-lg font-bold">
                  Approved Editorial Site vs. Rejected Link Farm
                </h4>
              </div>
              <div className="flex items-center gap-3 text-[11px] font-mono">
                <span className="text-emerald-400">■ Approved Criteria</span>
                <span className="text-slate-500">■ Rejected Pattern</span>
              </div>
            </div>

            <div className="space-y-4">
              {evaluationCriteriaBars.map((bar) => (
                <div key={bar.label} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-200 font-medium">{bar.label}</span>
                    <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                      Target: <strong className="text-emerald-400">{bar.vetted}%</strong> vs Rejected: {bar.rejected}%
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="h-2 rounded-full bg-white/[0.05] overflow-hidden">
                      <div
                        style={{ width: `${bar.vetted}%` }}
                        className="h-full bg-emerald-400/85 rounded-full"
                      />
                    </div>
                    <div className="h-1.5 rounded-full bg-white/[0.04] overflow-hidden">
                      <div
                        style={{ width: `${bar.rejected}%` }}
                        className="h-full bg-rose-500/45 rounded-full"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 p-3.5 rounded-2xl bg-[#050811]/90 border border-white/[0.07] flex items-start space-x-2.5 text-xs text-slate-300">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-white">Transparency Notice:</strong> We never invent domain metrics, claim fake publisher partnerships, or guarantee specific Google ranking positions. Candidate sites are always shared for your review before publication.
            </p>
          </div>
        </div>
      </div>

      {/* Placement Tracking Table & Backlink Reporting Interface */}
      <div className="p-5 sm:p-7 rounded-3xl bg-[#0b101e]/85 border border-white/[0.08]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          <div>
            <div className="text-xs font-mono text-rose-400">
              Backlink Reporting Interface · Sample Template Format
            </div>
            <h4 className="font-display text-white text-lg sm:text-xl font-bold mt-0.5">
              Placement Tracking & Campaign Reporting Sheet
            </h4>
            <p className="text-slate-400 text-xs mt-1">
              Illustrative reporting layout showing how every outreach stage, anchor plan, and live link is tracked for clients. Real domain URLs are curated per niche.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 p-1 rounded-xl bg-[#050811] border border-white/[0.08]">
              {(['All', 'Published', 'Editorial Review', 'Outreach'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    statusFilter === status
                      ? 'bg-rose-400 text-slate-950 font-semibold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                onDownloadResource(
                  'guest-posting-report-template.csv',
                  `Campaign Slot,Target Niche,DR/DA Check,Traffic Verification,Spam Screening,Anchor Type,Link Attribute,Status\n"Sample Slot #01","SaaS & Web Engineering","Vetted per campaign","Verified organic","Low risk screened","Branded / Natural",dofollow,Published\n"Sample Slot #02","Small Business Tech","Vetted per campaign","Verified organic","Low risk screened","Partial Phrase",dofollow,Editorial Review\n"Sample Slot #03","Digital Marketing Journal","Vetted per campaign","Verified organic","Low risk screened","Contextual Guide",editorial,Outreach`,
                  'text/csv'
                )
              }
              className="px-3 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-slate-200 text-xs font-medium flex items-center space-x-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Template CSV</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/[0.07] bg-[#050811]/85">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead className="bg-[#080d1a] text-slate-400 font-mono text-[11px] border-b border-white/[0.08]">
              <tr>
                <th className="p-3.5 font-medium">Campaign Slot</th>
                <th className="p-3.5 font-medium">Target Niche</th>
                <th className="p-3.5 font-medium">Authority & Traffic Check</th>
                <th className="p-3.5 font-medium">Spam Screening</th>
                <th className="p-3.5 font-medium">Anchor Plan</th>
                <th className="p-3.5 font-medium">Attribute</th>
                <th className="p-3.5 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05] text-slate-300">
              {filteredRows.map((row) => (
                <tr key={row.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-3.5 font-semibold text-white">{row.slotLabel}</td>
                  <td className="p-3.5">{row.niche}</td>
                  <td className="p-3.5 font-mono text-[11px] text-slate-400">
                    {row.drCheck} · {row.trafficCheck}
                  </td>
                  <td className="p-3.5 text-emerald-400 font-mono text-[11px]">{row.spamCheck}</td>
                  <td className="p-3.5">{row.anchorType}</td>
                  <td className="p-3.5 font-mono text-sky-300">{row.linkAttr}</td>
                  <td className="p-3.5 font-medium">
                    <span
                      className={
                        row.status === 'Published'
                          ? 'text-emerald-400'
                          : row.status === 'Editorial Review'
                          ? 'text-amber-300'
                          : 'text-sky-300'
                      }
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Expandable 14 Capabilities Scope */}
      <ExpandableSpecDrawer
        title="Full Guest Posting Scope (All 14 Research, Vetting & Outreach Capabilities)"
        summary="Inspect every step we handle from niche research and DR/DA vetting to contextual placement and reporting."
        icon={Link2}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {capabilityGroups.map((grp) => (
            <div key={grp.group} className="space-y-3">
              <div className="text-xs font-mono text-rose-400">{grp.group}</div>
              <div className="space-y-2.5">
                {grp.items.map((item) => (
                  <div
                    key={item.title}
                    className="p-3 rounded-xl bg-[#0b101e] border border-white/[0.07] flex items-start space-x-2.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-semibold text-white">{item.title}</div>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ExpandableSpecDrawer>

      {/* Process Workflow */}
      <ServiceWorkflow
        heading="6-Step Ethical Guest Posting Process"
        subheading="Manual outreach focused on topical fit, editorial quality, and transparent client approval."
        accentText="text-rose-400"
        steps={[
          { step: '01', title: 'Niche Research', description: 'Map relevant industry blogs and active digital publications.' },
          { step: '02', title: 'Quality Audit', description: 'Screen DR, DA, real organic traffic, and spam score signals.' },
          { step: '03', title: 'Anchor Plan', description: 'Select balanced anchor text and target URLs matching page intent.' },
          { step: '04', title: 'Editorial Draft', description: 'Write original, helpful articles tailored to host audience.' },
          { step: '05', title: 'Outreach & Edit', description: 'Pitch site editors manually and coordinate publication.' },
          { step: '06', title: 'Live Report', description: 'Share live URLs, attributes, and placement verification.' }
        ]}
      />

      {/* Illustrative Link Vetting Quality Deltas */}
      <SemanticMetricComparisonCard
        title="Outreach Vetting Impact Benchmarks (Sample Model)"
        subtitle="Comparing unvetted bulk placements against quality-screened niche editorial outreach."
        isSample={true}
        rows={[
          {
            label: 'Topical Niche Relevance Fit',
            previousPercent: 32,
            currentPercent: 94,
            higherIsBetter: true,
            note: 'Shortlisting only genuine industry blogs read by target buyers'
          },
          {
            label: 'Natural Anchor & Editorial Context',
            previousPercent: 40,
            currentPercent: 96,
            higherIsBetter: true,
            note: 'Branded & phrase anchors placed inside helpful body content'
          },
          {
            label: 'PBN & Spam Footprint Exposure',
            previousPercent: 68,
            currentPercent: 4,
            higherIsBetter: false,
            note: 'Pre-outreach spam screening filters out toxic link farms'
          },
          {
            label: 'Pre-Publish Client Approval Control',
            previousPercent: 100,
            currentPercent: 100,
            higherIsBetter: true,
            note: 'Every campaign requires scope & anchor sign-off before pitching'
          }
        ]}
      />

      {/* Guest Posting Capabilities, Client Mistakes, Solutions & Dynamic Order Configurator */}
      <ServiceAdvisoryAndOrderSystem serviceId="guest-posting" />

      {/* Deliverables & CTA */}
      <ServiceDeliverablesAndTools
        deliverables={[
          'Pre-outreach candidate review list vetted for niche relevance & spam safety',
          'Original editorial articles written to publisher guidelines',
          'Contextual in-content backlink placement with balanced anchor plan',
          'Transparent placement tracking spreadsheet with verified live URLs'
        ]}
        benefits={[
          'Zero PBNs, link farms, or automated spam networks that risk penalties',
          'Referral visibility from websites with genuine niche readership',
          'Natural backlink profile supporting long-term SEO credibility',
          'Full visibility before publication—you approve the scope and anchors'
        ]}
        tools={['Manual Editorial Outreach', 'DR / DA Authority Checks', 'Organic Traffic Screening', 'Spam Risk Audits', 'Anchor Ratio Mapping', 'Placement Tracking Sheets']}
        ctaTitle="Need Clean, Niche-Relevant Guest Post Outreach?"
        ctaDescription="Share your website niche and target pages. I will outline a realistic, transparent outreach and placement plan."
        ctaButtonText="Plan Guest Posting Campaign"
        onCtaClick={() => onContactService('Guest Posting')}
        whatsappText="Hi Fahad, I want to discuss an ethical Guest Posting campaign for my website."
      />

      {/* Guest Posting-Only FAQs */}
      <ServiceSpecificFaq
        serviceTitle="Guest Posting"
        accentText="text-rose-400"
        items={guestPostingFaqs}
      />
    </div>
  );
}
