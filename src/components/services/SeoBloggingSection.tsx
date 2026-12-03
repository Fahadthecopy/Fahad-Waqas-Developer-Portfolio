/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  PenTool,
  Search,
  Layers,
  Target,
  FileText,
  Calendar,
  Download,
  CheckCircle2,
  BookOpen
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

interface SeoBloggingSectionProps {
  onContactService: (serviceName: string) => void;
  onDownloadResource: (filename: string, content: string, fileType?: string) => void;
}

const bloggingCapabilities = [
  {
    title: 'SEO Blog Writing',
    desc: 'Clear, human-written articles structured around reader clarity, verified facts, and natural keyword placement.',
    icon: PenTool
  },
  {
    title: 'Content Research',
    desc: 'Reviewing competing ranking articles, audience pain points, and credible industry references before drafting.',
    icon: Search
  },
  {
    title: 'Blog Topic Research',
    desc: 'Finding helpful informational and commercial comparison topics your target customers actively search.',
    icon: BookOpen
  },
  {
    title: 'Blog Content Strategy',
    desc: 'Connecting pillar guides and supporting articles cleanly to your primary business service pages.',
    icon: Layers
  },
  {
    title: 'Search Intent Optimization',
    desc: 'Matching introduction depth, examples, and formatting directly to why the visitor searched that query.',
    icon: Target
  },
  {
    title: 'Heading Optimization (H1–H3)',
    desc: 'Clean H1–H3 blog structure, scannable bullet points, FAQ blocks, and clear visual pacing for mobile readers.',
    icon: FileText
  },
  {
    title: 'On-Page Blog Optimization',
    desc: 'SEO title tags, meta descriptions, image alt attributes, clean slugs, and contextual internal links.',
    icon: CheckCircle2
  },
  {
    title: 'Content Planning & Calendars',
    desc: 'Structured monthly publishing schedules aligned with priority topics and seasonal search trends.',
    icon: Calendar
  }
];

const structureAnatomy = [
  {
    id: 'hook',
    label: 'H1 & Search-Intent Hook',
    role: '01 · First 5 Seconds',
    detail: 'Matches the exact search query immediately in plain language without robotic filler, setting reader expectation clearly.'
  },
  {
    id: 'hierarchy',
    label: 'Logical H2 / H3 Outline',
    role: '02 · Skimmable Hierarchy',
    detail: 'Breaks complex answers into clean subsections so both mobile readers and Google crawlers parse key subtopics effortlessly.'
  },
  {
    id: 'links',
    label: 'Internal Links & Image Alt',
    role: '03 · Site Equity & Media',
    detail: 'Links naturally from helpful explanations directly to relevant service pages, supported by descriptive image alt attributes.'
  },
  {
    id: 'cta',
    label: 'FAQ Block & Next Step CTA',
    role: '04 · Reader Conversion',
    detail: 'Answers follow-up buyer questions cleanly and guides interested readers toward contacting your business.'
  }
];

const seoBloggingFaqs = [
  {
    question: 'How does your SEO blog writing differ from unedited AI articles?',
    answer: 'Every article follows human editorial research, verified search intent alignment, logical H1–H3 structure, clear practical examples, and clean internal linking—avoiding repetitive filler or keyword stuffing.'
  },
  {
    question: 'Do you handle both blog topic planning and on-page optimization?',
    answer: 'Yes. Each post can include topic & intent research, structured outlines, SEO title & meta description tags, H1–H3 headings, image alt text, and internal link recommendations.'
  },
  {
    question: 'Can you also build or redesign my blogging website?',
    answer: 'Yes. We offer dedicated Blogging Website Packages (Basic PKR 15,000, Standard PKR 25,000, Advanced PKR 30,000) featuring clean categories, organized headings, images, and fast mobile layouts.'
  },
  {
    question: 'How do blog articles help generate business leads rather than just readers?',
    answer: 'We focus on commercial and problem-solving search intent, connecting supporting guides via contextual internal links and clear CTAs straight to your service pages.'
  }
];

