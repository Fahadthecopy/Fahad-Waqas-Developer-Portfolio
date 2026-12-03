/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { 
  Trophy, 
  Code, 
  Briefcase, 
  Calendar, 
  Sparkles, 
  ChevronRight, 
  Download, 
  Mail,
  Palette
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const bioSentences = [
  "Hi, I'm Fahad — Full-Stack Developer & SEO Specialist.",
  "I specialize in HTML5, CSS3, Bootstrap, JavaScript, PHP, and MySQL database engineering.",
  "I provide end-to-end Technical SEO, On-Page audits, and search-intent keyword research.",
  "I deliver SEO blogging workflows, Complete AI solutions, and ethical guest posting outreach.",
  "I have 3+ years of intensive development experience and built 200+ personal and practice projects.",
  "I focus on clean code architecture, W3C standards, Core Web Vitals, and measurable results.",
  "I am always ready to build, optimize, and scale web solutions for your business."
];

export default function About() {
  const { currentPortraitUrl, setIsBackgroundModalOpen } = useTheme();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  // Typewriter states
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [typedText, setTypedText] = useState<string[]>([]);
  const [currentSentenceText, setCurrentSentenceText] = useState('');
  const [charIndex, setCharIndex] = useState(0);
  const [typingComplete, setTypingComplete] = useState(false);

  // Stats Counters state (simple anim on scroll)
  const [stats, setStats] = useState({ years: 0, projects: 0, rate: 0 });

  useEffect(() => {
    if (isInView) {
      // Trigger stats counter animation
      const duration = 2000;
      const steps = 60;
      const interval = duration / steps;
      let step = 0;

      const timer = setInterval(() => {
        step++;
        setStats({
          years: Math.min(Math.round((3 / steps) * step), 3),
          projects: Math.min(Math.round((200 / steps) * step), 200),
          rate: Math.min(Math.round((100 / steps) * step), 100)
        });

        if (step >= steps) clearInterval(timer);
      }, interval);

      return () => clearInterval(timer);
    }
  }, [isInView]);

  // Sentence-by-sentence typewriter reveal
  useEffect(() => {
    if (!isInView || typingComplete) return;

    if (currentSentenceIndex < bioSentences.length) {
      const fullSentence = bioSentences[currentSentenceIndex];
      
      if (charIndex < fullSentence.length) {
        const timer = setTimeout(() => {
          setCurrentSentenceText(prev => prev + fullSentence[charIndex]);
          setCharIndex(prev => prev + 1);
        }, 30); // 30ms typing speed
        return () => clearTimeout(timer);
      } else {
        // Sentence finished typing, wait and push to the array of typed sentences
        const pauseTimer = setTimeout(() => {
          setTypedText(prev => [...prev, fullSentence]);
          setCurrentSentenceText('');
          setCharIndex(0);
          setCurrentSentenceIndex(prev => prev + 1);
        }, 1200); // 1.2s delay between sentences
        return () => clearTimeout(pauseTimer);
      }
    } else {
      setTypingComplete(true);
    }
  }, [isInView, charIndex, currentSentenceIndex, typingComplete]);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="about" 
      ref={containerRef}
      className="py-16 sm:py-24 relative overflow-hidden px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <motion.h3 
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.25 }}
            className="text-xs font-mono uppercase tracking-widest text-sky-400 mb-2"
          >
            01. Professional Profile
          </motion.h3>
          <motion.h2 
            initial={{ opacity: 0, y: 8 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.25 }}
            className="text-white font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight"
          >
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-indigo-400">Me</span>
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-sky-400 to-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Profile Picture with architectural precision ring */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.25 }}
              className="relative group max-w-full"
            >
              {/* Soft studio aura */}
              <div className="hidden sm:block absolute -inset-3 rounded-full border border-white/[0.07] pointer-events-none" />
              <div className="hidden sm:block absolute -inset-2 rounded-full bg-gradient-to-tr from-sky-500/15 to-indigo-500/10 blur-2xl opacity-50 pointer-events-none" />

              {/* Clean architectural circular portrait frame */}
              <div className="relative w-56 h-56 min-[375px]:w-64 min-[375px]:h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full p-1.5 bg-gradient-to-tr from-sky-400/65 via-indigo-500/45 to-white/20 shadow-xl overflow-hidden mx-auto">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#050811] relative border-2 border-[#050811]">
                  <img
                    src={currentPortraitUrl}
                    alt="Fahad Waqas profile portrait"
                    className="w-full h-full object-cover object-center transition-opacity duration-200 group-hover:opacity-95"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050811]/35 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Change photo / background button */}
                <button
                  onClick={() => setIsBackgroundModalOpen(true)}
                  title="Change Portrait Background"
                  className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#0b101e]/92 hover:bg-[#11182d] border border-white/[0.15] hover:border-sky-400/35 text-[10px] font-mono text-sky-300 flex items-center space-x-1 z-10 cursor-pointer shadow-md backdrop-blur-md transition-colors duration-200 whitespace-nowrap"
                >
                  <Palette className="w-3 h-3 text-sky-400" />
                  <span>Switch Style</span>
                </button>
              </div>

              {/* Floating badge */}
              <div className="absolute bottom-1 right-0 sm:bottom-4 sm:right-2 bg-[#0b101e]/95 border border-white/[0.12] px-3 py-1.5 rounded-xl shadow-lg flex items-center space-x-1.5 sm:space-x-2 backdrop-blur-xl">
                <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-400" />
                <span className="text-[11px] sm:text-xs text-slate-200 font-mono font-medium whitespace-nowrap">3+ Years Learner</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Dynamic bio with Sentence typing reveal & statistics */}
          <div className="lg:col-span-7 flex flex-col space-y-6 min-w-0">
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.25 }}
              className="relative p-4 sm:p-6 md:p-8 rounded-3xl bg-[#0b101e]/90 border border-white/[0.08] backdrop-blur-xl shadow-xl"
            >
              <div className="flex items-center space-x-2 mb-4 text-sky-400 pb-3 border-b border-white/[0.06]">
                <Code className="w-4 h-4" />
                <span className="font-mono text-xs tracking-wider">fahad_waqas_bio.sh</span>
              </div>

              {/* Typing Biography Block */}
              <div className="font-sans text-slate-300 space-y-3 min-h-[220px] text-sm sm:text-base leading-relaxed">
                {/* Fully typed sentences */}
                {typedText.map((sentence, idx) => (
                  <p key={idx} className="flex items-start">
                    <ChevronRight className="w-4 h-4 text-sky-400 mt-1 mr-2 shrink-0" />
                    <span>{sentence}</span>
                  </p>
                ))}

                {/* Sentence currently typing */}
                {currentSentenceText && (
                  <p className="flex items-start text-white font-medium">
                    <ChevronRight className="w-4 h-4 text-sky-400 mt-1 mr-2 shrink-0" />
                    <span>{currentSentenceText}</span>
                    <span className="inline-block w-1.5 h-4 ml-0.5 bg-sky-400 rounded-xs" />
                  </p>
                )}

                {/* If typing has completed, show cursor at the end of the entire block */}
                {typingComplete && (
                  <p className="text-xs text-slate-500 font-mono italic pt-2 flex items-center">
                    <Sparkles className="w-3.5 h-3.5 text-sky-400 mr-1.5" />
                    <span>Biographic scan fully loaded. Available for remote contract contracts.</span>
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-white/[0.06]">
                <button
                  onClick={() => handleScrollTo('contact')}
                  className="w-full sm:w-auto justify-center px-6 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-xs shadow-sm transition-colors duration-200 flex items-center space-x-2 cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5 text-slate-950" />
                  <span>Get in Touch</span>
                </button>
                <button
                  onClick={() => handleScrollTo('contact')}
                  className="w-full sm:w-auto justify-center px-6 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-slate-200 font-semibold text-xs hover:border-sky-400/35 hover:text-white hover:bg-white/[0.07] transition-colors duration-200 flex items-center space-x-2 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-sky-400" />
                  <span>Download Resume</span>
                </button>
              </div>
            </motion.div>

            {/* Micro Stats Grid */}
            <div className="grid grid-cols-1 min-[375px]:grid-cols-3 gap-3 sm:gap-4">
              {/* Stat 1 */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.25 }}
                className="p-4 sm:p-5 rounded-2xl bg-[#0b101e]/90 border border-white/[0.08] text-center hover:border-sky-400/35 hover:bg-[#10172b] transition-colors duration-200"
              >
                <div className="text-2xl sm:text-3xl font-extrabold text-sky-400 font-mono tabular-nums">
                  {stats.years}+
                </div>
                <div className="text-[10px] sm:text-xs text-slate-400 uppercase font-mono tracking-wider mt-1">
                  Years Learnings
                </div>
              </motion.div>

              {/* Stat 2 */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.25, delay: 0.05 }}
                className="p-4 sm:p-5 rounded-2xl bg-[#0b101e]/90 border border-white/[0.08] text-center hover:border-sky-400/35 hover:bg-[#10172b] transition-colors duration-200"
              >
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tabular-nums">
                  {stats.projects}+
                </div>
                <div className="text-[10px] sm:text-xs text-slate-400 uppercase font-mono tracking-wider mt-1">
                  Practice Projects
                </div>
              </motion.div>

              {/* Stat 3 */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.25, delay: 0.1 }}
                className="p-4 sm:p-5 rounded-2xl bg-[#0b101e]/90 border border-white/[0.08] text-center hover:border-indigo-400/35 hover:bg-[#10172b] transition-colors duration-200"
              >
                <div className="text-2xl sm:text-3xl font-extrabold text-indigo-400 font-mono tabular-nums">
                  {stats.rate}%
                </div>
                <div className="text-[10px] sm:text-xs text-slate-400 uppercase font-mono tracking-wider mt-1">
                  Commitment
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
