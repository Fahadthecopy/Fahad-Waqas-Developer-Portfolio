/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Phone, ArrowRight, ChevronDown, Check, LucideIcon } from 'lucide-react';

export interface ServiceHeroHeaderProps {
  id?: string;
  indexLabel: string;
  categoryLabel: string;
  title: string;
  subtitle: string;
  highlights: { label: string; value: string }[];
  whatsappMessage: string;
  primaryCtaLabel: string;
  onPrimaryCta: () => void;
  accentColor?: 'sky' | 'emerald' | 'amber' | 'indigo' | 'rose';
}

const accentMap: Record<
  NonNullable<ServiceHeroHeaderProps['accentColor']>,
  { kicker: string; border: string; valueText: string; buttonBg: string }
> = {
  sky: {
    kicker: 'text-sky-400',
    border: 'border-sky-400/25',
    valueText: 'text-sky-300',
    buttonBg: 'bg-sky-400 hover:bg-sky-300 text-slate-950'
  },
  emerald: {
    kicker: 'text-emerald-400',
    border: 'border-emerald-400/25',
    valueText: 'text-emerald-300',
    buttonBg: 'bg-emerald-400 hover:bg-emerald-300 text-slate-950'
  },
  amber: {
    kicker: 'text-amber-400',
    border: 'border-amber-400/25',
    valueText: 'text-amber-300',
    buttonBg: 'bg-amber-400 hover:bg-amber-300 text-slate-950'
  },
  indigo: {
    kicker: 'text-indigo-400',
    border: 'border-indigo-400/25',
    valueText: 'text-indigo-300',
    buttonBg: 'bg-indigo-400 hover:bg-indigo-300 text-slate-950'
  },
  rose: {
    kicker: 'text-rose-400',
    border: 'border-rose-400/25',
    valueText: 'text-rose-300',
    buttonBg: 'bg-rose-400 hover:bg-rose-300 text-slate-950'
  }
};

