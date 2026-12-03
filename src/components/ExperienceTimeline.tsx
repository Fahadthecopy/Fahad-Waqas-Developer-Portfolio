/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { 
  Briefcase, 
  BookOpen, 
  Terminal, 
  Calendar, 
  CheckCircle,
  FileText
} from 'lucide-react';

interface TimelineItem {
  year: string;
  role: string;
  company: string;
  type: 'work' | 'learning';
  description: string;
  bullets: string[];
  tags: string[];
  icon: any;
}

const timelineData: TimelineItem[] = [
  {
    year: '2024 - PRESENT',
    role: 'Freelance Web Developer',
    company: 'Self-Employed (Seeking Opportunities)',
    type: 'work',
    description: 'Developing high-performance responsive web products, styling custom frontends, debugging logical code paths, and customizing CMS templates.',
    bullets: [
      'Built custom responsive templates using HTML5, CSS3, JavaScript, and PHP.',
      'Audited website speeds and implemented bundle minification and image optimization.',
      'Customized and managed functional WordPress portals and responsive page sections.',
      'Identified and fixed design alignment and script handler issues across multiple templates.'
    ],
    tags: ['Tailwind CSS', 'PHP', 'Laravel', 'JavaScript', 'Speed Tuning'],
    icon: Briefcase
  },
  {
    year: '2023 - PRESENT',
    role: 'Content Writer & SEO Assistant',
    company: 'Freelance & Contract Work',
    type: 'work',
    description: 'Conducting in-depth on-page keyword audits, auditing site structures for indexing, and drafting highly readable blog publications.',
    bullets: [
      'Wrote engaging, SEO-optimized blog articles and informative long-form manuals.',
      'Performed detailed keyword audits and competitor search indexes analysis.',
      'Drafted outreach copy and managed guest posting publications on authority niches.',
      'Enriched image tags, metadata descriptors, and header hierarchies to index faster.'
    ],
    tags: ['Blog Writing', 'Keyword Auditing', 'On-Page SEO', 'Outreach', 'Copywriting'],
    icon: FileText
  },
  {
    year: '2023 - PRESENT',
    role: 'Full Stack Learning & Practice Sandbox',
    company: 'Self-Driven Development',
    type: 'learning',
    description: 'Undertook rigorous self-taught training, completing 200+ personal sandbox files, REST APIs, and database migrations to simulate production architectures.',
    bullets: [
      'Engineered 12 main practice applications including E-commerce stores and admin panels.',
      'Studied database management systems (MySQL relational schemas, indexes, and queries).',
      'Configured Express.js / Node.js routers and Laravel Blade MVC controllers.',
      'Familiarized with version-control workflows using Git and GitHub branches.'
    ],
    tags: ['Laravel', 'Node.js', 'MySQL', 'Express', 'Git & GitHub', 'MVC Architecture'],
    icon: Terminal
  }
];

export default function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  return (
    <section 
      id="experience" 
      ref={containerRef}
      className="py-16 sm:py-24 relative overflow-hidden px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-sky-400 text-xs font-mono tracking-wider uppercase mb-3">
            <Terminal className="w-3.5 h-3.5 text-sky-400" />
            <span>06. Career & Learning Timeline</span>
          </div>
          <h2 className="font-display text-white text-3xl sm:text-5xl font-extrabold tracking-tight">
            Work & Learning <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-400">Timeline</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-sky-400 to-indigo-500 mx-auto mt-5 rounded-full" />
        </div>

        {/* Vertical Timeline Tree */}
        <div className="relative border-l border-white/[0.12] ml-4 sm:ml-6 space-y-8 sm:space-y-12 pb-4">
          {timelineData.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.25, delay: idx * 0.05 }}
                className="relative pl-7 sm:pl-10 group"
              >
                {/* Timeline node circle */}
                <div className="absolute -left-[17px] sm:-left-[19px] top-1.5 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#0b101e] border border-sky-400/40 flex items-center justify-center group-hover:border-sky-400/70 transition-colors duration-200">
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-400 group-hover:text-sky-300 transition-colors" />
                </div>

                {/* Timeline Card Content */}
                <div className="p-4 sm:p-6 rounded-2xl bg-[#0b101e]/90 border border-white/[0.08] hover:border-sky-400/35 hover:bg-[#10172b] transition-all duration-200 relative backdrop-blur-md shadow-lg">
                  {/* Date tag */}
                  <span className="inline-flex items-center space-x-1.5 text-[11px] font-mono font-semibold tracking-wider text-sky-300 bg-sky-500/10 border border-sky-400/20 px-3 py-1 rounded-md mb-3 uppercase">
                    <Calendar className="w-3.5 h-3.5 text-sky-400" />
                    <span>{item.year}</span>
                  </span>

                  <h3 className="font-display text-white text-lg sm:text-xl font-bold tracking-wide group-hover:text-sky-300 transition-colors">
                    {item.role}
                  </h3>
                  <h4 className="text-sky-400 text-xs sm:text-sm font-semibold mt-1">
                    {item.company}
                  </h4>

                  <p className="text-slate-300 text-xs sm:text-sm mt-3 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Bullet list */}
                  <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                    {item.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="text-xs text-slate-400 flex items-start">
                        <CheckCircle className="w-3.5 h-3.5 text-sky-400 mt-0.5 mr-2 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech tags list */}
                  <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-white/[0.06]">
                    {item.tags.map(t => (
                      <span 
                        key={t}
                        className="text-[10px] font-mono text-slate-300 bg-white/[0.04] px-2.5 py-0.5 rounded border border-white/[0.08] hover:border-sky-400/35 transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
