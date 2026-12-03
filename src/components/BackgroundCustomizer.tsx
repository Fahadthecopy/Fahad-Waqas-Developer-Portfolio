/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BackgroundStyle, PortraitStyle, ThemeMode } from '../types';
import { 
  Sparkles, 
  Palette, 
  Sun, 
  Moon, 
  Laptop, 
  Layers, 
  Check, 
  Sliders, 
  Eye, 
  RefreshCw,
  Zap,
  ShieldCheck
} from 'lucide-react';
import portraitStudio from '../assets/images/fahad_studio_portrait_1787382529769.jpg';

interface BackgroundCustomizerProps {
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
  backgroundStyle: BackgroundStyle;
  onBackgroundStyleChange: (style: BackgroundStyle) => void;
  portraitStyle?: PortraitStyle;
  onPortraitStyleChange?: (portrait: PortraitStyle) => void;
  onClose?: () => void;
}

export default function BackgroundCustomizer({
  theme,
  onThemeChange,
  backgroundStyle,
  onBackgroundStyleChange,
  portraitStyle,
  onPortraitStyleChange,
  onClose
}: BackgroundCustomizerProps) {

  const backgroundOptions: { id: BackgroundStyle; name: string; desc: string; preview: string }[] = [
    {
      id: 'deep_space',
      name: 'Deep Space Studio',
      desc: 'Obsidian dark canvas with ambient purple & cyan radial glows',
      preview: 'from-slate-950 via-[#070a13] to-purple-950/40'
    },
    {
      id: 'plexus_matrix',
      name: 'Dynamic Plexus Matrix',
      desc: 'Interactive 60fps connected particle graph responding to cursor',
      preview: 'from-slate-950 via-cyan-950/40 to-slate-900'
    },
    {
      id: 'cosmic_mesh',
      name: 'Cosmic Mesh Gradient',
      desc: 'Fluid, soft-blurred multi-color gradient lighting orbs',
      preview: 'from-purple-900/40 via-slate-950 to-pink-900/30'
    },
    {
      id: 'indigo_aurora',
      name: 'Indigo Cyber Aurora',
      desc: 'Deep midnight blue with futuristic subtle neon aurora glows',
      preview: 'from-indigo-950 via-slate-950 to-blue-950'
    },
    {
      id: 'minimal_grid',
      name: 'Minimal Tech Grid',
      desc: 'Sleek architectural developer blueprint grid pattern',
      preview: 'from-slate-900 via-slate-950 to-slate-900 border border-slate-700/50'
    },
    {
      id: 'studio_light',
      name: 'Studio Clean Minimalist',
      desc: 'Crisp, ultra-clean neutral slate aesthetic with soft shadows',
      preview: 'from-slate-100 via-white to-slate-200 text-slate-800'
    }
  ];

  return (
    <div className="p-4 sm:p-6 space-y-6 max-h-[85vh] overflow-y-auto custom-scrollbar">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4 pr-10">
        <div className="min-w-0">
          <div className="flex items-center space-x-2">
            <Palette className="w-5 h-5 text-sky-400 shrink-0" />
            <h3 className="text-base sm:text-lg font-display font-bold text-white tracking-tight">
              Theme & Background Studio
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Customize application theme, particle visual effects, and portrait backgrounds in real-time.
          </p>
        </div>

        <div className="hidden sm:inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-300 text-[11px] font-mono shrink-0">
          <Zap className="w-3 h-3" />
          <span>Real-Time Sync</span>
        </div>
      </div>

      {/* 1. Theme Selector (Light, Dark, System) */}
      <div>
        <label className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-3 block">
          1. Color Theme Mode
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { id: 'dark', label: 'Dark Mode', icon: Moon, desc: 'Optimized high contrast dark' },
            { id: 'light', label: 'Light Mode', icon: Sun, desc: 'Clean crisp daylight theme' },
            { id: 'system', label: 'System Auto', icon: Laptop, desc: 'Matches device preference' }
          ].map(t => {
            const Icon = t.icon;
            const isSelected = theme === t.id;
            return (
              <button
                key={t.id}
                onClick={() => onThemeChange(t.id as ThemeMode)}
                className={`p-3.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-sky-500/12 border-sky-400/60 text-white ring-1 ring-sky-400/30'
                    : 'bg-white/[0.03] border-white/[0.08] text-slate-400 hover:text-slate-200 hover:border-white/[0.16]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <Icon className={`w-5 h-5 ${isSelected ? 'text-sky-400' : 'text-slate-400'}`} />
                  {isSelected && <Check className="w-4 h-4 text-sky-400" />}
                </div>
                <div className="text-xs font-bold text-white">{t.label}</div>
                <div className="text-[10px] text-slate-400 mt-0.5 leading-tight">{t.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Application Canvas Background */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
            2. Application Canvas & Particle Background
          </label>
          <span className="text-[11px] font-mono text-sky-400">{backgroundOptions.length} Styles Available</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {backgroundOptions.map(bg => {
            const isSelected = backgroundStyle === bg.id;
            return (
              <button
                key={bg.id}
                onClick={() => onBackgroundStyleChange(bg.id)}
                className={`p-3.5 rounded-2xl border text-left transition-all duration-200 relative overflow-hidden group cursor-pointer ${
                  isSelected
                    ? 'border-sky-400/60 bg-sky-500/10 ring-1 ring-sky-400/30'
                    : 'border-white/[0.08] bg-white/[0.03] hover:border-white/[0.16]'
                }`}
              >
                <div className="flex items-center space-x-3">
                  {/* Visual Preview Box */}
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${bg.preview} border border-white/[0.12] shrink-0 flex items-center justify-center shadow-inner`}>
                    <Sparkles className="w-4 h-4 text-sky-300 opacity-80" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white truncate">{bg.name}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-sky-400 shrink-0 ml-1" />}
                    </div>
                    <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-2 leading-relaxed">
                      {bg.desc}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Verified Developer Portrait */}
      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center space-x-3.5">
        <div className="w-12 h-12 rounded-xl overflow-hidden border border-sky-400/40 shadow-sm shrink-0 bg-[#050811]">
          <img 
            src={portraitStudio} 
            alt="Muhammad Fahad Waqas" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-1.5">
            <span className="text-xs font-bold text-white">Muhammad Fahad Waqas</span>
            <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
          </div>
          <p className="text-[11px] text-slate-400">
            Approved portfolio portrait applied consistently across all sections.
          </p>
        </div>
      </div>

      {/* Footer controls */}
      <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => {
            onThemeChange('dark');
            onBackgroundStyleChange('deep_space');
          }}
          className="px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-white hover:border-white/[0.16] text-xs flex items-center space-x-1.5 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset to Default</span>
        </button>

        {onClose && (
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold text-xs shadow-sm transition-colors cursor-pointer"
          >
            Apply & Save
          </button>
        )}
      </div>
    </div>
  );
}
