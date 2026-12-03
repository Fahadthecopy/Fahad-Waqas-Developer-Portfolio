/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Globe,
  Code2,
  Server,
  Layers,
  Smartphone,
  Building2,
  UserSquare2,
  Layout,
  ShoppingCart,
  RefreshCw,
  Gauge,
  Palette,
  Plug,
  Monitor,
  Tablet,
  Database,
  FileCode,
  Download,
  AlertTriangle,
  ArrowUpRight,
  Wrench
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

const webDevFaqs = [
  {
    question: 'What technologies do you use for Frontend, Backend, and Full-Stack websites?',
    answer: 'Frontend interfaces are built with React, TypeScript, Tailwind CSS, Bootstrap, HTML5, and modern JavaScript. Backend systems and REST APIs run on PHP, Laravel, or Node.js connected cleanly to MySQL, Firebase, or MongoDB databases.'
  },
  {
    question: 'Can you customize or redesign my existing website and remove unwanted features?',
    answer: 'Yes. If you already have a live site or existing codebase, I audit the layout and backend logic, remove bloated plugins or unnecessary options, modernize UI responsiveness, and keep the structure clean and fast.'
  },
  {
    question: 'Do you test responsive websites across phones, tablets, and desktops?',
    answer: 'Every build is verified from 320px mobile screens up to 1440px+ desktop viewports so navigation menus, cards, tables, and contact forms render cleanly with zero horizontal overflow.'
  },
  {
    question: 'What is included in your E-commerce and Landing Page builds?',
    answer: 'Landing pages focus on clear messaging, speed, and lead capture. E-commerce builds cover organized product catalogs, cart state, checkout/webhook integration, and manageable admin views.'
  }
];

interface WebDevelopmentSectionProps {
  onContactService: (serviceName: string) => void;
  onOpenCodeModal: (modal: { title: string; type: string; details: string }) => void;
  onDownloadResource: (filename: string, content: string, fileType?: string) => void;
}

const capabilityGroups = [
  {
    id: 'builds',
    label: 'Websites & Products',
    items: [
      {
        title: 'Business Websites',
        plainDesc: 'Professional company sites built to present your brand clearly and convert visitors into inquiries.',
        icon: Building2
      },
      {
        title: 'Portfolio Websites',
        plainDesc: 'Clean personal showcases designed to highlight projects, skills, and client credibility.',
        icon: UserSquare2
      },
      {
        title: 'Landing Pages',
        plainDesc: 'Focused single-page layouts structured around clear messaging and high lead capture.',
        icon: Layout
      },
      {
        title: 'E-commerce Websites',
        plainDesc: 'Online stores with structured catalogs, cart workflows, order tracking, and clean admin control.',
        icon: ShoppingCart
      }
    ]
  },
  {
    id: 'engineering',
    label: 'Frontend, Backend & APIs',
    items: [
      {
        title: 'Frontend Development',
        plainDesc: 'Interactive, accessible user interfaces using React, TypeScript, Tailwind CSS, and modern HTML/JS.',
        icon: Code2
      },
      {
        title: 'Backend Development',
        plainDesc: 'Reliable server logic, secure authentication, and relational databases built with PHP, Laravel, Node.js, and MySQL.',
        icon: Server
      },
      {
        title: 'Full-Stack Development',
        plainDesc: 'End-to-end engineering connecting polished user interfaces directly to live databases and admin panels.',
        icon: Layers
      },
      {
        title: 'API Integration',
        plainDesc: 'Connecting payment gateways, CRMs, webhooks, and external REST APIs cleanly with error handling.',
        icon: Plug
      }
    ]
  },
  {
    id: 'experience',
    label: 'Responsive UI & Upgrades',
    items: [
      {
        title: 'Responsive Website Development',
        plainDesc: 'Fluid layouts tested across mobile phones (320px+), tablets, laptops, and desktop screens.',
        icon: Smartphone
      },
      {
        title: 'UI/UX Development',
        plainDesc: 'Turning ideas or design mockups into structured, intuitive navigation and legible page hierarchies.',
        icon: Palette
      },
      {
        title: 'Website Redesign',
        plainDesc: 'Modernizing outdated websites by cleaning up clutter, improving layout hierarchy, and updating visuals.',
        icon: RefreshCw
      },
      {
        title: 'Website Optimization',
        plainDesc: 'Improving page load speed, asset sizing, database queries, and runtime reliability.',
        icon: Gauge
      }
    ]
  }
];