export function ServiceHeroHeader({
  indexLabel,
  categoryLabel,
  title,
  subtitle,
  highlights,
  whatsappMessage,
  primaryCtaLabel,
  onPrimaryCta,
  accentColor = 'sky'
}: ServiceHeroHeaderProps) {
  const accent = accentMap[accentColor];

  return (
    <div className={`p-5 sm:p-8 rounded-3xl bg-[#0b101e]/95 border ${accent.border} backdrop-blur-md`}>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-3xl min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400 mb-2.5">
            <span className={`font-semibold ${accent.kicker}`}>{indexLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{categoryLabel}</span>
          </div>
          <h3 className="font-display text-white text-2xl sm:text-3xl font-bold tracking-tight text-balance">
            {title}
          </h3>
          <p className="text-slate-300 text-sm sm:text-base mt-2.5 leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">
          <button
            type="button"
            onClick={onPrimaryCta}
            className={`px-5 py-3 rounded-xl font-semibold text-xs sm:text-sm transition-colors duration-200 cursor-pointer flex items-center justify-center space-x-2 whitespace-nowrap shrink-0 ${accent.buttonBg}`}
          >
            <span>{primaryCtaLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href={`https://wa.me/923000610586?text=${encodeURIComponent(whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.12] hover:border-emerald-400/40 text-slate-100 font-semibold text-xs sm:text-sm transition-colors duration-200 cursor-pointer flex items-center justify-center space-x-2 whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4 text-emerald-400" />
            <span>WhatsApp Inquiry</span>
          </a>
        </div>
      </div>

      {/* Key Value Strip */}
      <div className="grid grid-cols-1 min-[425px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-6 pt-6 border-t border-white/[0.08]">
        {highlights.map((item) => (
          <div
            key={item.label}
            className="p-3.5 rounded-2xl bg-[#050811]/80 border border-white/[0.06]"
          >
            <div className="text-[11px] font-mono text-slate-400">{item.label}</div>
            <div className={`text-sm sm:text-base font-semibold mt-0.5 tabular-nums ${accent.valueText}`}>
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export function ServiceWorkflow({
  heading,
  subheading,
  steps,
  accentText = 'text-sky-400'
}: {
  heading: string;
  subheading: string;
  steps: WorkflowStep[];
  accentText?: string;
}) {
  return (
    <div className="p-5 sm:p-7 rounded-3xl bg-[#0b101e]/80 border border-white/[0.08]">
      <div className="mb-6">
        <div className={`text-xs font-mono ${accentText} mb-1`}>How It Works</div>
        <h4 className="font-display text-white text-lg sm:text-xl font-bold tracking-tight">
          {heading}
        </h4>
        <p className="text-slate-400 text-xs sm:text-sm mt-1">{subheading}</p>
      </div>

      <div className="grid grid-cols-1 min-[425px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {steps.map((st) => (
          <div
            key={st.step}
            className="p-4 rounded-2xl bg-[#050811]/85 border border-white/[0.06] flex flex-col justify-between"
          >
            <div>
              <div className={`text-lg font-mono font-bold tabular-nums ${accentText}`}>
                {st.step}
              </div>
              <div className="text-white text-sm font-semibold mt-1">{st.title}</div>
            </div>
            <p className="text-slate-400 text-xs mt-2 leading-relaxed">{st.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ServiceDeliverablesAndTools({
  deliverables,
  benefits,
  tools,
  ctaTitle,
  ctaDescription,
  ctaButtonText,
  onCtaClick,
  whatsappText
}: {
  deliverables: string[];
  benefits: string[];
  tools: string[];
  ctaTitle: string;
  ctaDescription: string;
  ctaButtonText: string;
  onCtaClick: () => void;
  whatsappText: string;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Deliverables & Benefits */}
      <div className="lg:col-span-7 p-5 sm:p-6 rounded-3xl bg-[#0b101e]/80 border border-white/[0.08] space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <h5 className="text-white text-sm font-semibold mb-3">What You Receive (Deliverables)</h5>
            <ul className="space-y-2">
              {deliverables.map((item) => (
                <li key={item} className="flex items-start space-x-2 text-xs text-slate-300">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-white text-sm font-semibold mb-3">Client Benefits</h5>
            <ul className="space-y-2">
              {benefits.map((item) => (
                <li key={item} className="flex items-start space-x-2 text-xs text-slate-300">
                  <Check className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-4 border-t border-white/[0.06]">
          <div className="text-xs font-mono text-slate-400 mb-2">Tools & Technologies Used</div>
          <div className="flex flex-wrap gap-2">
            {tools.map((tool) => (
              <span
                key={tool}
                className="text-xs font-mono text-slate-300 bg-[#050811] border border-white/[0.08] px-2.5 py-1 rounded-lg"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Action Box */}
      <div className="lg:col-span-5 p-5 sm:p-6 rounded-3xl bg-[#0b101e]/95 border border-white/[0.1] flex flex-col justify-between space-y-5">
        <div>
          <div className="text-xs font-mono text-sky-400 mb-1.5">Ready to Start</div>
          <h5 className="font-display text-white text-lg font-bold">{ctaTitle}</h5>
          <p className="text-slate-400 text-xs sm:text-sm mt-2 leading-relaxed">
            {ctaDescription}
          </p>
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={onCtaClick}
            className="w-full py-2.5 px-4 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-xs sm:text-sm transition-colors duration-200 cursor-pointer flex items-center justify-center space-x-2"
          >
            <span>{ctaButtonText}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href={`https://wa.me/923000610586?text=${encodeURIComponent(whatsappText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-slate-200 font-semibold text-xs sm:text-sm transition-colors duration-200 cursor-pointer flex items-center justify-center space-x-2"
          >
            <Phone className="w-4 h-4 text-emerald-400" />
            <span>Chat Directly on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export function ExpandableSpecDrawer({
  title,
  summary,
  children,
  defaultOpen = false,
  icon: Icon
}: {
  title: string;
  summary: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  icon?: LucideIcon;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="rounded-2xl bg-[#0b101e]/80 border border-white/[0.08] overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors duration-200 cursor-pointer"
      >
        <div className="flex items-start space-x-3 min-w-0">
          {Icon && (
            <div className="p-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-sky-400 shrink-0 mt-0.5">
              <Icon className="w-4 h-4" />
            </div>
          )}
          <div className="min-w-0">
            <div className="text-white text-sm font-semibold">{title}</div>
            <div className="text-slate-400 text-xs mt-0.5">{summary}</div>
          </div>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180 text-sky-400' : ''
          }`}
        />
      </button>

      {open && (
        <div className="px-4 sm:px-5 pb-5 pt-3 border-t border-white/[0.06] bg-[#050811]/60">
          {children}
        </div>
      )}
    </div>
  );
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export function ServiceSpecificFaq({
  serviceTitle,
  accentText = 'text-sky-400',
  items
}: {
  serviceTitle: string;
  accentText?: string;
  items: ServiceFaqItem[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="p-5 sm:p-7 rounded-3xl bg-[#0b101e]/85 border border-white/[0.08]">
      <div className="mb-5">
        <div className={`text-xs font-mono ${accentText} mb-1`}>
          {serviceTitle} · Frequently Asked Questions
        </div>
        <h4 className="font-display text-white text-lg sm:text-xl font-bold tracking-tight">
          Questions Specific to {serviceTitle}
        </h4>
      </div>

      <div className="space-y-2.5">
        {items.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={faq.question}
              className={`rounded-2xl border transition-colors duration-200 overflow-hidden ${
                isOpen
                  ? 'bg-[#050811]/95 border-white/[0.16]'
                  : 'bg-[#050811]/60 border-white/[0.07] hover:border-white/[0.14]'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full p-4 text-left flex items-center justify-between gap-3 cursor-pointer"
              >
                <span className="text-white text-xs sm:text-sm font-semibold leading-snug">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                    isOpen ? `rotate-180 ${accentText}` : 'text-slate-400'
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-2 border-t border-white/[0.06] text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
