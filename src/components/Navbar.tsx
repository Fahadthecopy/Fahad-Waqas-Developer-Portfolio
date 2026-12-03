/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  ArrowRight,
  LayoutDashboard,
  Radio
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface NavItem {
  id: string;
  label: string;
}

const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'portfolio', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  onOpenDashboard?: () => void;
}

export default function Navbar({ onOpenDashboard }: NavbarProps) {
  const [activeSection, setActiveSection] = useState('home');
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { currentPortraitUrl } = useTheme();

  // ScrollSpy & Navbar background transition
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on Escape or resize to desktop
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const navHeight = 72;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: Math.max(0, elementPosition - navHeight),
        behavior: 'smooth'
      });
    }
  };

  return (
    <header 
      id="navbar"
      className={`sticky top-0 left-0 w-full z-50 transition-colors duration-200 ${
        scrolled 
          ? 'bg-[#050811]/95 backdrop-blur-xl border-b border-white/[0.08] shadow-md py-2.5 sm:py-3' 
          : 'bg-[#050811]/80 backdrop-blur-md border-b border-white/[0.06] py-3 sm:py-3.5'
      }`}
    >
      <div className="max-w-7xl 2xl:max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-3 min-w-0">
          {/* Brand / Logo */}
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            id="nav-logo"
            className="flex items-center space-x-2.5 sm:space-x-3 cursor-pointer group min-w-0 shrink text-left"
          >
            <div className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-xl overflow-hidden border border-white/15 group-hover:border-sky-400/50 transition-colors duration-200 bg-[#0b101e] shrink-0">
              <img 
                src={currentPortraitUrl} 
                alt="Fahad Waqas" 
                className="w-full h-full object-cover" 
                referrerPolicy="no-referrer" 
              />
            </div>
            
            <div className="flex flex-col min-w-0">
              <span className="text-white font-display font-semibold tracking-tight text-sm sm:text-base xl:text-lg group-hover:text-sky-300 transition-colors duration-200 leading-tight flex items-center gap-1.5 whitespace-nowrap">
                <span className="truncate">Fahad Waqas</span>
                <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
              </span>
              <span className="text-[10px] sm:text-[11px] font-mono text-sky-400/90 tracking-normal whitespace-nowrap truncate">
                Full-Stack Developer
              </span>
            </div>
          </button>

          {/* Center Navigation - Desktop (1024px+) */}
          <nav 
            id="desktop-menu"
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center bg-[#0b101e]/90 border border-white/[0.08] rounded-full px-1 py-1 backdrop-blur-xl shadow-sm min-w-0"
          >
            {navItems.map(item => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-2.5 xl:px-3 py-1.5 text-xs xl:text-[13px] font-medium rounded-full transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive 
                      ? 'text-white font-semibold bg-white/[0.08] border border-sky-400/35' 
                      : 'text-slate-400 hover:text-slate-100 hover:bg-white/[0.04] border border-transparent'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action / CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href="https://wa.me/923000610586?text=Hi%20Fahad,%20I%20want%20to%20join%20your%20WhatsApp%20Channel%20for%20website%20tips%20and%20tech%20support!"
              target="_blank"
              rel="noopener noreferrer"
              id="nav-whatsapp-channel-btn"
              className="hidden 2xl:inline-flex items-center space-x-1.5 text-xs font-semibold text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/15 border border-emerald-500/30 hover:border-emerald-400/50 px-3 py-2 rounded-xl transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
              title="Join Fahad's WhatsApp Channel"
            >
              <Radio className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp Channel</span>
            </a>

            {onOpenDashboard && (
              <button
                onClick={onOpenDashboard}
                id="nav-dashboard-btn"
                className="hidden xl:flex items-center space-x-1.5 text-xs font-medium text-slate-300 hover:text-white px-2.5 xl:px-3 py-2 rounded-xl border border-white/[0.1] hover:border-sky-400/40 bg-white/[0.03] hover:bg-white/[0.07] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
                title="Open Client Solution Engine"
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-sky-400" />
                <span>Dashboard</span>
              </button>
            )}

            <button
              onClick={() => scrollToSection('contact')}
              id="nav-cta-btn"
              className="inline-flex items-center space-x-1.5 text-[11px] sm:text-xs xl:text-sm font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 px-2.5 sm:px-3.5 xl:px-4 py-1.5 sm:py-2 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer font-sans whitespace-nowrap shrink-0"
            >
              <span className="hidden min-[375px]:inline">Get in Touch</span>
              <span className="min-[375px]:hidden">Contact</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-950" />
            </button>

            {/* Mobile & Tablet Hamburger Toggle (< 1024px) */}
            <button
              id="mobile-menu-btn"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-menu-drawer"
              className="lg:hidden p-2 rounded-xl bg-[#0b101e] border border-white/[0.1] hover:border-white/[0.2] hover:bg-white/[0.05] text-slate-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-sky-500/40 cursor-pointer transition-colors duration-200 shrink-0"
            >
              {isOpen ? <X className="w-5 h-5 text-sky-400" /> : <Menu className="w-5 h-5 text-slate-300" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="lg:hidden absolute top-full left-0 w-full bg-[#050811]/98 backdrop-blur-xl border-b border-white/[0.08] px-4 sm:px-6 pt-3 pb-6 shadow-2xl space-y-1 max-h-[calc(100vh-4rem)] overflow-y-auto"
          >
            <div className="space-y-1">
              {navItems.map(item => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`flex items-center justify-between w-full px-4 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-white/[0.08] text-sky-300 border border-white/[0.1] font-semibold'
                        : 'text-slate-300 hover:bg-white/[0.04] hover:text-white border border-transparent'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Mobile Action Controls */}
            <div className="pt-3 mt-2 border-t border-white/[0.08] space-y-2">
              <a
                href="https://wa.me/923000610586?text=Hi%20Fahad,%20I%20want%20to%20join%20your%20WhatsApp%20Channel%20for%20website%20tips%20and%20tech%20support!"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-full flex items-center justify-center space-x-2 py-2.5 px-3 rounded-xl border border-emerald-500/35 bg-emerald-500/10 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/15 cursor-pointer transition-colors duration-200 text-center"
              >
                <Radio className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Join WhatsApp Channel (+92 300 0610586)</span>
              </a>

              {onOpenDashboard && (
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenDashboard();
                  }}
                  className="w-full flex items-center justify-center space-x-2 py-2.5 px-3 rounded-xl border border-white/[0.1] bg-white/[0.04] hover:bg-white/[0.08] text-xs font-medium text-slate-300 hover:text-white cursor-pointer transition-colors duration-200"
                >
                  <LayoutDashboard className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>Open Client Solution Engine</span>
                </button>
              )}

              <button
                onClick={() => scrollToSection('contact')}
                className="w-full flex items-center justify-center space-x-2 py-2.5 px-3 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 text-sm font-semibold shadow-sm cursor-pointer transition-colors duration-200"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
