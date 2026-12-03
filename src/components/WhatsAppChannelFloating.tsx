/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Bell, CheckCircle2, X, ArrowRight, Radio, ShieldCheck, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function WhatsAppChannelFloating() {
  const { currentPortraitUrl } = useTheme();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  const primaryPhone = '923000610586';
  const secondaryPhone = '92305762253';
  
  // Direct WhatsApp Channel invite link (with fallback to direct verified contact)
  const channelJoinUrl = `https://wa.me/${primaryPhone}?text=Hi%20Fahad,%20I%20want%20to%20join%20your%20official%20WhatsApp%20Channel%20for%20website%20tips,%20SEO%20audits,%20and%20tech%20support!`;

  if (isDismissed) return null;

  return (
    <aside 
      id="whatsapp-channel-widget"
      aria-label="WhatsApp Channel Invitation"
      className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end"
    >
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.18 }}
            className="mb-3 w-[calc(100vw-1.5rem)] max-w-sm sm:w-88 rounded-2xl bg-[#0b101e]/96 backdrop-blur-xl border border-white/[0.1] p-4 sm:p-5 shadow-2xl text-slate-200 relative overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-start justify-between pb-3 border-b border-white/[0.08]">
              <div className="flex items-center space-x-3">
                <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-emerald-400/50 shadow-sm shrink-0 bg-[#050811]">
                  <img
                    src={currentPortraitUrl}
                    alt="Muhammad Fahad Waqas"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center border border-[#050811]">
                    <Radio className="w-2.5 h-2.5 text-white" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center space-x-1.5">
                    <h4 className="text-sm font-display font-bold text-white leading-none">Fahad's Tech Channel</h4>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400/20" />
                  </div>
                  <span className="text-[11px] text-emerald-400 font-medium block mt-1">
                    Official WhatsApp Channel
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsExpanded(false)}
                className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors duration-200 cursor-pointer"
                aria-label="Close WhatsApp card"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content info */}
            <div className="py-3.5 space-y-2.5 text-xs text-slate-300">
              <p className="leading-relaxed">
                Join <strong className="text-white">Muhammad Fahad Waqas</strong> on WhatsApp for real-time website error breakdowns, Technical SEO updates, and direct support.
              </p>

              <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
                <div className="flex items-center space-x-1.5 text-slate-300 bg-white/[0.04] px-2.5 py-1.5 rounded-lg border border-white/[0.07]">
                  <Sparkles className="w-3 h-3 text-sky-400 shrink-0" />
                  <span>Free SEO Audits</span>
                </div>
                <div className="flex items-center space-x-1.5 text-slate-300 bg-white/[0.04] px-2.5 py-1.5 rounded-lg border border-white/[0.07]">
                  <ShieldCheck className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>24/7 Bug Hotline</span>
                </div>
              </div>

              <div className="text-[11px] text-slate-400 pt-1 font-mono break-words">
                Direct: <span className="text-emerald-400 font-semibold">+92 300 0610586</span> / <span className="text-slate-300">+92 305 7562253</span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2 pt-1">
              <a
                href={channelJoinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs flex items-center justify-center space-x-2 shadow-sm transition-colors duration-200 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Join Official WhatsApp Channel</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                <span>Free to join • Instant access</span>
                <button
                  onClick={() => setIsDismissed(true)}
                  className="text-slate-500 hover:text-slate-300 underline cursor-pointer transition-colors duration-200"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Pill */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        id="whatsapp-floating-pill"
        className="group flex items-center min-[425px]:space-x-2.5 p-1.5 min-[425px]:px-2.5 min-[425px]:py-2 sm:px-3.5 sm:py-2 rounded-full bg-[#0b101e]/95 hover:bg-[#11172a] border border-emerald-500/35 hover:border-emerald-400/55 shadow-lg backdrop-blur-xl transition-colors duration-200 cursor-pointer"
        title="Join Fahad's WhatsApp Channel"
        aria-label="Join Fahad's WhatsApp Channel"
      >
        <div className="relative">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-emerald-400/70 bg-[#050811] shrink-0">
            <img 
              src={currentPortraitUrl} 
              alt="Fahad Waqas" 
              className="w-full h-full object-cover" 
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0b101e]" />
        </div>

        <div className="hidden min-[425px]:flex flex-col text-left">
          <div className="flex items-center space-x-1.5">
            <span className="text-[11px] sm:text-xs font-semibold text-white group-hover:text-emerald-300 transition-colors duration-200 whitespace-nowrap">
              WhatsApp
            </span>
            <span className="hidden sm:inline-block px-1.5 py-0.2 rounded text-[9px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              CHANNEL
            </span>
          </div>
          <span className="hidden sm:block text-[10px] text-slate-400 font-medium whitespace-nowrap">
            +92 300 0610586 • Live Updates
          </span>
        </div>
      </button>
    </aside>
  );
}
