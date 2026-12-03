/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Facebook, 
  Instagram, 
  Phone, 
  ArrowRight, 
  Download, 
  Briefcase,
  Layers,
  Sparkles,
  Palette
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const typingTexts = [
  'Web Development',
  'Complete SEO',
  'Guest Posting',
  'Keyword Researching',
  'SEO Blogging',
  'Complete AI Solutions'
];

export default function Hero() {
  const { currentPortraitUrl, setIsBackgroundModalOpen } = useTheme();
  const [textIndex, setTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = typingTexts[textIndex];

    const handleType = () => {
      if (!isDeleting) {
        // Typing characters
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullText) {
          // Pause before deleting
          timer = setTimeout(() => setIsDeleting(true), 1500);
          return;
        }
      } else {
        // Deleting characters
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === '') {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % typingTexts.length);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, textIndex, typingSpeed]);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center pt-16 pb-20 overflow-hidden px-4 sm:px-6 lg:px-8"
    >
      {/* Restrained studio ambient radial backdrop */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-950/15 via-[#050811]/75 to-[#050811] pointer-events-none -z-10" />
      <div className="hidden sm:block absolute top-1/4 left-1/4 w-[380px] h-[380px] bg-sky-500/[0.06] rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="hidden sm:block absolute bottom-1/4 right-1/4 w-[380px] h-[380px] bg-indigo-500/[0.06] rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Studio Location & Discipline Markers */}
      <div className="absolute top-8 left-8 hidden xl:block font-mono text-[11px] text-slate-400 select-none pointer-events-none">
        <div className="text-sky-400 font-semibold tracking-wide">Digital Product Design & Engineering</div>
        <div className="text-slate-500 text-[10px] mt-0.5">High-Performance Web Architecture</div>
      </div>
      <div className="absolute top-8 right-8 hidden xl:block font-mono text-[11px] text-slate-400 text-right select-none pointer-events-none">
        <div className="text-sky-400 font-semibold tracking-wide">Available for Projects</div>
        <div className="text-slate-500 text-[10px] mt-0.5">Worldwide Remote Collaboration</div>
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center relative z-10">
        {/* Left Side: Copy and details */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-5 sm:space-y-6 min-w-0">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="inline-flex items-center space-x-2 px-3 sm:px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] text-sky-300 text-[11px] sm:text-xs font-mono backdrop-blur-md max-w-full"
          >
            <Sparkles className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span className="tracking-wide truncate">Open for Opportunities & Web Consultations</span>
          </motion.div>

          {/* Title */}
          <div className="space-y-3 w-full">
            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="text-white font-display text-3xl min-[375px]:text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1]"
            >
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-cyan-300 to-indigo-400">Fahad Waqas</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.05 }}
              className="font-display text-base min-[375px]:text-lg sm:text-xl md:text-2xl font-semibold tracking-wide max-w-2xl text-slate-300 mx-auto lg:mx-0"
            >
              Build. Optimize. Grow.
            </motion.h2>
          </div>

          {/* Typing Text Container */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="min-h-[44px] h-auto py-2 px-3 sm:px-4 w-full sm:w-auto max-w-full flex flex-wrap items-center justify-center lg:justify-start bg-[#0b101e]/85 border border-white/[0.1] rounded-xl text-sky-300 font-mono text-xs min-[375px]:text-sm sm:text-base md:text-lg backdrop-blur-md shadow-inner"
          >
            <span className="text-slate-500 text-xs sm:text-sm mr-1.5 sm:mr-2 font-mono">{'>_'}</span>
            <span className="text-slate-300 text-xs sm:text-sm">Solutions for: </span>
            <span className="ml-1.5 sm:ml-2 font-semibold text-sky-300 break-words">
              {currentText}
            </span>
            <span className="ml-1 inline-block w-1.5 h-4 bg-sky-400 rounded-xs shrink-0" />
          </motion.div>

          {/* Intro paragraph */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25, delay: 0.12 }}
            className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed"
          >
            <strong className="text-white font-semibold">Web Development, Complete SEO, Guest Posting, Keyword Researching, SEO Blogging & Complete AI</strong> for businesses that want to grow online with clarity and genuine results.
          </motion.p>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25, delay: 0.15 }}
            className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-3 w-full max-w-xl"
          >
            <button
              onClick={() => handleScrollTo('contact')}
              className="w-full sm:w-auto justify-center px-5 sm:px-6 py-3 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-sm shadow-sm transition-colors duration-200 flex items-center space-x-2 group cursor-pointer"
            >
              <Briefcase className="w-4 h-4 text-slate-950" />
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <button
              onClick={() => handleScrollTo('services')}
              className="w-full sm:w-auto justify-center px-5 py-3 rounded-xl bg-white/[0.04] border border-white/[0.12] text-slate-200 font-semibold text-sm hover:text-white hover:border-sky-400/35 hover:bg-white/[0.07] transition-colors duration-200 flex items-center space-x-2 cursor-pointer backdrop-blur-md"
            >
              <Sparkles className="w-4 h-4 text-sky-400" />
              <span>Explore Services</span>
            </button>

            <button
              onClick={() => handleScrollTo('portfolio')}
              className="w-full sm:w-auto justify-center px-5 py-3 rounded-xl bg-white/[0.03] border border-white/[0.09] text-slate-300 font-semibold text-sm hover:text-white hover:border-white/[0.18] hover:bg-white/[0.06] transition-colors duration-200 flex items-center space-x-2 cursor-pointer backdrop-blur-md"
            >
              <Layers className="w-4 h-4 text-indigo-400" />
              <span>View Live Projects</span>
            </button>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25, delay: 0.18 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-2"
          >
            <a
              href="https://github.com/Fahadthecopy"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[#0b101e] border border-white/[0.09] text-slate-300 hover:text-sky-300 hover:border-sky-400/45 transition-all duration-200 cursor-pointer"
              title="GitHub Profile (@Fahadthecopy)"
            >
              <Github className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a
              href="https://linkedin.com/in/Fahad-Waqas"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[#0b101e] border border-white/[0.09] text-slate-300 hover:text-sky-300 hover:border-sky-400/45 transition-all duration-200 cursor-pointer"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a
              href="https://x.com/FahadTheCopyPro#/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[#0b101e] border border-white/[0.09] text-slate-300 hover:text-sky-300 hover:border-sky-400/45 transition-all duration-200 cursor-pointer"
              title="X (Twitter) (@FahadTheCopyPro)"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61555742918454"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[#0b101e] border border-white/[0.09] text-slate-300 hover:text-blue-400 hover:border-blue-400/45 transition-all duration-200 cursor-pointer"
              title="Facebook Profile"
            >
              <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a
              href="https://www.instagram.com/fahadwaqas892/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[#0b101e] border border-white/[0.09] text-slate-300 hover:text-pink-400 hover:border-pink-400/45 transition-all duration-200 cursor-pointer"
              title="Instagram (@fahadwaqas892)"
            >
              <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a
              href="https://wa.me/923000610586"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[#0b101e] border border-emerald-500/25 text-slate-300 hover:text-emerald-400 hover:border-emerald-400/50 transition-all duration-200 cursor-pointer"
              title="WhatsApp Chat (+92 300 0610586)"
            >
              <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
          </motion.div>
        </div>

        {/* Right Side: Approved Studio Portrait with Architectural Framing */}
        <div className="lg:col-span-5 flex justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="relative max-w-full"
          >
            {/* Clean architectural precision ring */}
            <div className="hidden sm:block absolute -inset-4 rounded-full border border-white/[0.07] pointer-events-none" />
            <div className="hidden sm:block absolute -inset-2 bg-gradient-to-tr from-sky-500/15 via-indigo-500/10 to-transparent rounded-full blur-2xl pointer-events-none" />
            
            {/* Portrait circular studio frame */}
            <div className="relative w-56 h-56 min-[375px]:w-64 min-[375px]:h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full p-1.5 bg-gradient-to-tr from-sky-400/65 via-indigo-500/45 to-white/20 shadow-xl group overflow-hidden mx-auto">
              {/* The image itself */}
              <div className="w-full h-full rounded-full bg-[#050811] overflow-hidden relative border-[3px] border-[#050811]">
                <img
                  src={currentPortraitUrl}
                  alt="Muhammad Fahad Waqas Portrait"
                  className="w-full h-full object-cover object-center transition-opacity duration-200 group-hover:opacity-95"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Instant Background Studio button hovering on portrait */}
              <button
                onClick={() => setIsBackgroundModalOpen(true)}
                title="Change Photo & App Background"
                className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-[#0b101e]/92 hover:bg-[#11182d] border border-white/[0.16] hover:border-sky-400/35 text-sky-300 text-[10px] sm:text-[11px] font-mono font-medium flex items-center space-x-1.5 shadow-md cursor-pointer transition-colors duration-200 backdrop-blur-md whitespace-nowrap"
              >
                <Palette className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-sky-400" />
                <span>Change BG</span>
              </button>
            </div>

            {/* Subtle credential badge 1 - Top Right */}
            <div className="absolute -top-2 right-0 sm:-top-3 sm:-right-3 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl bg-[#0b101e]/95 border border-white/[0.12] backdrop-blur-xl shadow-lg flex items-center space-x-1.5 sm:space-x-2 font-mono text-[10px] sm:text-xs text-slate-200">
              <div className="w-2 h-2 rounded-full bg-sky-400 shrink-0" />
              <span className="font-semibold tracking-wide whitespace-nowrap">Full-Stack Engineer</span>
            </div>

            {/* Subtle credential badge 2 - Bottom Left */}
            <div className="absolute -bottom-2 left-0 sm:-bottom-3 sm:-left-3 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl bg-[#0b101e]/95 border border-white/[0.12] backdrop-blur-xl shadow-lg flex items-center space-x-1.5 sm:space-x-2 font-mono text-[10px] sm:text-xs text-slate-200">
              <div className="w-2 h-2 rounded-full bg-indigo-400 shrink-0" />
              <span className="font-semibold tracking-wide whitespace-nowrap">Laravel Expert</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
