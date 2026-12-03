/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface BlogPost {
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
}

const blogPosts: BlogPost[] = [
  {
    title: 'Why Laravel Remains the Undisputed MVC Champion in 2026',
    category: 'Backend Development',
    excerpt: 'An in-depth logical analysis exploring Eloquent ORM optimizations, modular routing, Blade rendering speed, and why startup founders choose Laravel for scalable MVPs.',
    date: 'Jun 15, 2026',
    readTime: '5 min read'
  },
  {
    title: 'On-Page SEO Checklist: Technical Audits That Multiply Click-Throughs',
    category: 'SEO & Marketing',
    excerpt: 'Mastering technical SEO indexing. A hands-on guide covering robots.txt setups, semantic heading hierarchies, clean metadata, and boosting site speed scores.',
    date: 'May 28, 2026',
    readTime: '8 min read'
  },
  {
    title: 'Building Fluid React UIs: Balancing Negative Space & Micro-Animations',
    category: 'UI/UX Engineering',
    excerpt: 'How micro-interactions, hardware-accelerated Framer Motion loops, and elegant Slate-900 typography pairings establish immediate luxury branding value.',
    date: 'Apr 10, 2026',
    readTime: '6 min read'
  }
];

export default function Blog() {
  const { currentPortraitUrl } = useTheme();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  return (
    <section 
      id="blog" 
      ref={containerRef}
      className="py-16 sm:py-24 relative overflow-hidden px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-sky-400 text-xs font-mono tracking-widest uppercase mb-3">
            <BookOpen className="w-3.5 h-3.5 text-sky-400" />
            <span>08. Publications & Technical Articles</span>
          </div>
          <h2 className="font-display text-white text-3xl sm:text-5xl font-extrabold tracking-tight">
            Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-400">Articles</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-sky-400 to-indigo-500 mx-auto mt-5 rounded-full" />
        </div>

        {/* Blog Post Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {blogPosts.map((post, idx) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.25, delay: idx * 0.05 }}
              className="p-5 sm:p-8 rounded-3xl bg-[#0b101e]/90 border border-white/[0.08] hover:border-sky-400/35 hover:bg-[#10172b] transition-all duration-200 flex flex-col justify-between group backdrop-blur-xl relative overflow-hidden shadow-lg"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-sky-400/0 to-transparent group-hover:via-sky-400/50 transition-colors duration-200" />

              <div>
                {/* Visual Header */}
                <div className="flex flex-wrap justify-between items-center gap-2 mb-4 text-[10px] font-mono tracking-wider">
                  <span className="text-sky-300 bg-sky-500/10 border border-sky-400/20 px-2.5 py-1 rounded-md uppercase font-semibold">
                    {post.category}
                  </span>
                  <div className="flex flex-wrap items-center gap-2.5 text-slate-400 text-xs font-mono tabular-nums">
                    <span className="flex items-center">
                      <Calendar className="w-3.5 h-3.5 mr-1 text-sky-400 shrink-0" />
                      {post.date}
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1 text-indigo-400 shrink-0" />
                      {post.readTime}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-display text-white text-base sm:text-lg font-bold tracking-wide group-hover:text-sky-300 transition-colors duration-200 leading-snug">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-slate-300 text-xs sm:text-sm mt-3 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              {/* Action Button & Author */}
              <div className="border-t border-white/[0.06] pt-4 mt-6 flex items-center justify-between gap-2 text-xs font-mono font-semibold text-slate-300 group-hover:text-white transition-colors">
                <div className="flex items-center space-x-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-full overflow-hidden border border-white/20 shrink-0 bg-[#050811]">
                    <img 
                      src={currentPortraitUrl} 
                      alt="Muhammad Fahad Waqas" 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer" 
                    />
                  </div>
                  <span className="text-xs text-slate-200 font-sans font-medium truncate">Fahad Waqas</span>
                </div>
                <span className="flex items-center space-x-1.5 text-sky-400 font-mono text-xs group-hover:text-sky-300 transition-colors shrink-0">
                  <span>Read Post</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