const stackColumns = [
  {
    layer: 'Frontend Layer',
    desc: 'What visitors see and interact with',
    tech: ['HTML5 & Semantic Markup', 'CSS3 / Tailwind CSS / Bootstrap', 'JavaScript (ES6+) / TypeScript', 'React.js SPA Architecture']
  },
  {
    layer: 'Backend & API Layer',
    desc: 'Business logic, forms & authentication',
    tech: ['PHP Core & Laravel Framework', 'Node.js & Express REST APIs', 'Role-Based Auth & Sessions', 'Webhook & Payment Gateways']
  },
  {
    layer: 'Data & Deployment',
    desc: 'Storage, speed & live hosting',
    tech: ['MySQL Relational Schemas', 'Firebase / MongoDB Storage', 'Git & GitHub Version Control', 'SSL, Domain & cPanel / VPS Deploy']
  }
];

const devSnippets = [
  {
    title: 'Responsive Header & Grid Architecture',
    tag: 'HTML5 / Tailwind CSS',
    desc: 'Mobile-first responsive layout scaling smoothly from 320px phones to 1440px desktops.',
    code: `<header class="w-full border-b border-white/10 bg-[#050811]">\n  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">\n    <a href="#home" class="font-bold text-white whitespace-nowrap">Brand Studio</a>\n    <nav class="hidden lg:flex items-center gap-6 text-sm text-slate-300">\n      <a href="#services" class="hover:text-white">Services</a>\n      <a href="#projects" class="hover:text-white">Projects</a>\n      <a href="#contact" class="hover:text-white">Contact</a>\n    </nav>\n  </div>\n</header>`
  },
  {
    title: 'Parameterized PHP + MySQL CRUD Handler',
    tag: 'PHP / PDO / MySQL',
    desc: 'SQL-injection safe database access using prepared statements and structured validation.',
    code: `<?php\n$stmt = $pdo->prepare(\n  "INSERT INTO client_orders (client_name, email, service_type, created_at) VALUES (:name, :email, :service, NOW())"\n);\n$stmt->execute([\n  ':name' => trim($_POST['name']),\n  ':email' => filter_var($_POST['email'], FILTER_VALIDATE_EMAIL),\n  ':service' => trim($_POST['service'])\n]);`
  },
  {
    title: 'Resilient REST API & Webhook Middleware',
    tag: 'Node.js / Express',
    desc: 'Verified JSON request handling with clean HTTP status responses and error logging.',
    code: `app.post('/api/inquiries', async (req, res) => {\n  const { name, email, scope } = req.body;\n  if (!name || !email) {\n    return res.status(400).json({ error: 'Name and email are required.' });\n  }\n  return res.status(201).json({ status: 'received', scope });\n});`
  }
];

