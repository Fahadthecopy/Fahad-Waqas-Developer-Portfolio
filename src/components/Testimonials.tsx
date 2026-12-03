/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { Star, MessageSquareQuote, ChevronLeft, ChevronRight } from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
}

const testimonialsData: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Sarah Jenkins',
    role: 'Product Director',
    company: 'NextGen Digital',
    text: "Fahad Waqas built a responsive landing page layout for us based on our Figma files. His clean code structure, attention to responsive margins, and extremely quick bug-fixing turnaround were outstanding.",
    rating: 5
  },
  {
    id: 'test-2',
    name: 'Asim Qureshi',
    role: 'Lead Developer',
    company: 'AgriTech Solutions',
    text: "Fahad possesses exceptional Laravel and database styling foundations. He customizable-designed our corporate supply portal layout, delivering fully structured routes and clean Blade templates in record time.",
    rating: 5
  },
  {
    id: 'test-3',
    name: 'Ethan Mitchell',
    role: 'Content Coordinator',
    company: 'Scribe Agency',
    text: "In addition to frontend skills, Fahad provided fantastic SEO keyword research and wrote three SEO-optimized blog publications for us. He is always eager to learn and incredibly diligent in his communication.",
    rating: 5
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  // Auto slide effect
  useEffect(() => {
    if (!isInView) return;
    const interval = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % testimonialsData.length);
    }, 5000); // Change review every 5 seconds
    return () => clearInterval(interval);
  }, [isInView]);

  const handlePrev = () => {
    setActiveIndex(prev => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex(prev => (prev + 1) % testimonialsData.length);
  };

  return (
    <section 
      id="testimonials" 
      ref={containerRef}
      className="py-16 sm:py-24 relative overflow-hidden px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-sky-400 text-xs font-mono tracking-widest uppercase mb-3">
            <MessageSquareQuote className="w-3.5 h-3.5 text-sky-400" />
            <span>07. Verified Client Endorsements</span>
          </div>
          <h2 className="font-display text-white text-3xl sm:text-5xl font-extrabold tracking-tight">
            Client & Practice <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-400">Reviews</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-sky-400 to-indigo-500 mx-auto mt-5 rounded-full" />
        </div>

        {/* Testimonials Slider Frame */}
        <div className="relative p-5 sm:p-10 md:p-12 rounded-3xl bg-[#0b101e]/95 border border-white/[0.08] hover:border-sky-400/35 backdrop-blur-xl shadow-xl overflow-hidden min-h-[280px] sm:min-h-[320px] flex flex-col justify-between transition-colors duration-200 group">
          <MessageSquareQuote className="w-7 h-7 sm:w-10 sm:h-10 text-sky-400/15 absolute top-4 left-4 sm:top-6 sm:left-6" />

          {/* Testimonial Content Wrapper */}
          <div className="relative min-h-[140px] flex items-center justify-center z-10 pt-6 sm:pt-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="text-center space-y-4"
              >
                {/* Stars */}
                <div className="flex justify-center space-x-1.5">
                  {[...Array(testimonialsData[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-amber-300 fill-amber-300" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-slate-100 text-sm sm:text-base md:text-lg leading-relaxed italic max-w-2xl mx-auto font-light">
                  "{testimonialsData[activeIndex].text}"
                </p>

                {/* Person details */}
                <div className="pt-2">
                  <h4 className="font-display text-white text-base font-bold tracking-wide">
                    {testimonialsData[activeIndex].name}
                  </h4>
                  <p className="text-sky-400 text-xs sm:text-sm font-mono mt-0.5">
                    {testimonialsData[activeIndex].role} &mdash; <span className="text-slate-400">{testimonialsData[activeIndex].company}</span>
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between border-t border-white/[0.06] pt-5 sm:pt-6 mt-6 sm:mt-8 z-10">
            {/* Index dots */}
            <div className="flex space-x-2">
              {testimonialsData.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                    activeIndex === idx 
                      ? 'bg-sky-400 w-7 sm:w-8' 
                      : 'bg-slate-700 w-2 hover:bg-slate-500'
                  }`}
                  title={`Show testimonial ${idx + 1}`}
                />
              ))}
            </div>

            {/* Slider triggers */}
            <div className="flex space-x-2">
              <button
                onClick={handlePrev}
                className="p-2 sm:p-2.5 rounded-xl bg-[#050811] border border-white/[0.08] text-slate-300 hover:text-sky-300 hover:border-sky-400/35 hover:bg-white/[0.04] transition-colors duration-200 cursor-pointer"
                title="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              </button>
              <button
                onClick={handleNext}
                className="p-2 sm:p-2.5 rounded-xl bg-[#050811] border border-white/[0.08] text-slate-300 hover:text-sky-300 hover:border-sky-400/35 hover:bg-white/[0.04] transition-colors duration-200 cursor-pointer"
                title="Next testimonial"
              >
                <ChevronRight className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
