/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Globe,
  Search,
  Link2,
  KeyRound,
  PenTool,
  Sparkles,
  HelpCircle,
  ChevronDown,
  Download,
  X
} from 'lucide-react';

const WebDevelopmentSection = lazy(() => import('./services/WebDevelopmentSection'));
const CompleteSeoSection = lazy(() => import('./services/CompleteSeoSection'));
const KeywordResearchSection = lazy(() => import('./services/KeywordResearchSection'));
const GuestPostingSection = lazy(() => import('./services/GuestPostingSection'));
const SeoBloggingSection = lazy(() => import('./services/SeoBloggingSection'));
const CompleteAiSection = lazy(() => import('./services/CompleteAiSection'));

export type ServiceId =
  | 'web-development'
  | 'complete-seo'
  | 'keyword-researching'
  | 'guest-posting'
  | 'seo-blogging'
  | 'complete-ai';

interface ServiceNavMeta {
  id: ServiceId;
  number: string;
  title: string;
  shortTag: string;
  icon: React.ComponentType<{ className?: string }>;
  accentText: string;
  activeTabStyle: string;
}

const serviceNavigationList: ServiceNavMeta[] = [
  {
    id: 'web-development',
    number: '01',
    title: 'Web Development',
    shortTag: 'Full-Stack · Packages · Fixes',
    icon: Globe,
    accentText: 'text-sky-400',
    activeTabStyle: 'border-sky-400/70 bg-[#0e182e] text-white shadow-[0_8px_24px_rgba(56,189,248,0.14)]'
  },
  {
    id: 'complete-seo',
    number: '02',
    title: 'Complete SEO',
    shortTag: 'Technical · On-Page · Strategy',
    icon: Search,
    accentText: 'text-emerald-400',
    activeTabStyle: 'border-emerald-400/70 bg-[#0c1d1a] text-white shadow-[0_8px_24px_rgba(52,211,153,0.14)]'
  },
  {
    id: 'keyword-researching',
    number: '03',
    title: 'Keyword Researching',
    shortTag: 'Volume · KD · Topic Clusters',
    icon: KeyRound,
    accentText: 'text-amber-400',
    activeTabStyle: 'border-amber-400/70 bg-[#1e180d] text-white shadow-[0_8px_24px_rgba(251,191,36,0.14)]'
  },
  {
    id: 'guest-posting',
    number: '04',
    title: 'Guest Posting',
    shortTag: 'Outreach · DR/DA · Reporting',
    icon: Link2,
    accentText: 'text-rose-400',
    activeTabStyle: 'border-rose-400/70 bg-[#211019] text-white shadow-[0_8px_24px_rgba(251,113,133,0.14)]'
  },
  {
    id: 'seo-blogging',
    number: '05',
    title: 'SEO Blogging',
    shortTag: 'Articles · H1–H3 · Portals',
    icon: PenTool,
    accentText: 'text-emerald-400',
    activeTabStyle: 'border-emerald-400/70 bg-[#0c1d1a] text-white shadow-[0_8px_24px_rgba(52,211,153,0.14)]'
  },
  {
    id: 'complete-ai',
    number: '06',
    title: 'Complete AI',
    shortTag: 'Media · Posts/Reels · Flows',
    icon: Sparkles,
    accentText: 'text-indigo-400',
    activeTabStyle: 'border-indigo-400/70 bg-[#13142d] text-white shadow-[0_8px_24px_rgba(129,140,248,0.14)]'
  }
];

interface GlobalFaqItem {
  id: string;
  question: string;
  answer: string;
}

const globalFaqs: GlobalFaqItem[] = [
  {
    id: 'g-start',
    question: 'How do we get started once I choose a service?',
    answer:
      'Click any service tab above to review its scope and rates, then use its inquiry button or message me on WhatsApp (+92 300 0610586) with your requirements. I reply with a clear roadmap, timeline, and transparent quote.'
  },
  {
    id: 'g-combine',
    question: 'Can I combine multiple services into one coordinated project?',
    answer:
      'Yes. Clients frequently pair Web Development with Complete SEO, Keyword Researching, and SEO Blogging—or add Complete AI visuals and automation—under one unified project plan.'
  },
  {
    id: 'g-pricing',
    question: 'How are prices and milestones structured?',
    answer:
      'Fixed transparent tiers are available in PKR and USD equivalents depending on scope. Deliverables and milestones are agreed clearly upfront before work begins.'
  },
  {
    id: 'g-ownership',
    question: 'Who owns the source code, files, and deliverables after completion?',
    answer:
      'You receive 100% ownership of all custom code, databases, keyword spreadsheets, articles, images, and campaign sheets.'
  }
];

