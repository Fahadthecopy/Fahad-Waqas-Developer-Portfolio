/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Github, Linkedin, Facebook, Instagram, Mail, Phone, MapPin, Radio } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Footer() {
  const { currentPortraitUrl } = useTheme();

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050811] border-t border-white/[0.08] pt-14 sm:pt-16 pb-24 sm:pb-16 relative overflow-hidden px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 border-b border-white/[0.06] pb-10 sm:pb-12 relative z-10">
        
        {/* Col 1: Brand & Intro */}
        <div className="sm:col-span-2 lg:col-span-4 space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-white/20 flex items-center justify-center bg-[#0b101e] shrink-0">
              <img src={currentPortraitUrl} alt="Muhammad Fahad Waqas" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div>
              <span className="font-display text-white font-extrabold tracking-tight text-base block leading-tight">Fahad Waqas</span>
              <span className="text-[10px] text-sky-400 font-mono tracking-widest leading-none">DEVELOPER PORTFOLIO</span>
            </div>
          </div>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-sm">
            Muhammad Fahad Waqas – Full Stack Developer & Technical SEO Specialist with 4+ years of hands-on experience in PHP, MySQL, React, and zero-downtime website error resolution.
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <a href="https://github.com/Fahadthecopy" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl bg-[#0b101e] border border-white/[0.08] text-slate-300 hover:text-sky-300 hover:border-sky-400/35 hover:bg-white/[0.04] transition-colors duration-200" title="GitHub (@Fahadthecopy)">
              <Github className="w-4 h-4" />
            </a>
            <a href="https://linkedin.com/in/Fahad-Waqas" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl bg-[#0b101e] border border-white/[0.08] text-slate-300 hover:text-sky-300 hover:border-sky-400/35 hover:bg-white/[0.04] transition-colors duration-200" title="LinkedIn">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="https://x.com/FahadTheCopyPro#/" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl bg-[#0b101e] border border-white/[0.08] text-slate-300 hover:text-sky-300 hover:border-sky-400/35 hover:bg-white/[0.04] transition-colors duration-200" title="X (Twitter) (@FahadTheCopyPro)">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a href="https://www.facebook.com/profile.php?id=61555742918454" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl bg-[#0b101e] border border-white/[0.08] text-slate-300 hover:text-blue-400 hover:border-blue-400/35 hover:bg-white/[0.04] transition-colors duration-200" title="Facebook Profile">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://www.instagram.com/fahadwaqas892/" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl bg-[#0b101e] border border-white/[0.08] text-slate-300 hover:text-pink-400 hover:border-pink-400/35 hover:bg-white/[0.04] transition-colors duration-200" title="Instagram (@fahadwaqas892)">
              <Instagram className="w-4 h-4" />
            </a>
            <a 
              href="https://wa.me/923000610586?text=Hi%20Fahad,%20I%20want%20to%20join%20your%20WhatsApp%20Channel!" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 hover:bg-emerald-500/15 hover:border-emerald-400/50 hover:text-white text-xs font-semibold flex items-center space-x-1.5 transition-colors duration-200" 
              title="Join WhatsApp Channel (+92 300 0610586)"
            >
              <Radio className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp Channel</span>
            </a>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div className="lg:col-span-2 space-y-3">
          <h4 className="text-sky-400 text-xs font-mono uppercase tracking-wider font-bold">Quick Links</h4>
          <ul className="space-y-2 text-xs text-slate-300 font-medium">
            {['Home', 'About', 'Skills', 'Services', 'Portfolio', 'Experience', 'Blog', 'Contact'].map(link => (
              <li key={link}>
                <button 
                  onClick={() => handleScrollTo(link.toLowerCase() === 'home' ? 'home' : link.toLowerCase() === 'skills' ? 'skills' : link.toLowerCase() === 'solutions' ? 'client-solutions' : link.toLowerCase() === 'reviews' ? 'testimonials' : link.toLowerCase())}
                  className="hover:text-sky-300 transition-colors cursor-pointer text-left"
                >
                  {link}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Services */}
        <div className="lg:col-span-3 space-y-3">
          <h4 className="text-sky-400 text-xs font-mono uppercase tracking-wider font-bold">Our Services</h4>
          <ul className="space-y-2 text-xs text-slate-300">
            {[
              'Full Stack Development', 'Frontend Development', 'Backend Development',
              'Laravel Custom Solutions', 'PHP Scripting', 'REST API Architectures',
              'Responsive Web Design', 'SEO & Content Writing'
            ].map(item => (
              <li key={item} className="cursor-default hover:text-sky-300 transition-colors">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4: Resources & Privacy */}
        <div className="lg:col-span-3 space-y-3">
          <h4 className="text-sky-400 text-xs font-mono uppercase tracking-wider font-bold">Support & Resources</h4>
          <ul className="space-y-2 text-xs text-slate-300">
            <li><button onClick={() => handleScrollTo('portfolio')} className="hover:text-sky-300 transition-colors text-left cursor-pointer">Practice Projects Portfolio</button></li>
            <li><button onClick={() => handleScrollTo('contact')} className="hover:text-sky-300 transition-colors text-left cursor-pointer">Download Verified CV</button></li>
            <li><button onClick={() => handleScrollTo('faq-section')} className="hover:text-sky-300 transition-colors text-left cursor-pointer">Frequently Asked Questions</button></li>
            <li className="text-slate-500">Privacy Policy</li>
            <li className="text-slate-500">Terms & Conditions</li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom copyright */}
      <div className="max-w-7xl mx-auto pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left text-[11px] sm:text-xs text-slate-400 font-mono relative z-10 gap-2">
        <span>© 2026 Fahad Waqas. All rights reserved.</span>
        <span className="flex items-center space-x-1 text-sky-400/80">
          <span>Crafted with Clean Modern UI/UX</span>
        </span>
      </div>
    </footer>
  );
}