export default function SeoBloggingSection({
  onContactService,
  onDownloadResource
}: SeoBloggingSectionProps) {
  const [activePart, setActivePart] = useState<string>('hook');
  const selectedAnatomy =
    structureAnatomy.find((part) => part.id === activePart) || structureAnatomy[0];

  return (
    <div id="service-seo-blogging" className="scroll-mt-24 space-y-6">
      <ServiceHeroHeader
        indexLabel="05. SEO Blogging"
        categoryLabel="Content Strategy · Blog Structure · On-Page Optimization"
        title="Search-Intent SEO Blogging & Structured Publishing Systems"
        subtitle="Well-researched, human-edited articles and clean blogging websites designed to answer real customer questions, hold reader attention on mobile, and guide traffic toward your core services."
        accentColor="emerald"
        primaryCtaLabel="Order SEO Blogging"
        onPrimaryCta={() => onContactService('SEO Blogging')}
        whatsappMessage="Hi Fahad, I want to discuss SEO Blog Writing or a Blogging Website package!"
        highlights={[
          { label: 'Blog Websites', value: 'PKR 15,000 – 30,000' },
          { label: 'Article Workflow', value: '12-Step Editorial Pipeline' },
          { label: 'Formatting', value: 'H1–H3 + Internal Links + FAQ' },
          { label: 'Focus', value: 'Search Intent & Clarity' }
        ]}
      />

      {/* Interactive Blog Structure Blueprint & Blogging Website Packages */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Interactive Blog Anatomy */}
        <div className="lg:col-span-7 p-5 sm:p-6 rounded-3xl bg-[#0b101e]/85 border border-white/[0.08] space-y-4">
          <div>
            <div className="text-xs font-mono text-emerald-400">Interactive Blog Structure</div>
            <h4 className="font-display text-white text-lg font-bold mt-0.5">
              Anatomy of an Intent-Optimized Blog Post
            </h4>
            <p className="text-slate-400 text-xs mt-1">
              Click each structural layer to see how articles are formatted for readers and search engines.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {structureAnatomy.map((part) => {
              const active = activePart === part.id;
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setActivePart(part.id)}
                  className={`p-3.5 rounded-2xl text-left border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#050811] border-emerald-400/50 text-white'
                      : 'bg-[#050811]/60 border-white/[0.07] text-slate-300 hover:border-white/[0.15]'
                  }`}
                >
                  <div className="text-[11px] font-mono text-emerald-400">{part.role}</div>
                  <div className="text-xs sm:text-sm font-semibold mt-0.5">{part.label}</div>
                </button>
              );
            })}
          </div>

          <div className="p-4 rounded-2xl bg-[#050811]/90 border border-white/[0.07]">
            <div className="text-xs font-mono text-emerald-400">{selectedAnatomy.role}</div>
            <div className="text-sm font-semibold text-white mt-0.5">{selectedAnatomy.label}</div>
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{selectedAnatomy.detail}</p>
          </div>
        </div>

        {/* Relevant Blog Formatting Examples & Download */}
        <div className="lg:col-span-5 p-5 sm:p-6 rounded-3xl bg-[#0b101e]/85 border border-white/[0.08] flex flex-col justify-between space-y-4">
          <div>
            <div className="text-xs font-mono text-emerald-400">Relevant Examples</div>
            <h4 className="font-display text-white text-lg font-bold mt-0.5">
              Structured H1–H3 Blog Article Samples
            </h4>
            <div className="mt-3 p-4 rounded-2xl bg-[#050811]/90 border border-white/[0.07] font-mono text-[11px] text-slate-300 space-y-2 max-h-52 overflow-y-auto leading-relaxed">
              <p className="text-emerald-400 font-semibold">
                # H1: How Core Web Vitals Affect Mobile Conversions
              </p>
              <p>
                A slow mobile page loses visitors before they even read your offer. Focusing on LCP, INP, and CLS builds faster browsing...
              </p>
              <p className="text-sky-300 font-semibold">
                ## H2: 1. Optimizing Largest Contentful Paint (LCP)
              </p>
              <p>
                Compress hero assets into WebP and remove render-blocking CSS so core content paints under 2.5 seconds...
              </p>
              <p className="text-indigo-300 font-semibold">
                ### H3: Practical Checklist & Internal Service Link
              </p>
              <p>
                · Link supporting guides internally to Complete SEO & Web Development pages cleanly.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() =>
                onDownloadResource(
                  'seo-blogging-sample-article.md',
                  `# How Core Web Vitals Affect Mobile Conversions\n\n## Search Intent & Brief\n- Primary Keyword: Core Web Vitals mobile speed\n- Secondary Keywords: LCP optimization, CLS layout shift\n\n## 1. Why Speed Matters for Business Leads\nVisitors on 4G mobile connections leave slow pages within seconds...\n\n### Heading Optimization (H1–H3)\n- Clear topic clarity for readers and bots\n\n## 2. Practical Checklist\n- Compress hero images cleanly\n- Reserve explicit height/width attributes\n- Link supporting guides internally to service pages`
                )
              }
              className="flex-1 py-2.5 px-3.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-semibold text-xs transition-colors flex items-center justify-center space-x-1.5 cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Example (.MD)</span>
            </button>
          </div>
        </div>
      </div>

      {/* 8 Core SEO Blogging Capabilities */}
      <div className="p-5 sm:p-7 rounded-3xl bg-[#0b101e]/80 border border-white/[0.08]">
        <div className="mb-5">
          <div className="text-xs font-mono text-emerald-400">Editorial & Content Scope</div>
          <h4 className="font-display text-white text-lg sm:text-xl font-bold mt-0.5">
            What SEO Blogging Covers (8 Core Pillars)
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {bloggingCapabilities.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-4 rounded-2xl bg-[#050811]/85 border border-white/[0.07] hover:border-emerald-400/35 transition-colors"
              >
                <div className="flex items-center space-x-2 mb-2">
                  <Icon className="w-4 h-4 text-emerald-400 shrink-0" />
                  <h5 className="text-white text-sm font-semibold">{item.title}</h5>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Content Planning Workflow */}
      <ServiceWorkflow
        heading="SEO Blogging Content Planning & Writing Workflow"
        subheading="Every article moves through structured research, writing, on-page formatting, and editorial review."
        accentText="text-emerald-400"
        steps={[
          { step: '01', title: 'Topic Research', description: 'Select relevant niche topics aligned with buyer questions.' },
          { step: '02', title: 'Intent Check', description: 'Verify whether readers want a guide, checklist, or comparison.' },
          { step: '03', title: 'Outline H1–H3', description: 'Draft clear headings and logical talking points first.' },
          { step: '04', title: 'Human Drafting', description: 'Write concise, helpful prose backed by practical examples.' },
          { step: '05', title: 'On-Page SEO', description: 'Add meta tags, clean URLs, internal links, alt tags & FAQ.' },
          { step: '06', title: 'Publish Ready', description: 'Deliver clean Markdown, HTML, or live CMS blog formatting.' }
        ]}
      />

      {/* Expandable Blogging Website Packages */}
      <ExpandableSpecDrawer
        title="Blogging Website Development Packages (PKR 15,000 – 30,000)"
        summary="Inspect complete blogging portal packages with structured headings, categories, media & SEO formatting."
        icon={PenTool}
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {[
            {
              name: '1. Basic Blogging Website',
              price: 'PKR 15,000',
              desc: 'Simple, clean blog layout with proper H1–H3 headings, images & core reading experience.'
            },
            {
              name: '2. Standard Blogging Website',
              price: 'PKR 25,000',
              desc: 'Organized categories, internal links, media integration & responsive user-friendly design.'
            },
            {
              name: '3. Advanced Blogging Website',
              price: 'PKR 30,000',
              desc: 'Custom blog layout, structured content sections, newsletter hooks & high aesthetic polish.'
            }
          ].map((pkg) => (
            <div key={pkg.name} className="p-4 rounded-xl bg-[#0b101e] border border-white/[0.08]">
              <div className="text-xs font-semibold text-white">{pkg.name}</div>
              <div className="text-sm font-mono font-bold text-emerald-400 mt-1 tabular-nums">
                {pkg.price}
              </div>
              <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">{pkg.desc}</p>
            </div>
          ))}
        </div>
      </ExpandableSpecDrawer>

      {/* Illustrative Editorial Quality Delta Benchmarks */}
      <SemanticMetricComparisonCard
        title="SEO Blog Editorial Quality Comparison (Sample Model)"
        subtitle="Comparing raw generic drafts against intent-researched, structured publishing standards."
        isSample={true}
        rows={[
          {
            label: 'H1–H3 & Mobile Scan Readiness',
            previousPercent: 44,
            currentPercent: 97,
            higherIsBetter: true,
            note: 'Organized subheadings, FAQ sections & concise readable blocks'
          },
          {
            label: 'Internal Service Link Integration',
            previousPercent: 25,
            currentPercent: 92,
            higherIsBetter: true,
            note: 'Connecting educational articles cleanly back to revenue pages'
          },
          {
            label: 'Keyword Stuffing & Filler Ratio',
            previousPercent: 52,
            currentPercent: 6,
            higherIsBetter: false,
            note: 'Human editing replaces repetitive padding with practical examples'
          },
          {
            label: 'Brand Tone Consistency',
            previousPercent: 100,
            currentPercent: 100,
            higherIsBetter: true,
            note: 'Editorial style rules preserved across every published article'
          }
        ]}
      />

      {/* SEO Blogging Capabilities, Client Mistakes, Solutions & Dynamic Order Configurator */}
      <ServiceAdvisoryAndOrderSystem serviceId="seo-blogging" />

      {/* Deliverables & CTA */}
      <ServiceDeliverablesAndTools
        deliverables={[
          'Intent-matched SEO blog articles formatted with clean H1–H3 structure',
          'Custom Meta Title, Meta Description & URL slug recommendations',
          'Contextual internal linking map connecting blogs to service pages',
          'Clean Markdown, HTML, or CMS-ready publishing format'
        ]}
        benefits={[
          'Attracts qualified readers searching for practical solutions',
          'Easy mobile reading experience with short paragraphs & clear subheadings',
          'Zero keyword stuffing or repetitive unedited filler copy',
          'Consistent monthly content calendar aligned with your offers'
        ]}
        tools={[
          'Topic & SERP Research',
          'Content Strategy Sheets',
          'On-Page Tag Optimization',
          'Markdown / HTML Formatting',
          'Internal Link Mapping',
          'FAQ Schema Structuring'
        ]}
        ctaTitle="Need SEO Blog Content or a Custom Blog Portal?"
        ctaDescription="Share your website topic and publishing frequency—I will plan structured articles or set up a complete blog site."
        ctaButtonText="Order SEO Blogging"
        onCtaClick={() => onContactService('SEO Blogging')}
        whatsappText="Hi Fahad, I want to discuss SEO Blog Writing or a Blogging Website package."
      />

      {/* SEO Blogging-Only FAQs */}
      <ServiceSpecificFaq
        serviceTitle="SEO Blogging"
        accentText="text-emerald-400"
        items={seoBloggingFaqs}
      />
    </div>
  );
}