export default function WebDevelopmentSection({
  onContactService,
  onOpenCodeModal,
  onDownloadResource
}: WebDevelopmentSectionProps) {
  const [selectedGroup, setSelectedGroup] = useState<'all' | 'builds' | 'engineering' | 'experience'>('all');
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  const visibleGroups =
    selectedGroup === 'all'
      ? capabilityGroups
      : capabilityGroups.filter((g) => g.id === selectedGroup);

  return (
    <div id="service-web-dev" className="scroll-mt-24 space-y-6">
      <ServiceHeroHeader
        indexLabel="01. Web Development"
        categoryLabel="Frontend · Backend · Full-Stack & Redesign"
        title="Custom Websites & Full-Stack Web Applications Built for Clarity & Speed"
        subtitle="From focused business landing pages and portfolios to database-powered e-commerce systems, redesigns, and API integrations—engineered cleanly for every screen size."
        accentColor="sky"
        primaryCtaLabel="Start Web Project"
        onPrimaryCta={() => onContactService('Web Development')}
        whatsappMessage="Hi Fahad, I want to discuss a Web Development project!"
        highlights={[
          { label: 'Core Packages', value: 'PKR 10,000 – 40,000' },
          { label: 'Viewport Support', value: '320px Mobile to 4K' },
          { label: 'Architecture', value: 'Frontend + Backend + DB' },
          { label: 'Existing Sites', value: 'Custom Redesign & Cleanup' }
        ]}
      />

      {/* Interactive Responsive Device Preview + Architecture Visualization */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Responsive Device Preview */}
        <div className="lg:col-span-7 p-5 sm:p-6 rounded-3xl bg-[#0b101e]/85 border border-white/[0.08] flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <div className="text-xs font-mono text-sky-400">Interactive Device Preview</div>
                <h4 className="font-display text-white text-lg font-bold">
                  How Your Website Adapts Across Screens
                </h4>
              </div>

              <div className="flex items-center gap-1 p-1 rounded-xl bg-[#050811] border border-white/[0.08] w-fit">
                {[
                  { id: 'desktop' as const, label: 'Desktop', icon: Monitor },
                  { id: 'tablet' as const, label: 'Tablet', icon: Tablet },
                  { id: 'mobile' as const, label: 'Mobile', icon: Smartphone }
                ].map((dev) => {
                  const Icon = dev.icon;
                  const active = previewDevice === dev.id;
                  return (
                    <button
                      key={dev.id}
                      type="button"
                      onClick={() => setPreviewDevice(dev.id)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center space-x-1.5 transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-sky-400 text-slate-950 font-semibold'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{dev.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Simulated Device Viewport Frame */}
            <div className="p-4 rounded-2xl bg-[#050811] border border-white/[0.06] flex justify-center">
              <div
                className={`rounded-xl border border-white/[0.1] bg-[#0d1426] p-3.5 transition-all duration-200 ${
                  previewDevice === 'desktop'
                    ? 'w-full'
                    : previewDevice === 'tablet'
                    ? 'w-full max-w-md'
                    : 'w-full max-w-[260px]'
                }`}
              >
                {/* Simulated Browser Chrome */}
                <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-white/[0.08]">
                  <div className="flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-slate-600" />
                    <span className="w-2 h-2 rounded-full bg-slate-600" />
                    <span className="w-2 h-2 rounded-full bg-slate-600" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 tabular-nums">
                    {previewDevice === 'desktop'
                      ? '1440px · 3-Col Layout'
                      : previewDevice === 'tablet'
                      ? '768px · 2-Col Tablet Grid'
                      : '375px · Mobile Stack'}
                  </span>
                </div>

                {/* Simulated Page Layout */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                    <span className="text-[11px] font-semibold text-white">ClientBrand</span>
                    {previewDevice === 'mobile' ? (
                      <span className="text-[10px] font-mono text-sky-400 border border-sky-400/30 px-1.5 py-0.5 rounded">
                        Menu
                      </span>
                    ) : (
                      <div className="flex items-center gap-3 text-[10px] text-slate-400">
                        <span>Services</span>
                        <span>Work</span>
                        <span className="text-sky-300 font-semibold">Contact</span>
                      </div>
                    )}
                  </div>

                  <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.05]">
                    <div className="text-xs font-semibold text-white">Clear Business Headline</div>
                    <div className="text-[11px] text-slate-400 mt-1">
                      Fast, legible presentation with zero horizontal overflow.
                    </div>
                  </div>

                  <div
                    className={`grid gap-2 ${
                      previewDevice === 'desktop'
                        ? 'grid-cols-3'
                        : previewDevice === 'tablet'
                        ? 'grid-cols-2'
                        : 'grid-cols-1'
                    }`}
                  >
                    {['Frontend UI', 'Backend API', 'Database Sync'].map((block) => (
                      <div
                        key={block}
                        className="p-2.5 rounded-lg bg-[#050811] border border-white/[0.06] text-[10px] font-mono text-slate-300"
                      >
                        {block}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-400 mt-4 leading-relaxed">
            Every build is verified across mobile, tablet, and desktop breakpoints so menus, forms, and checkout buttons remain usable on every device.
          </p>
        </div>

        {/* Right: Frontend / Backend Architecture Diagram */}
        <div className="lg:col-span-5 p-5 sm:p-6 rounded-3xl bg-[#0b101e]/85 border border-white/[0.08] flex flex-col justify-between">
          <div>
            <div className="text-xs font-mono text-sky-400">System Architecture</div>
            <h4 className="font-display text-white text-lg font-bold mb-4">
              Full-Stack Request & Data Flow
            </h4>

            <div className="space-y-3">
              {stackColumns.map((col, idx) => (
                <div
                  key={col.layer}
                  className="p-3.5 rounded-2xl bg-[#050811]/90 border border-white/[0.07]"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-semibold text-white">
                      0{idx + 1}. {col.layer}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">{col.desc}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {col.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono text-sky-300 bg-white/[0.04] px-2 py-0.5 rounded border border-white/[0.06]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-400">
            <span>Architecture: Client → API → Database</span>
            <Database className="w-4 h-4 text-sky-400 shrink-0" />
          </div>
        </div>
      </div>

      {/* 12 Web Development Capabilities (Filterable & Easy to Scan) */}
      <div className="p-5 sm:p-7 rounded-3xl bg-[#0b101e]/80 border border-white/[0.08]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-mono text-sky-400">Complete Feature Scope</div>
            <h4 className="font-display text-white text-lg sm:text-xl font-bold">
              What Web Development Covers (12 Core Capabilities)
            </h4>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#050811] border border-white/[0.08] w-fit">
            {[
              { id: 'all' as const, label: 'All (12)' },
              { id: 'builds' as const, label: 'Websites' },
              { id: 'engineering' as const, label: 'Full-Stack & API' },
              { id: 'experience' as const, label: 'UI & Optimization' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedGroup(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                  selectedGroup === tab.id
                    ? 'bg-sky-400 text-slate-950 font-semibold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {visibleGroups.map((group) => (
            <div key={group.id}>
              <div className="text-xs font-mono text-slate-400 mb-3">{group.label}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="p-4 rounded-2xl bg-[#050811]/85 border border-white/[0.07] hover:border-sky-400/35 transition-colors duration-200"
                    >
                      <div className="flex items-center space-x-2.5 mb-2">
                        <Icon className="w-4 h-4 text-sky-400 shrink-0" />
                        <h5 className="text-white text-sm font-semibold">{item.title}</h5>
                      </div>
                      <p className="text-slate-400 text-xs leading-relaxed">{item.plainDesc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Process Timeline */}
      <ServiceWorkflow
        heading="Website Development Process Timeline"
        subheading="Clear stages from initial brief to live production launch."
        accentText="text-sky-400"
        steps={[
          { step: '01', title: 'Discovery', description: 'Define business goals, target audience, and page scope.' },
          { step: '02', title: 'Structure', description: 'Map responsive layout wireframes and clean navigation.' },
          { step: '03', title: 'Frontend', description: 'Code accessible, fast interfaces for desktop & mobile.' },
          { step: '04', title: 'Backend & API', description: 'Wire forms, authentication, MySQL database, and APIs.' },
          { step: '05', title: 'Optimize & QA', description: 'Verify Core Web Vitals, security, and cross-browser parity.' },
          { step: '06', title: 'Launch', description: 'Deploy live with clean codebase handover and support.' }
        ]}
      />

      {/* Relevant Web Development Projects Preview */}
      <div className="p-5 sm:p-7 rounded-3xl bg-[#0b101e]/85 border border-white/[0.08] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs font-mono text-sky-400">Relevant Projects</div>
            <h4 className="font-display text-white text-lg sm:text-xl font-bold mt-0.5">
              Featured Web Development Systems Built for Clients
            </h4>
          </div>
          <button
            type="button"
            onClick={() => {
              const el = document.getElementById('portfolio');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-xs font-semibold text-sky-300 hover:text-white flex items-center space-x-1 cursor-pointer w-fit"
          >
            <span>Explore Full Project Case Studies</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {[
            {
              title: 'Apex Business & CRM Portal',
              stack: 'React · TypeScript · REST API',
              summary: 'Multi-role client intake portal with clean dashboard controls, responsive mobile layout, and webhook sync.'
            },
            {
              title: 'Modern E-Commerce Storefront',
              stack: 'PHP · Laravel · MySQL',
              summary: 'Fast product catalog, search filtering, cart state management, and structured checkout & order tracking.'
            },
            {
              title: 'Existing Website Cleanup & Redesign',
              stack: 'HTML5 · Tailwind CSS · Performance',
              summary: 'Removed bloated legacy options, rebuilt mobile navigation cleanly, and tuned load speed.'
            }
          ].map((proj) => (
            <div
              key={proj.title}
              className="p-4 rounded-2xl bg-[#050811]/90 border border-white/[0.07] flex flex-col justify-between gap-2"
            >
              <div>
                <div className="text-[11px] font-mono text-sky-400">{proj.stack}</div>
                <div className="text-sm font-semibold text-white mt-1">{proj.title}</div>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{proj.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Expandable Website Packages, Code Cleanup, Diagnostics & Code Samples */}
      <ExpandableSpecDrawer
        title="Website Packages (PKR 10k–40k), Error Triage & Production Code Samples"
        summary="Inspect transparent PKR packages, existing website cleanup options, common error fixes (500/404/DB), and sample code."
        icon={Globe}
      >
        <div className="space-y-5">
          {/* Existing Site Cleanup Callout */}
          <div className="p-4 rounded-2xl bg-[#0b101e] border border-sky-400/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start space-x-3">
              <Wrench className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-white">
                  Existing Website Customization & Feature Cleanup
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Already have code? I customize layouts, remove unwanted features/profiles, and fix broken pages cleanly.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onContactService('Existing Website Cleanup & Customization')}
              className="px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-sky-400 text-slate-200 hover:text-slate-950 text-xs font-semibold transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              Request Code Cleanup
            </button>
          </div>

          {/* Package tiers summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { name: 'Basic Website', price: 'PKR 10,000', note: 'Clean starter site with mobile testing & launch' },
              { name: 'Professional Website', price: 'PKR 20,000', note: '3–5 custom pages, contact forms & on-page SEO' },
              { name: '2 or 3 Websites Bundle', price: 'PKR 25,000 – 30,000', note: 'Multi-brand website package at bundled savings' },
              { name: 'Premium High-Level', price: 'PKR 40,000', note: 'Custom backend architecture, database & full support' }
            ].map((pkg) => (
              <div key={pkg.name} className="p-3.5 rounded-xl bg-[#0b101e] border border-white/[0.08]">
                <div className="text-xs font-semibold text-white">{pkg.name}</div>
                <div className="text-sm font-mono font-bold text-sky-300 mt-1 tabular-nums">{pkg.price}</div>
                <p className="text-[11px] text-slate-400 mt-1">{pkg.note}</p>
              </div>
            ))}
          </div>

          {/* Concise Website Error Fixes Triage */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { code: 'HTTP 500 Fix', issue: 'Uncaught PHP / server exception or plugin crash resolved cleanly.' },
              { code: '404 & Redirects', issue: 'Broken links, missing routes, and `.htaccess` rewrite loops repaired.' },
              { code: 'Mobile Overflow Fix', issue: 'Navbar overflow, broken flexbox grids, and cramped mobile cards fixed.' },
              { code: 'Database & SSL Fix', issue: 'MySQL PDO timeout tuning, query optimization, and HTTPS mixed content.' }
            ].map((err) => (
              <div key={err.code} className="p-3 rounded-xl bg-[#0b101e] border border-white/[0.07]">
                <div className="flex items-center space-x-1.5 text-xs font-semibold text-rose-300">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  <span>{err.code}</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{err.issue}</p>
              </div>
            ))}
          </div>

          {/* Code snippet cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {devSnippets.map((snip) => (
              <div
                key={snip.title}
                className="p-4 rounded-xl bg-[#0b101e] border border-white/[0.08] flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="text-[11px] font-mono text-sky-400">{snip.tag}</div>
                  <div className="text-sm font-semibold text-white mt-1">{snip.title}</div>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{snip.desc}</p>
                </div>
                <div className="flex items-center gap-2 pt-2 border-t border-white/[0.06]">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenCodeModal({ title: snip.title, type: snip.tag, details: snip.code })
                    }
                    className="flex-1 py-1.5 px-3 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-200 text-xs font-medium flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                  >
                    <FileCode className="w-3.5 h-3.5 text-sky-400" />
                    <span>Inspect Code</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onDownloadResource(
                        `${snip.title.toLowerCase().replace(/\s+/g, '-')}.txt`,
                        snip.code
                      )
                    }
                    title="Download Sample Code"
                    className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ExpandableSpecDrawer>

      {/* Illustrative Performance & Risk Delta Benchmarks */}
      <SemanticMetricComparisonCard
        title="Web Build Engineering Impact Benchmarks (Sample Model)"
        subtitle="Illustrative pre-redesign vs. post-optimization indicators showing responsive stability, bloat cleanup, and core availability."
        isSample={true}
        rows={[
          {
            label: 'Responsive Viewport Fit (320px–1440px)',
            previousPercent: 54,
            currentPercent: 100,
            higherIsBetter: true,
            note: 'Eliminating horizontal overflow across phones & tablets'
          },
          {
            label: 'Mobile Performance Budget Compliance',
            previousPercent: 48,
            currentPercent: 93,
            higherIsBetter: true,
            note: 'Compressing heavy hero images & removing blocking scripts'
          },
          {
            label: 'Unused Script & Plugin Bloat',
            previousPercent: 62,
            currentPercent: 12,
            higherIsBetter: false,
            note: 'Codebase cleanup reduces failure surface and payload drag'
          },
          {
            label: 'Core Business Routes Preserved',
            previousPercent: 100,
            currentPercent: 100,
            higherIsBetter: true,
            note: 'Existing working URLs & brand data stay completely intact'
          }
        ]}
      />

      {/* Web Development Capabilities, Client Mistakes, Solutions & Dynamic Order Configurator */}
      <ServiceAdvisoryAndOrderSystem serviceId="web-development" />

      {/* Deliverables, Tools & CTA */}
      <ServiceDeliverablesAndTools
        deliverables={[
          'Clean, responsive production source code (HTML/CSS/JS/React/PHP)',
          'Mobile & desktop cross-browser verification across major viewports',
          'Structured backend database & contact/lead form integration',
          'Live domain deployment, SSL check & post-launch handover guide'
        ]}
        benefits={[
          'Faster loading experience that keeps visitors engaged on mobile',
          'Clean codebase with zero bloated plugins or unnecessary scripts',
          'Built-in technical foundation ready for SEO and future scaling',
          'Direct engineer communication from initial layout to launch'
        ]}
        tools={['React / TypeScript', 'Tailwind CSS', 'HTML5 / CSS3', 'PHP & Laravel', 'Node.js / Express', 'MySQL', 'REST APIs', 'Git / GitHub']}
        ctaTitle="Need a New Website or Existing Code Customized?"
        ctaDescription="Share your requirements or existing URL. I will recommend the cleanest architecture and package without unnecessary extras."
        ctaButtonText="Request Web Development Quote"
        onCtaClick={() => onContactService('Web Development')}
        whatsappText="Hi Fahad, I need Web Development services for my business website."
      />

      {/* Web Development-Only FAQs */}
      <ServiceSpecificFaq
        serviceTitle="Web Development"
        accentText="text-sky-400"
        items={webDevFaqs}
      />
    </div>
  );
}
