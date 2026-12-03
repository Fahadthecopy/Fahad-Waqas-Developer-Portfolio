/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  Github, 
  Linkedin, 
  Facebook, 
  Instagram, 
  MessageSquare, 
  Send, 
  CheckCircle, 
  AlertCircle,
  Clock,
  Map,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Radio
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface FormState {
  name: string;
  email: string;
  phone: string;
  websiteUrl: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
}

const initialForm: FormState = {
  name: '',
  email: '',
  phone: '',
  websiteUrl: '',
  service: 'web_development',
  budget: '50_100',
  timeline: '1_2_weeks',
  message: ''
};

export default function Contact() {
  const { currentPortraitUrl } = useTheme();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const handleSelectService = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      const map: Record<string, string> = {
        'Web Development': 'web_dev_pro',
        'Complete SEO': 'seo_complete',
        'Guest Posting': 'guest_posting',
        'Keyword Researching': 'seo_keywords',
        'Keyword Research': 'seo_keywords',
        'SEO Blogging': 'seo_blogging',
        'Complete AI': 'complete_ai',
        'Complete Website Growth Solution': 'digital_marketing'
      };
      if (detail && map[detail]) {
        setForm(prev => ({ ...prev, service: map[detail] }));
      }
    };
    window.addEventListener('selectService', handleSelectService);
    return () => window.removeEventListener('selectService', handleSelectService);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = 'Full Name is required';
    if (!form.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Provide a valid email address';
    }
    if (!form.message.trim()) {
      newErrors.message = 'Please explain your project or describe your website problem';
    } else if (form.message.trim().length < 10) {
      newErrors.message = 'Please describe your request in more detail (at least 10 chars)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setForm(initialForm);
    }, 1500);
  };

  return (
    <section 
      id="contact" 
      ref={containerRef}
      className="py-16 sm:py-24 relative overflow-hidden px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-sky-400 text-xs font-mono mb-3 max-w-full">
            <Sparkles className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span className="truncate">09 // ZERO-FRICTION CONSULTATION & INTAKE</span>
          </div>
          <h2 className="font-display text-white text-3xl sm:text-5xl font-extrabold tracking-tight">
            Have a Project in <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-400">Mind?</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mt-3 leading-relaxed">
            Having a problem with your website, SEO, content, keywords, or backlinks? Don't worry. We diagnose the problem first, explain what went wrong, and recommend the exact right solution.
          </p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-sky-400 to-indigo-500 mx-auto mt-5 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column: Contact info, Reassurance & Map */}
          <div className="lg:col-span-5 flex flex-col space-y-6 min-w-0">
            <div className="flex items-center space-x-3.5 pb-4 border-b border-white/[0.08]">
              <div className="w-14 h-14 rounded-2xl overflow-hidden border border-white/20 bg-[#0b101e] shrink-0 relative group">
                <img 
                  src={currentPortraitUrl} 
                  alt="Muhammad Fahad Waqas" 
                  className="w-full h-full object-cover transition-opacity duration-200 group-hover:opacity-95" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h3 className="font-display text-white text-lg sm:text-xl font-bold tracking-tight">
                  Muhammad Fahad Waqas
                </h3>
                <p className="text-sky-400 text-xs font-mono font-medium">
                  Direct Response & Website Repair Channels
                </p>
              </div>
            </div>

            {/* Micro details grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* Email */}
              <div className="p-4 rounded-2xl bg-[#0b101e]/90 border border-white/[0.08] hover:border-sky-400/40 transition-all duration-200">
                <Mail className="w-5 h-5 text-sky-400 mb-2" />
                <h4 className="text-slate-400 text-[11px] uppercase tracking-wider font-mono">Email Us</h4>
                <a href="mailto:fahad456677gg@gmail.com" className="text-white text-xs sm:text-sm font-semibold mt-0.5 block hover:text-sky-400 break-all transition-colors">
                  fahad456677gg@gmail.com
                </a>
              </div>

              {/* Phone / WhatsApp */}
              <div className="p-4 rounded-2xl bg-[#0b101e]/90 border border-white/[0.08] hover:border-emerald-400/40 transition-all duration-200">
                <Phone className="w-5 h-5 text-emerald-400 mb-2" />
                <h4 className="text-slate-400 text-[11px] uppercase tracking-wider font-mono">Call / WhatsApp</h4>
                <div className="flex flex-col space-y-0.5 mt-0.5">
                  <a href="https://wa.me/923000610586" target="_blank" rel="noopener noreferrer" className="text-white text-xs sm:text-sm font-semibold font-mono tabular-nums hover:text-emerald-400 transition-colors">
                    0300 0610586
                  </a>
                  <a href="https://wa.me/92305762253" target="_blank" rel="noopener noreferrer" className="text-slate-300 text-xs font-semibold font-mono tabular-nums hover:text-emerald-400 transition-colors">
                    0305 7562253
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="p-4 rounded-2xl bg-[#0b101e]/90 border border-white/[0.08] hover:border-sky-400/40 transition-all duration-200">
                <MapPin className="w-5 h-5 text-sky-400 mb-2" />
                <h4 className="text-slate-400 text-[11px] uppercase tracking-wider font-mono">Location</h4>
                <span className="text-white text-xs font-semibold mt-0.5 block">
                  Dara Bakha, Bahawalpur, PK
                </span>
              </div>

              {/* Operating Hrs */}
              <div className="p-4 rounded-2xl bg-[#0b101e]/90 border border-white/[0.08] hover:border-sky-400/40 transition-all duration-200">
                <Clock className="w-5 h-5 text-sky-400 mb-2" />
                <h4 className="text-slate-400 text-[11px] uppercase tracking-wider font-mono">Availability</h4>
                <span className="text-white text-xs font-semibold mt-0.5 block">
                  Mon – Sat (Fast Response)
                </span>
              </div>
            </div>

            {/* Our Problem-Solving Promise Box */}
            <div className="p-5 rounded-2xl bg-[#0b101e]/90 border border-white/[0.08] relative overflow-hidden">
              <div className="flex items-center space-x-2 text-sky-300 font-bold text-xs mb-3 font-mono">
                <ShieldCheck className="w-4 h-4 text-sky-400" />
                <span>Our 5-Step Client Promise</span>
              </div>
              <ul className="space-y-2 text-slate-300 text-xs">
                <li className="flex items-start">
                  <span className="text-sky-400 mr-2 font-mono font-bold">1.</span>
                  <span><strong>Listen & Understand:</strong> We review your exact requirement or bug description.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-sky-400 mr-2 font-mono font-bold">2.</span>
                  <span><strong>Diagnose First:</strong> We isolate root causes before proposing any changes.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-sky-400 mr-2 font-mono font-bold">3.</span>
                  <span><strong>Transparent Scope:</strong> We recommend only the service you truly need.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-sky-400 mr-2 font-mono font-bold">4.</span>
                  <span><strong>Build & Verify:</strong> Rigorous 11-point testing before final delivery.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-sky-400 mr-2 font-mono font-bold">5.</span>
                  <span><strong>Ongoing Support:</strong> Complete walkthrough and post-launch backing.</span>
                </li>
              </ul>
            </div>

            {/* Social icons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a 
                href="https://github.com/Fahadthecopy" 
                target="_blank" 
                rel="noreferrer" 
                className="p-3 rounded-xl bg-[#0b101e] border border-white/[0.08] text-slate-300 hover:text-sky-400 transition-all hover:border-sky-400/50"
                title="GitHub (@Fahadthecopy)"
              >
                <Github className="w-4.5 h-4.5" />
              </a>
              <a 
                href="https://linkedin.com/in/Fahad-Waqas" 
                target="_blank" 
                rel="noreferrer" 
                className="p-3 rounded-xl bg-[#0b101e] border border-white/[0.08] text-slate-300 hover:text-sky-400 transition-all hover:border-sky-400/50"
                title="LinkedIn"
              >
                <Linkedin className="w-4.5 h-4.5" />
              </a>
              <a 
                href="https://x.com/FahadTheCopyPro#/" 
                target="_blank" 
                rel="noreferrer" 
                className="p-3 rounded-xl bg-[#0b101e] border border-white/[0.08] text-slate-300 hover:text-sky-400 transition-all hover:border-sky-400/50"
                title="X (Twitter) (@FahadTheCopyPro)"
              >
                <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a 
                href="https://www.facebook.com/profile.php?id=61555742918454" 
                target="_blank" 
                rel="noreferrer" 
                className="p-3 rounded-xl bg-[#0b101e] border border-white/[0.08] text-slate-300 hover:text-blue-400 transition-all hover:border-blue-400/50"
                title="Facebook Profile"
              >
                <Facebook className="w-4.5 h-4.5" />
              </a>
              <a 
                href="https://www.instagram.com/fahadwaqas892/" 
                target="_blank" 
                rel="noreferrer" 
                className="p-3 rounded-xl bg-[#0b101e] border border-white/[0.08] text-slate-300 hover:text-pink-400 transition-all hover:border-pink-400/50"
                title="Instagram (@fahadwaqas892)"
              >
                <Instagram className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Custom Interactive Form (Project Brief) */}
          <div className="lg:col-span-7 min-w-0">
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.25 }}
              className="p-5 sm:p-8 rounded-3xl bg-[#0b101e]/95 border border-white/[0.08] hover:border-white/[0.15] backdrop-blur-xl relative shadow-xl overflow-hidden"
            >
              {/* Top Accent */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-sky-400/60 to-transparent" />

              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-display text-white text-xl sm:text-2xl font-bold tracking-tight">
                    Project Brief & Requirement Intake
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm mt-1">
                    Fill out your project details for an immediate, transparent proposal
                  </p>
                </div>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                {/* 1. Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-slate-300">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleInputChange}
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-[#050811] border text-slate-100 text-xs focus:outline-none transition-all ${
                        errors.name ? 'border-red-500 focus:border-red-500' : 'border-white/[0.08] focus:border-sky-400 focus:ring-1 focus:ring-sky-400/30'
                      }`}
                      placeholder="e.g. David Miller"
                    />
                    {errors.name && (
                      <span className="text-[10px] text-red-400 flex items-center mt-0.5">
                        <AlertCircle className="w-3 h-3 mr-1" />
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-slate-300">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleInputChange}
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-[#050811] border text-slate-100 text-xs focus:outline-none transition-all ${
                        errors.email ? 'border-red-500 focus:border-red-500' : 'border-white/[0.08] focus:border-sky-400 focus:ring-1 focus:ring-sky-400/30'
                      }`}
                      placeholder="e.g. david@company.com"
                    />
                    {errors.email && (
                      <span className="text-[10px] text-red-400 flex items-center mt-0.5">
                        <AlertCircle className="w-3 h-3 mr-1" />
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                {/* 2. Phone & Existing Website URL */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-slate-300">Phone / WhatsApp</label>
                    <input
                      type="text"
                      name="phone"
                      value={form.phone}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#050811] border border-white/[0.08] text-slate-100 text-xs focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400/30 transition-all"
                      placeholder="e.g. +1 (555) 123-4567"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-slate-300">Website URL (if existing)</label>
                    <input
                      type="text"
                      name="websiteUrl"
                      value={form.websiteUrl}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#050811] border border-white/[0.08] text-slate-100 text-xs focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400/30 transition-all"
                      placeholder="e.g. https://mybrand.com"
                    />
                  </div>
                </div>

                {/* 3. Service Category, Budget, Timeline */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-slate-300">Target Service</label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#050811] border border-white/[0.08] text-slate-100 text-xs focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400/30 transition-all cursor-pointer"
                    >
                      <option value="web_dev_basic">Basic Website (PKR 10,000)</option>
                      <option value="web_dev_pro">Professional Website (PKR 20,000)</option>
                      <option value="web_dev_bundle">2 or 3 Websites Package (PKR 25,000 - 30,000)</option>
                      <option value="web_dev_premium">Premium High-Level Website (PKR 40,000)</option>
                      <option value="web_customization">Existing Website Customization & Code Cleanup</option>
                      <option value="seo_keywords">Keyword Researching (From PKR 5,000)</option>
                      <option value="seo_onpage">On-Page SEO (From PKR 10,000)</option>
                      <option value="seo_complete">Complete SEO Package (From PKR 20,000)</option>
                      <option value="seo_blogging">SEO Blogging & Content Systems (From PKR 15,000)</option>
                      <option value="guest_posting">Guest Posting & Niche Outreach</option>
                      <option value="complete_ai">Complete AI (Images, Videos, Web & Chatbots)</option>
                      <option value="ai_posts_reels">AI Post & AI Reels Creation (From PKR 100)</option>
                      <option value="digital_marketing">Complete Growth Partnership</option>
                      <option value="bug_fixing">Website Bug Fixing & Troubleshooting</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-slate-300">Budget Scope</label>
                    <select
                      name="budget"
                      value={form.budget}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#050811] border border-white/[0.08] text-slate-100 text-xs focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400/30 transition-all cursor-pointer"
                    >
                      <option value="pkr_100_5000">PKR 100 – 5,000 (AI Posts/Reels / Keywords)</option>
                      <option value="pkr_10000">PKR 10,000 (Basic Website / On-Page SEO)</option>
                      <option value="pkr_15000_20000">PKR 15,000 – 20,000 (Pro Website / Blog / Complete SEO)</option>
                      <option value="pkr_25000_30000">PKR 25,000 – 30,000 (Multi-Site / Standard-Adv Blog)</option>
                      <option value="pkr_40000">PKR 40,000 (Premium High-Level Website)</option>
                      <option value="custom">Custom Retainer / Ongoing Marketing</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-slate-300">Timeline</label>
                    <select
                      name="timeline"
                      value={form.timeline}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#050811] border border-white/[0.08] text-slate-100 text-xs focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400/30 transition-all cursor-pointer"
                    >
                      <option value="urgent_24h">Urgent (24-48 Hours)</option>
                      <option value="1_2_weeks">1 – 2 Weeks</option>
                      <option value="flexible">Flexible / Ongoing</option>
                    </select>
                  </div>
                </div>

                {/* 4. Project description / Issue description */}
                <div className="space-y-1">
                  <label className="text-xs font-mono uppercase text-slate-300">Project or Issue Description *</label>
                  <textarea
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleInputChange}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-[#050811] border text-slate-100 text-xs focus:outline-none transition-all ${
                      errors.message ? 'border-red-500 focus:border-red-500' : 'border-white/[0.08] focus:border-sky-400 focus:ring-1 focus:ring-sky-400/30'
                    }`}
                    placeholder="Tell us what is broken, what you want to build, or your growth goals..."
                  />
                  {errors.message && (
                    <span className="text-[10px] text-red-400 flex items-center mt-0.5">
                      <AlertCircle className="w-3 h-3 mr-1" />
                      {errors.message}
                    </span>
                  )}
                </div>

                {/* Submit row & WhatsApp Quick button */}
                <div className="pt-2 flex flex-col sm:flex-row flex-wrap gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto sm:flex-1 sm:min-w-[180px] px-6 py-3.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold text-xs transition-colors duration-200 flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <div className="w-4.5 h-4.5 border-2 border-slate-950/20 border-t-slate-950 rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-slate-950" />
                        <span>Send Project Brief</span>
                      </>
                    )}
                  </button>

                  <a
                    href="https://wa.me/923000610586?text=Hi%20Fahad,%20I%20want%20to%20join%20your%20WhatsApp%20Channel!"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 font-semibold text-xs hover:border-emerald-400/55 hover:bg-emerald-500/15 hover:text-white transition-colors duration-200 flex items-center justify-center space-x-2"
                  >
                    <Radio className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Join WhatsApp Channel</span>
                  </a>

                  <a
                    href="https://wa.me/923000610586"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-[#050811] border border-white/[0.08] text-slate-200 font-semibold text-xs hover:border-sky-400/35 hover:bg-white/[0.04] hover:text-sky-300 transition-colors duration-200 flex items-center justify-center space-x-2"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>WhatsApp Direct (03000610586)</span>
                  </a>
                </div>
              </form>

              {/* Confirmation modal */}
              <AnimatePresence>
                {showSuccess && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    className="absolute inset-0 bg-[#050811]/95 rounded-3xl flex flex-col items-center justify-center p-6 text-center z-10"
                  >
                    <CheckCircle className="w-14 h-14 text-sky-400 mb-3" />
                    <h4 className="font-display text-white text-lg font-bold">Project Brief Received!</h4>
                    <p className="text-slate-400 text-xs sm:text-sm max-w-sm mt-2 leading-relaxed">
                      Thank you. We will review your requirements, diagnose the core technical scope, and respond with an exact plan within 12 hours.
                    </p>
                    <button
                      onClick={() => setShowSuccess(false)}
                      className="px-5 py-2 mt-5 rounded-xl bg-[#0b101e] border border-white/[0.1] text-slate-300 hover:text-white hover:border-sky-400/40 text-xs transition-colors cursor-pointer"
                    >
                      Close Confirmation
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
