/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'motion/react';
import { 
  Code2, 
  Database, 
  Terminal, 
  Wrench, 
  FileText, 
  CheckCircle2, 
  Cpu
} from 'lucide-react';

interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'tools' | 'marketing';
  percentage: number;
}

const skillsData: Skill[] = [
  // Frontend
  { name: 'HTML5', category: 'frontend', percentage: 95 },
  { name: 'CSS3', category: 'frontend', percentage: 92 },
  { name: 'JavaScript (ES6+)', category: 'frontend', percentage: 88 },
  { name: 'Tailwind CSS', category: 'frontend', percentage: 92 },
  { name: 'Bootstrap', category: 'frontend', percentage: 85 },
  { name: 'React.js', category: 'frontend', percentage: 75 },
  { name: 'WordPress', category: 'frontend', percentage: 80 },

  // Backend
  { name: 'PHP', category: 'backend', percentage: 85 },
  { name: 'Laravel', category: 'backend', percentage: 82 },
  { name: 'Node.js', category: 'backend', percentage: 78 },
  { name: 'Express.js', category: 'backend', percentage: 76 },

  // Database
  { name: 'MySQL', category: 'database', percentage: 82 },
  { name: 'Firebase', category: 'database', percentage: 70 },
  { name: 'MongoDB', category: 'database', percentage: 65 },

  // Tools
  { name: 'Git & GitHub', category: 'tools', percentage: 88 },
  { name: 'VS Code', category: 'tools', percentage: 95 },
  { name: 'Postman', category: 'tools', percentage: 80 },
  { name: 'Figma (UI/UX)', category: 'tools', percentage: 75 },

  // Marketing, SEO, Blogging & Complete AI
  { name: 'Complete AI & Automation', category: 'marketing', percentage: 90 },
  { name: 'SEO Blogging & Strategy', category: 'marketing', percentage: 89 },
  { name: 'Keyword Researching', category: 'marketing', percentage: 86 },
  { name: 'Guest Posting', category: 'marketing', percentage: 82 },
  { name: 'Technical & On-Page SEO', category: 'marketing', percentage: 85 }
];

const categories = [
  { id: 'all', label: 'All Tech', icon: Cpu },
  { id: 'frontend', label: 'Frontend', icon: Code2 },
  { id: 'backend', label: 'Backend', icon: Terminal },
  { id: 'database', label: 'Database', icon: Database },
  { id: 'tools', label: 'Tools', icon: Wrench },
  { id: 'marketing', label: 'SEO, Blogging & AI', icon: FileText }
];

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  const filteredSkills = selectedCategory === 'all' 
    ? skillsData 
    : skillsData.filter(skill => skill.category === selectedCategory);

  return (
    <section 
      id="skills" 
      ref={sectionRef}
      className="py-16 sm:py-24 relative overflow-hidden px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-sky-400 text-xs font-mono tracking-wider uppercase mb-3">
            <Cpu className="w-3.5 h-3.5 text-sky-400" />
            <span>02. Technical Capabilities & Expertise</span>
          </div>
          <h2 className="text-white font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-indigo-400">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-sky-400 to-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 sm:mb-12">
          {categories.map(cat => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center space-x-1.5 sm:space-x-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors duration-200 border cursor-pointer backdrop-blur-md ${
                  isSelected 
                    ? 'bg-sky-400 border-sky-300/60 text-slate-950 font-semibold shadow-sm' 
                    : 'bg-[#0b101e]/80 border-white/[0.08] text-slate-300 hover:text-white hover:bg-[#10172b] hover:border-white/[0.16]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isSelected ? 'text-slate-950' : 'text-sky-400'}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map(skill => (
              <motion.div
                layout
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                key={skill.name}
                className="p-4 sm:p-5 rounded-2xl bg-[#0b101e]/90 border border-white/[0.08] hover:border-sky-400/35 hover:bg-[#10172b] hover:shadow-md transition-all duration-200 group backdrop-blur-md relative overflow-hidden"
              >
                <div className="flex justify-between items-center mb-3.5 gap-2">
                  <div className="flex items-center space-x-2.5 min-w-0">
                    <div className="p-1.5 rounded-lg bg-sky-500/10 border border-sky-400/20 group-hover:border-sky-400/40 transition-colors shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                    </div>
                    <span className="text-slate-100 text-sm font-semibold tracking-wide group-hover:text-sky-300 transition-colors truncate">
                      {skill.name}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-sky-300 bg-white/[0.04] px-2.5 py-1 rounded-md border border-white/[0.08] tabular-nums shrink-0">
                    {skill.percentage}%
                  </span>
                </div>

                {/* Progress bar */}
                <div className="w-full h-2 bg-[#050811] rounded-full overflow-hidden relative border border-white/[0.06] p-0.5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.percentage}%` } : {}}
                    transition={{ duration: 0.5, delay: 0.05 }}
                    className="h-full bg-gradient-to-r from-indigo-500 via-sky-400 to-cyan-300 rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