const validServiceIds = new Set<ServiceId>([
  'web-development',
  'complete-seo',
  'keyword-researching',
  'guest-posting',
  'seo-blogging',
  'complete-ai'
]);

export default function ClientFocusedServices() {
  // Strictly null by default: ALL service details stay hidden until user clicks a service button
  const [activeService, setActiveService] = useState<ServiceId | null>(null);
  const [expandedGlobalFaq, setExpandedGlobalFaq] = useState<string | null>(null);
  const [activeVideoModal, setActiveVideoModal] = useState<{
    title: string;
    type: string;
    details: string;
  } | null>(null);

  const serviceDisplayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const pending = window.sessionStorage.getItem('pendingActiveService') as ServiceId | null;
    if (pending && validServiceIds.has(pending)) {
      setActiveService(pending);
      window.sessionStorage.removeItem('pendingActiveService');
    }

    const handleActivateService = (e: Event) => {
      const targetId = (e as CustomEvent<ServiceId>).detail;
      if (targetId && validServiceIds.has(targetId)) {
        setActiveService(targetId);
      }
    };

    window.addEventListener('activateService', handleActivateService);
    return () => window.removeEventListener('activateService', handleActivateService);
  }, []);

  const handleToggleService = (id: ServiceId) => {
    setActiveService((prev) => (prev === id ? null : id));
  };

  const handleScrollToContact = (serviceName?: string) => {
    if (serviceName) {
      window.dispatchEvent(new CustomEvent('selectService', { detail: serviceName }));
    }
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownloadResource = (filename: string, content: string, fileType = 'text/plain') => {
    const blob = new Blob([content], { type: fileType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const activeMeta = activeService
    ? serviceNavigationList.find((item) => item.id === activeService) || null
    : null;

  return (
    <section
      id="services"
      className="py-14 sm:py-20 relative overflow-x-clip px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Compact Section Heading */}
        <div className="text-center mb-8">
          <div className="text-xs font-mono text-sky-400 tracking-wide mb-2">
            Core Services · Single Dynamic View
          </div>
          <h2 className="text-white font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            Choose a{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-indigo-400">
              Digital Service
            </span>{' '}
            to View Details
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto mt-2.5 leading-relaxed">
            Click any service button below to open its full breakdown, interactive tools, pricing, and FAQs inside one focused view.
          </p>
        </div>

        {/* Compact 6-Button Service Navigation Bar (Horizontal scroll strip on narrow mobile, responsive grid on tablet/desktop) */}
        <div
          role="tablist"
          aria-label="Digital Services Navigation"
          className="flex lg:grid lg:grid-cols-6 gap-2.5 overflow-x-auto pb-2 lg:pb-0 snap-x snap-mandatory"
        >
          {serviceNavigationList.map((srv) => {
            const Icon = srv.icon;
            const isSelected = activeService === srv.id;
            return (
              <button
                key={srv.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="service-content-container"
                onClick={() => handleToggleService(srv.id)}
                className={`snap-start shrink-0 min-w-[180px] lg:min-w-0 px-3.5 py-3 rounded-2xl text-left border transition-colors duration-200 cursor-pointer flex items-center lg:flex-col lg:items-start justify-between gap-2.5 group ${
                  isSelected
                    ? srv.activeTabStyle
                    : 'bg-[#0b101e]/85 border-white/[0.08] text-slate-300 hover:border-white/[0.2] hover:bg-[#10172b] hover:text-white'
                }`}
              >
                <div className="flex items-center justify-between w-full gap-2">
                  <div className="flex items-center space-x-2 min-w-0">
                    <Icon className={`w-4 h-4 shrink-0 ${srv.accentText}`} />
                    <span className="text-xs sm:text-[13px] font-display font-bold truncate">
                      {srv.title}
                    </span>
                  </div>
                  <span className={`text-[10px] font-mono shrink-0 ${srv.accentText}`}>
                    {srv.number}
                  </span>
                </div>

                <div className="hidden lg:flex items-center justify-between w-full pt-2 border-t border-white/[0.06] text-[10px] font-mono text-slate-400">
                  <span className="truncate">{srv.shortTag}</span>
                  {isSelected && (
                    <span className={`font-bold shrink-0 ml-1 ${srv.accentText}`}>Open</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* ONE SINGLE DYNAMIC SERVICE CONTAINER — Hidden/Unmounted when activeService === null */}
        <div
          id="service-content-container"
          ref={serviceDisplayRef}
          role="tabpanel"
          aria-live="polite"
          aria-label={activeMeta ? activeMeta.title : 'Selected Service Panel'}
          className="service-content-container scroll-mt-24"
        >
          {activeService && activeMeta && (
            <div className="mt-6 sm:mt-8">
              {/* Compact Active Header Bar with Close / Collapse Control */}
              <div className="mb-4 px-4 py-2.5 rounded-2xl bg-[#0b101e]/90 border border-white/[0.08] flex items-center justify-between gap-3">
                <div className="flex items-center space-x-2 min-w-0 text-xs">
                  <span className={`font-mono font-bold ${activeMeta.accentText}`}>
                    {activeMeta.number}
                  </span>
                  <span className="text-white font-semibold truncate">{activeMeta.title}</span>
                  <span className="hidden sm:inline text-slate-500">·</span>
                  <span className="hidden sm:inline text-slate-400 truncate">
                    {activeMeta.shortTag}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  aria-label="Close service details"
                  className="px-2.5 py-1 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-slate-300 hover:text-white text-[11px] font-medium flex items-center space-x-1 transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Close</span>
                </button>
              </div>

              <Suspense
                fallback={
                  <div className="p-10 rounded-3xl bg-[#0b101e]/85 border border-white/[0.08] text-center">
                    <div className="text-xs font-mono text-sky-400">
                      Loading {activeMeta.title}...
                    </div>
                  </div>
                }
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                  >
                    {activeService === 'web-development' && (
                      <WebDevelopmentSection
                        onContactService={handleScrollToContact}
                        onOpenCodeModal={setActiveVideoModal}
                        onDownloadResource={handleDownloadResource}
                      />
                    )}

                    {activeService === 'complete-seo' && (
                      <CompleteSeoSection
                        onContactService={handleScrollToContact}
                        onDownloadResource={handleDownloadResource}
                      />
                    )}

                    {activeService === 'keyword-researching' && (
                      <KeywordResearchSection
                        onContactService={handleScrollToContact}
                        onDownloadResource={handleDownloadResource}
                      />
                    )}

                    {activeService === 'guest-posting' && (
                      <GuestPostingSection
                        onContactService={handleScrollToContact}
                        onDownloadResource={handleDownloadResource}
                      />
                    )}

                    {activeService === 'seo-blogging' && (
                      <SeoBloggingSection
                        onContactService={handleScrollToContact}
                        onDownloadResource={handleDownloadResource}
                      />
                    )}

                    {activeService === 'complete-ai' && (
                      <CompleteAiSection onContactService={handleScrollToContact} />
                    )}
                  </motion.div>
                </AnimatePresence>
              </Suspense>
            </div>
          )}
        </div>

        {/* Minimal Collapsed-by-Default Global FAQ Block (Portfolio-Wide Questions Only) */}
        <div
          id="global-faq"
          className="mt-8 sm:mt-10 p-4 sm:p-6 rounded-3xl bg-[#0b101e]/75 border border-white/[0.07]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div className="flex items-center space-x-2 text-xs font-mono text-sky-400">
              <HelpCircle className="w-3.5 h-3.5 shrink-0" />
              <span>General Onboarding & Billing FAQs</span>
            </div>
            <span className="text-[11px] text-slate-400">
              Service-specific questions are inside each service tab above
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {globalFaqs.map((item) => {
              const isOpen = expandedGlobalFaq === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border transition-colors overflow-hidden h-fit ${
                    isOpen
                      ? 'bg-[#050811]/95 border-sky-400/40'
                      : 'bg-[#050811]/65 border-white/[0.08] hover:border-white/[0.16]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedGlobalFaq(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="w-full p-3.5 text-left flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <span className="text-white text-xs font-semibold leading-snug">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-sky-400' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.16 }}
                        className="px-3.5 pb-3.5 border-t border-white/[0.06]"
                      >
                        <p className="text-slate-300 text-xs leading-relaxed pt-2.5">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Code Snippet Modal */}
      <AnimatePresence>
        {activeVideoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0b101e] border border-white/[0.1] p-4 sm:p-8 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-4">
                <div>
                  <span className="text-[11px] font-mono text-sky-400">
                    {activeVideoModal.type}
                  </span>
                  <h4 className="text-white font-display text-lg font-bold mt-1">
                    {activeVideoModal.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideoModal(null)}
                  className="p-2 rounded-xl bg-white/[0.05] text-slate-400 hover:text-white border border-white/[0.08] transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <pre className="p-4 rounded-2xl bg-[#050811] border border-white/[0.08] text-xs font-mono text-slate-300 overflow-x-auto max-h-80 leading-relaxed">
                <code>{activeVideoModal.details}</code>
              </pre>

              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() =>
                    handleDownloadResource(
                      `${activeVideoModal.title.toLowerCase().replace(/\s+/g, '-')}.txt`,
                      activeVideoModal.details
                    )
                  }
                  className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08] text-white text-xs font-semibold transition-colors flex items-center space-x-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Snippet</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveVideoModal(null)}
                  className="px-4 py-2 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
