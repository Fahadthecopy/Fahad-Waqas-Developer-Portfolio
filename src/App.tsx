/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import DashboardView from './components/DashboardView';
import PlexusBackground from './components/PlexusBackground';
import Floating3DObjects from './components/Floating3DObjects';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ClientFocusedServices from './components/ClientFocusedServices';
import WhatsAppChannelFloating from './components/WhatsAppChannelFloating';
import PortfolioShowcase from './components/PortfolioShowcase';
import About from './components/About';
import Skills from './components/Skills';
import ExperienceTimeline from './components/ExperienceTimeline';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundCustomizer from './components/BackgroundCustomizer';
import { LayoutDashboard, Globe, Palette, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

function AppContent() {
  // 'dashboard' or 'public'
  const [viewMode, setViewMode] = useState<'dashboard' | 'public'>('dashboard');
  const { 
    theme, 
    setTheme, 
    backgroundStyle, 
    setBackgroundStyle, 
    portraitStyle, 
    setPortraitStyle, 
    isBackgroundModalOpen, 
    setIsBackgroundModalOpen 
  } = useTheme();

  return (
    <div className={`min-h-screen overflow-x-clip transition-colors duration-200 ${
      theme === 'light' ? 'bg-slate-50 text-slate-900' : 'bg-[#050811] text-white'
    }`}>
      {/* Floating Bottom Quick Bar: View Switcher & Theme/Background Studio */}
      <div className="fixed bottom-3 left-3 sm:bottom-5 sm:left-5 z-50 flex items-center bg-[#0b101e]/95 backdrop-blur-xl border border-white/[0.1] p-1 sm:p-1.5 rounded-2xl shadow-xl space-x-0.5 sm:space-x-1.5 max-w-[calc(100vw-5.5rem)]">
        <button
          onClick={() => setViewMode('dashboard')}
          className={`flex items-center space-x-1 sm:space-x-1.5 px-2 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap ${
            viewMode === 'dashboard'
              ? 'bg-sky-500 text-slate-950 shadow-sm'
              : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
          }`}
        >
          <LayoutDashboard className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden sm:inline">Solution Engine</span>
          <span className="sm:hidden">Engine</span>
        </button>

        <button
          onClick={() => setViewMode('public')}
          className={`flex items-center space-x-1 sm:space-x-1.5 px-2 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap ${
            viewMode === 'public'
              ? 'bg-sky-500 text-slate-950 shadow-sm'
              : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
          }`}
        >
          <Globe className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden sm:inline">Public Website</span>
          <span className="sm:hidden">Website</span>
        </button>

        <div className="h-4 w-px bg-white/[0.1] mx-0.5" />

        {/* Dedicated Background / Theme Studio Trigger */}
        <button
          onClick={() => setIsBackgroundModalOpen(true)}
          title="Background & Theme Studio"
          aria-label="Background & Theme Studio"
          className="flex items-center space-x-1 px-2 sm:px-2.5 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-white/[0.18] text-sky-300 text-[11px] sm:text-xs font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap"
        >
          <Palette className="w-3.5 h-3.5 text-sky-400 shrink-0" />
          <span className="hidden sm:inline">Change BG</span>
        </button>
      </div>

      {viewMode === 'dashboard' ? (
        <DashboardView 
          onSwitchToPublic={() => setViewMode('public')} 
          onNavigateToSection={(id) => {
            const isServiceShortcut = id.startsWith('service:');
            const serviceId = isServiceShortcut ? id.replace('service:', '') : null;
            if (serviceId) {
              window.sessionStorage.setItem('pendingActiveService', serviceId);
            }
            setViewMode('public');
            setTimeout(() => {
              if (serviceId) {
                window.dispatchEvent(new CustomEvent('activateService', { detail: serviceId }));
              }
              const targetEl = document.getElementById(isServiceShortcut ? 'services' : id);
              if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
            }, 120);
          }}
        />
      ) : (
        <div className={`relative min-h-screen font-sans overflow-x-clip antialiased ${
          theme === 'light' ? 'text-slate-900 bg-slate-50/50' : 'text-white bg-[#050811]'
        }`}>
          {/* Dynamic canvas background honoring chosen theme and background style */}
          <PlexusBackground theme={theme} backgroundStyle={backgroundStyle} />
          {/* Ambient studio lighting */}
          <Floating3DObjects />

          {/* Global Navigation */}
          <Navbar onOpenDashboard={() => setViewMode('dashboard')} />

          {/* Hero Intro */}
          <Hero />

          {/* Content layout wrapper */}
          <main className="relative z-10">
            {/* Client-Focused 6-Service Single Dynamic Container & Collapsed Global FAQ */}
            <ClientFocusedServices />

            {/* Flagship Portfolio Projects & Interactive Case Studies */}
            <PortfolioShowcase />

            {/* Biography */}
            <About />

            {/* Skills inventory */}
            <Skills />

            {/* History timeline */}
            <ExperienceTimeline />

            {/* Sliding client reviews */}
            <Testimonials />

            {/* Technical publications blogs */}
            <Blog />

            {/* Call to action & interactive Form */}
            <Contact />
          </main>

          {/* Brand Footer */}
          <Footer />
        </div>
      )}

      {/* Global Background & Theme Customizer Modal */}
      <AnimatePresence>
        {isBackgroundModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#0b101e] border border-white/[0.1] rounded-3xl shadow-2xl relative"
            >
              <button
                onClick={() => setIsBackgroundModalOpen(false)}
                aria-label="Close Background Studio"
                className="absolute top-4 right-4 p-2 rounded-xl bg-white/[0.05] text-slate-400 hover:text-white border border-white/[0.08] z-10 cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <BackgroundCustomizer
                theme={theme}
                onThemeChange={setTheme}
                backgroundStyle={backgroundStyle}
                onBackgroundStyleChange={setBackgroundStyle}
                portraitStyle={portraitStyle}
                onPortraitStyleChange={setPortraitStyle}
                onClose={() => setIsBackgroundModalOpen(false)}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Join WhatsApp Channel Widget */}
      <WhatsAppChannelFloating />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
