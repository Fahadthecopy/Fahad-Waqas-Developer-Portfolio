/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { 
  Check, 
  Sparkles, 
  ArrowRight, 
  Zap, 
  ShieldCheck, 
  Clock, 
  Award, 
  MessageSquare,
  Globe, 
  Search, 
  PenTool, 
  Video, 
  Layers, 
  Smartphone, 
  TrendingUp, 
  Bot, 
  Film, 
  Image as ImageIcon, 
  ExternalLink,
  Sliders,
  DollarSign,
  Wrench,
  CheckCircle2,
  Trash2,
  SlidersHorizontal,
  Phone,
  BarChart3,
  Share2,
  Radio,
  ShoppingBag
} from 'lucide-react';

type ServiceCategory = 'all' | 'web-dev' | 'blogging' | 'seo' | 'marketing' | 'ai-content';

interface PackageItem {
  id: string;
  category: 'web-dev' | 'blogging' | 'seo';
  name: string;
  badge?: string;
  pkrPrice: number;
  priceDisplay: string;
  usdPriceDisplay: string;
  delivery: string;
  description: string;
  features: string[];
  recommendedFor: string;
  popular?: boolean;
  colorClass: string;
  tagline?: string;
}

// 1. Website Development Packages (as specified by user)
const websitePackages: PackageItem[] = [
  {
    id: 'web-basic',
    category: 'web-dev',
    name: 'Basic Website',
    pkrPrice: 10000,
    priceDisplay: 'PKR 10,000',
    usdPriceDisplay: '~$36 USD',
    delivery: '2 – 3 Days',
    description: 'Clean, modern, and affordable responsive website tailored to establish your professional online presence.',
    features: [
      'Modern and professional responsive website design',
      'Clean single or 2-page layout optimized for speed',
      'Removal of unnecessary features & clean structure',
      'Custom features according to your requirements',
      'Mobile, tablet, and desktop responsive test',
      'Live deployment & basic domain/hosting setup'
    ],
    recommendedFor: 'Small businesses, startups, local services',
    colorClass: 'from-blue-500 to-cyan-400',
    tagline: 'Affordable entry into online business'
  },
  {
    id: 'web-professional',
    category: 'web-dev',
    name: 'Professional Website',
    badge: 'Most Popular',
    popular: true,
    pkrPrice: 20000,
    priceDisplay: 'PKR 20,000',
    usdPriceDisplay: '~$72 USD',
    delivery: '4 – 6 Days',
    description: 'Full-featured multi-page business website with custom features, interactive forms, and speed optimization.',
    features: [
      '3 to 5 custom-designed professional pages',
      'Custom features built according to your business needs',
      'Code customization & unwanted options removed',
      'Contact inquiry forms with database or email alerts',
      'On-page SEO setup & meta tags integration',
      'Complete website development and live deployment',
      'Full cross-browser & mobile responsiveness'
    ],
    recommendedFor: 'Growing companies, consultants, service providers',
    colorClass: 'from-purple-500 to-cyan-400',
    tagline: 'High-converting business presence'
  },
  {
    id: 'web-bundle',
    category: 'web-dev',
    name: 'Package for 2 or 3 Websites',
    badge: 'Multi-Site Value',
    pkrPrice: 25000,
    priceDisplay: 'PKR 25,000 – 30,000',
    usdPriceDisplay: '~$90 – $108 USD',
    delivery: '7 – 10 Days',
    description: 'Cost-effective bundle for entrepreneurs or agencies needing two or three distinct websites developed simultaneously.',
    features: [
      'Development of 2 or 3 separate websites or brand landing pages',
      'Tailored branding and custom features for each site',
      'Streamlined codebase: no bloated plugins or extra profiles',
      'Shared or separate hosting/database deployment',
      'High-quality design consistency across all domains',
      'Cost savings of up to 35% compared to individual builds'
    ],
    recommendedFor: 'Serial entrepreneurs, multiple ventures, sister brands',
    colorClass: 'from-pink-500 to-rose-400',
    tagline: 'Best value for multiple web presences'
  },
  {
    id: 'web-premium',
    category: 'web-dev',
    name: 'Premium High-Level Website',
    badge: 'Enterprise Tier',
    pkrPrice: 40000,
    priceDisplay: 'PKR 40,000',
    usdPriceDisplay: '~$145 USD',
    delivery: '10 – 14 Days',
    description: 'Custom high-level web solution with custom backend functionality, advanced interactivity, and top-tier polish.',
    features: [
      'Comprehensive multi-page custom UI/UX design',
      'Advanced dynamic features & database integration (PHP/MySQL/Node)',
      'Customization of existing code & removal of all unnecessary options',
      'Admin control panel or management options if required',
      'Core Web Vitals speed optimization (90+ score guarantee)',
      'Security hardening & SSL deployment assistance',
      '30 days post-launch support and revisions'
    ],
    recommendedFor: 'Established brands, portals, customized platforms',
    colorClass: 'from-emerald-400 to-teal-500',
    tagline: 'Top-tier functionality & custom development'
  }
];

// 2. Professional Blogging Website Packages (as specified by user)
const bloggingPackages: PackageItem[] = [
  {
    id: 'blog-basic',
    category: 'blogging',
    name: '1. Basic Blogging Website',
    pkrPrice: 15000,
    priceDisplay: 'PKR 15,000',
    usdPriceDisplay: '~$54 USD',
    delivery: '3 – 4 Days',
    description: 'Clean and simple blog design built for writers, content creators, and niche enthusiasts.',
    features: [
      'Professional and simple blog design',
      'Proper headings and content sections',
      'Basic images and formatting setup',
      'Essential blogging features (reading layout, author bio)',
      'Responsive mobile reading experience',
      'Customized according to your requirements'
    ],
    recommendedFor: 'New bloggers, personal journals, hobby writers',
    colorClass: 'from-blue-500 to-indigo-500',
    tagline: 'Simple, fast, and reader-friendly'
  },
  {
    id: 'blog-standard',
    category: 'blogging',
    name: '2. Standard Blogging Website',
    badge: 'Blogger Pick',
    popular: true,
    pkrPrice: 25000,
    priceDisplay: 'PKR 25,000',
    usdPriceDisplay: '~$90 USD',
    delivery: '5 – 7 Days',
    description: 'Organized, user-friendly blog setup with categories, media integration, and structured navigation.',
    features: [
      'Professional blog website setup & branding',
      'Well-organized headings and categories',
      'Images, multimedia, and internal link integration',
      'Clean and user-friendly layout for high dwell time',
      'Essential features for active blogging & social shares',
      'Removal of unnecessary widgets & clutter'
    ],
    recommendedFor: 'Content creators, affiliate bloggers, news publishers',
    colorClass: 'from-purple-500 to-pink-500',
    tagline: 'Category-organized & media-rich blog'
  },
  {
    id: 'blog-advanced',
    category: 'blogging',
    name: '3. Advanced Blogging Website',
    badge: 'Full Polish',
    pkrPrice: 30000,
    priceDisplay: 'PKR 30,000',
    usdPriceDisplay: '~$108 USD',
    delivery: '7 – 10 Days',
    description: 'Polished, high-authority blog architecture with advanced layouts, custom headings, and integrated SEO formatting.',
    features: [
      'Professional and customized blog design',
      'Images and links integrated throughout the website',
      'Well-structured headings and content sections (H1-H4)',
      'Advanced layout, newsletter opt-in & extra features',
      'Polished and professional appearance',
      'Ad placement / monetization ready zones',
      'Fast loading speed for Google Core Web Vitals'
    ],
    recommendedFor: 'High-traffic blogs, digital magazines, monetization',
    colorClass: 'from-amber-400 to-orange-500',
    tagline: 'Advanced layout with high aesthetic polish'
  }
];

// 3. SEO & Keyword Research Services (as specified by user)
const seoPackages: PackageItem[] = [
  {
    id: 'seo-keywords',
    category: 'seo',
    name: '1. Keyword Research',
    pkrPrice: 5000,
    priceDisplay: 'Starting at PKR 5,000',
    usdPriceDisplay: '~$18 USD',
    delivery: '2 – 3 Days',
    description: 'Data-driven keyword intelligence to find untapped search terms and outrank competitors in your niche.',
    features: [
      'High-potential keyword research tailored to your niche',
      'Low-competition keyword selection for easy ranking',
      'Search volume and trend analysis',
      'Competitor keyword analysis & ranking gaps',
      'Relevant keywords categorized by search intent',
      'Clean Excel / Google Sheet report ready to execute'
    ],
    recommendedFor: 'Sites needing high-ranking content ideas & low KD keywords',
    colorClass: 'from-cyan-400 to-blue-500',
    tagline: 'Find high-volume, low-competition keywords'
  },
  {
    id: 'seo-onpage',
    category: 'seo',
    name: '2. On-Page SEO',
    badge: 'High Impact',
    pkrPrice: 10000,
    priceDisplay: 'Starting at PKR 10,000',
    usdPriceDisplay: '~$36 USD',
    delivery: '3 – 5 Days',
    description: 'Comprehensive optimization of your web pages to help Google crawlers understand and rank your content.',
    features: [
      'SEO-friendly title tags and meta descriptions',
      'Heading optimization (H1, H2, H3 hierarchy)',
      'Keyword optimization & natural placement',
      'Image alt text optimization for Google Image search',
      'Internal linking strategy to pass link equity',
      'URL structure optimization & slug cleanup'
    ],
    recommendedFor: 'Existing websites with weak Google rankings or missing meta tags',
    colorClass: 'from-emerald-400 to-teal-500',
    tagline: 'Optimize titles, headings, and internal linking'
  },
  {
    id: 'seo-complete',
    category: 'seo',
    name: '3. Complete SEO Package',
    badge: 'All-In-One',
    popular: true,
    pkrPrice: 20000,
    priceDisplay: 'Starting at PKR 20,000',
    usdPriceDisplay: '~$72 USD',
    delivery: '6 – 8 Days',
    description: 'Full-spectrum search engine optimization covering research, technical audit, on-page optimization, and roadmap.',
    features: [
      'Full keyword research and competitor analysis',
      'Complete On-page SEO optimization across core pages',
      'Competitor analysis & content gap insights',
      'Content optimization suggestions for higher CTR',
      'Technical SEO audit (indexing, sitemaps, robots.txt, speed)',
      'Website SEO recommendations & long-term growth plan'
    ],
    recommendedFor: 'Businesses wanting complete, data-driven organic search growth',
    colorClass: 'from-purple-500 to-cyan-400',
    tagline: 'Complete research, audit, and on-page overhaul'
  }
];

// 4. Complete SEO & Digital Marketing 7 Pillars (as specified by user)
const digitalMarketingPillars = [
  {
    step: '01',
    title: 'Keyword Research',
    desc: 'Keyword research and search volume analysis, low-competition keyword discovery, competitor keyword analysis, search intent and niche research.',
    icon: Search,
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10 border-cyan-500/30'
  },
  {
    step: '02',
    title: 'Technical SEO',
    desc: 'Website technical SEO audit, website speed optimization, mobile-friendliness checks, XML sitemap and robots.txt, indexing and crawling fixes, canonical tags.',
    icon: Wrench,
    color: 'text-purple-400',
    bg: 'bg-purple-500/10 border-purple-500/30'
  },
  {
    step: '03',
    title: 'On-Page SEO',
    desc: 'Homepage SEO optimization, title tags & meta descriptions, H1/H2/H3 heading hierarchy, keyword placement, image alt tags, internal links and URLs.',
    icon: Globe,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/30'
  },
  {
    step: '04',
    title: 'Content SEO',
    desc: 'SEO-friendly content creation, blog post optimization, content gap analysis, topic and keyword mapping, structure and readability improvements.',
    icon: PenTool,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10 border-amber-500/30'
  },
  {
    step: '05',
    title: 'Off-Page SEO & Backlink Building',
    desc: 'Quality backlink acquisition, relevant website outreach, guest posting opportunities, competitor backlink analysis, authority-building strategies.',
    icon: Layers,
    color: 'text-pink-400',
    bg: 'bg-pink-500/10 border-pink-500/30'
  },
  {
    step: '06',
    title: 'Social Media Content Creation',
    desc: 'Promotional post design, professional social media graphics, reels and short-video creation, captions, hashtags, and content calendar planning.',
    icon: Share2,
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10 border-indigo-500/30'
  },
  {
    step: '07',
    title: 'Digital Marketing Services',
    desc: 'Social media marketing, brand promotion, content marketing, marketing campaign planning, audience engagement strategies.',
    icon: TrendingUp,
    color: 'text-rose-400',
    bg: 'bg-rose-500/10 border-rose-500/30'
  }
];

export default function PricingPlans() {
  const [activeTab, setActiveTab] = useState<ServiceCategory>('all');
  const [currency, setCurrency] = useState<'PKR' | 'USD'>('PKR');
  
  // Interactive AI Content Calculator State
  const [aiPostCount, setAiPostCount] = useState<number>(5);
  const [aiReelCount, setAiReelCount] = useState<number>(4);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['Instagram', 'Facebook', 'TikTok', 'YouTube Shorts']);
  
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  // Calculation for AI Studio
  const pricePerPostPKR = 100;
  const pricePerReelPKR = 150;
  const totalPostsCost = aiPostCount * pricePerPostPKR;
  const totalReelsCost = aiReelCount * pricePerReelPKR;
  const totalAiCostPKR = totalPostsCost + totalReelsCost;
  const totalAiCostUSD = Math.round(totalAiCostPKR / 280);

  const togglePlatform = (plat: string) => {
    setSelectedPlatforms(prev => 
      prev.includes(plat) ? (prev.length > 1 ? prev.filter(p => p !== plat) : prev) : [...prev, plat]
    );
  };

  const handleScrollToContact = (packageName: string, customNote?: string) => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      // If there's an input or message box, pre-fill it via custom event or user notice
    }
  };

  const generateWhatsAppOrderLink = (itemTitle: string, price: string, details?: string) => {
    const phone = '923000610586';
    const text = encodeURIComponent(
      `Hello Muhammad Fahad! I want to order your service:\n\n📦 Package: ${itemTitle}\n💰 Price: ${price}\n${details ? `📝 Details: ${details}\n` : ''}Please let me know how we can get started!`
    );
    return `https://wa.me/${phone}?text=${text}`;
  };

  const generateAiWhatsAppLink = () => {
    const phone = '923000610586';
    const text = encodeURIComponent(
      `Hello Muhammad Fahad! I would like to order AI Content Creation:\n\n🎨 AI Posts: ${aiPostCount} posts (PKR ${totalPostsCost.toLocaleString()})\n🎬 AI Reels: ${aiReelCount} reels (PKR ${totalReelsCost.toLocaleString()})\n📱 Platforms: ${selectedPlatforms.join(', ')}\n💰 Total Price: PKR ${totalAiCostPKR.toLocaleString()} (~$${totalAiCostUSD} USD)\n\nPlease share the details and start date!`
    );
    return `https://wa.me/${phone}?text=${text}`;
  };

  return (
    <section 
      id="pricing" 
      ref={containerRef}
      className="py-16 sm:py-24 relative overflow-x-clip px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-sky-400 text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Official Transparent Pricing & Packages</span>
          </div>
          <h2 className="font-display text-white text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Professional Services at <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-400">Affordable Prices</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl mx-auto mt-4 leading-relaxed">
            Modern, tailored website development, professional blogging portals, data-driven SEO & keyword research, complete digital marketing, and affordable AI posts & reels creation.
          </p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-sky-400 to-indigo-500 mx-auto mt-5 rounded-full" />
        </div>

        {/* Highlight Callout: Existing Website Customization & Code Cleanup */}
        <div className="mb-12 p-5 sm:p-7 rounded-3xl bg-[#0b101e]/95 border border-white/[0.08] backdrop-blur-xl relative overflow-hidden shadow-[0_16px_40px_rgba(0,0,0,0.4)]">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 relative z-10">
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="p-3.5 rounded-2xl bg-sky-500/10 border border-sky-400/25 text-sky-300 shrink-0">
                <Wrench className="w-6 h-6 text-sky-400" />
              </div>
              <div>
                <div className="inline-flex items-center space-x-1.5 px-3 py-0.5 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-300 text-[11px] font-mono mb-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                  <span>Customization & Cleanup Guarantee</span>
                </div>
                <h3 className="font-display text-white text-lg sm:text-xl font-bold">
                  Already Have an Existing Website or Codebase?
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed">
                  We can customize it according to your exact requirements. We remove unnecessary features, extra profiles, and unwanted options to make your website clean, simple, and professional.
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 shrink-0 w-full md:w-auto">
              <a
                href={generateWhatsAppOrderLink('Existing Website Customization & Cleanup', 'Custom Quote', 'I have an existing website and need unwanted features removed and code customized.')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full md:w-auto justify-center px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 hover:brightness-105 text-slate-950 text-xs font-bold flex items-center space-x-2 transition-all duration-200 cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Customize My Existing Code</span>
              </a>
            </div>
          </div>
        </div>

        {/* Currency & Service Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10 pb-6 border-b border-white/[0.08]">
          {/* Service Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Packages', icon: Layers },
              { id: 'web-dev', label: 'Website Development', icon: Globe },
              { id: 'blogging', label: 'Blogging Websites', icon: PenTool },
              { id: 'seo', label: 'SEO & Keywords', icon: Search },
              { id: 'marketing', label: 'Digital Marketing (7 Pillars)', icon: TrendingUp },
              { id: 'ai-content', label: 'AI Posts & Reels (From PKR 100)', icon: Bot, highlight: true }
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as ServiceCategory)}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-sky-500/15 text-white border-sky-400/60 shadow-sm'
                      : tab.highlight
                      ? 'bg-sky-500/10 text-sky-300 border-sky-400/30 hover:bg-sky-500/15'
                      : 'bg-[#0b101e]/80 text-slate-400 hover:text-white border-white/[0.08] hover:border-white/[0.16]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Currency Toggle */}
          <div className="flex items-center bg-[#0b101e] border border-white/[0.08] rounded-xl p-1 text-xs">
            <span className="text-slate-400 text-[11px] font-mono px-2">Currency:</span>
            <button
              onClick={() => setCurrency('PKR')}
              className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                currency === 'PKR'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              PKR (Rs)
            </button>
            <button
              onClick={() => setCurrency('USD')}
              className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                currency === 'USD'
                  ? 'bg-sky-400 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              USD ($)
            </button>
          </div>
        </div>

        {/* 1. SECTION: WEBSITE DEVELOPMENT PACKAGES */}
        {(activeTab === 'all' || activeTab === 'web-dev') && (
          <div className="mb-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div>
                <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-400/25 text-blue-300 text-xs font-mono mb-2">
                  <Globe className="w-3.5 h-3.5 text-blue-400" />
                  <span>Professional Website Development</span>
                </div>
                <h3 className="font-display text-white text-2xl font-bold tracking-tight">
                  Website Development Packages
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm mt-1">
                  Tailored to your business needs, with custom features and unwanted code removed.
                </p>
              </div>
              <div className="text-xs text-slate-400 bg-[#0b101e] px-3 py-1.5 rounded-xl border border-white/[0.08]">
                ⚡ All websites include mobile responsiveness & live deployment
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {websitePackages.map((pkg) => (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.25 }}
                  className={`rounded-3xl p-5 sm:p-6 flex flex-col justify-between relative transition-colors duration-200 backdrop-blur-xl overflow-hidden ${
                    pkg.popular
                      ? 'bg-[#0e1529]/95 border border-sky-400/60 ring-1 ring-sky-400/20 shadow-[0_16px_40px_rgba(0,0,0,0.45)] z-10'
                      : 'bg-[#0b101e]/90 border border-white/[0.08] hover:border-sky-400/35 hover:bg-[#10172b]'
                  }`}
                >
                  {/* Top Specular Accent */}
                  <div className={`absolute top-0 left-0 right-0 h-[2px] ${pkg.popular ? 'bg-gradient-to-r from-sky-400 to-indigo-500' : 'bg-gradient-to-r from-transparent via-white/15 to-transparent'}`} />

                  {pkg.badge && (
                    <div className="inline-flex w-fit mb-3 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-sky-400 to-indigo-500 text-slate-950 text-[10px] font-bold tracking-wide uppercase items-center space-x-1">
                      <Zap className="w-3 h-3 text-slate-950 fill-slate-950" />
                      <span>{pkg.badge}</span>
                    </div>
                  )}

                  <div>
                    <h4 className="font-display text-white text-lg font-bold tracking-tight mb-1">
                      {pkg.name}
                    </h4>
                    {pkg.tagline && (
                      <p className="text-[11px] text-sky-400 font-mono mb-3 font-medium">
                        {pkg.tagline}
                      </p>
                    )}
                    <p className="text-slate-300 text-xs leading-relaxed mb-4 min-h-[48px]">
                      {pkg.description}
                    </p>

                    {/* Price Card */}
                    <div className="mb-5 p-3.5 rounded-2xl bg-[#050811]/90 border border-white/[0.08]">
                      <div className="font-display text-2xl font-extrabold text-white tracking-tight tabular-nums">
                        {currency === 'PKR' ? pkg.priceDisplay : pkg.usdPriceDisplay}
                      </div>
                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/[0.06] text-[11px] text-slate-400 font-mono">
                        <span className="flex items-center text-sky-300">
                          <Clock className="w-3 h-3 text-sky-400 mr-1" />
                          {pkg.delivery}
                        </span>
                        <span className="text-emerald-400 font-semibold">
                          Live Ready
                        </span>
                      </div>
                    </div>

                    {/* Feature list */}
                    <div className="space-y-2 mb-6">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold block">
                        Included Deliverables:
                      </span>
                      {pkg.features.map((feat, fIdx) => (
                        <div key={fIdx} className="text-xs text-slate-300 flex items-start">
                          <Check className="w-3.5 h-3.5 text-sky-400 mr-2 mt-0.5 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/[0.06] space-y-2">
                    <a
                      href={generateWhatsAppOrderLink(pkg.name, currency === 'PKR' ? pkg.priceDisplay : pkg.usdPriceDisplay, pkg.description)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 hover:brightness-110 text-slate-950 font-bold text-xs transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
                    >
                      <span>Order on WhatsApp</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-950" />
                    </a>
                    <button
                      onClick={() => handleScrollToContact(pkg.name)}
                      className="w-full py-2 rounded-xl bg-[#050811] hover:bg-white/[0.06] border border-white/[0.08] hover:border-sky-400/40 text-slate-300 hover:text-white text-xs font-semibold transition-all cursor-pointer"
                    >
                      Inquire via Contact Form
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* 2. SECTION: PROFESSIONAL BLOGGING WEBSITE PACKAGES */}
        {(activeTab === 'all' || activeTab === 'blogging') && (
          <div className="mb-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div>
                <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-400/25 text-indigo-300 text-xs font-mono mb-2">
                  <PenTool className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Professional Blogging Websites</span>
                </div>
                <h3 className="font-display text-white text-2xl font-bold tracking-tight">
                  Blogging Website Packages
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm mt-1">
                  Created according to your requirements, with headings, images, links, and essential blogging features.
                </p>
              </div>
              <div className="text-xs text-slate-400 bg-[#0b101e] px-3 py-1.5 rounded-xl border border-white/[0.08]">
                ✨ Custom categories, reading layouts, and clutter-free publishing
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {bloggingPackages.map((pkg) => (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.25 }}
                  className={`rounded-3xl p-5 sm:p-7 flex flex-col justify-between relative transition-colors duration-200 backdrop-blur-xl overflow-hidden ${
                    pkg.popular
                      ? 'bg-[#0e1529]/95 border border-sky-400/60 ring-1 ring-sky-400/20 shadow-[0_16px_40px_rgba(0,0,0,0.45)] z-10'
                      : 'bg-[#0b101e]/90 border border-white/[0.08] hover:border-sky-400/35 hover:bg-[#10172b]'
                  }`}
                >
                  {/* Top Specular Accent */}
                  <div className={`absolute top-0 left-0 right-0 h-[2px] ${pkg.popular ? 'bg-gradient-to-r from-sky-400 to-indigo-500' : 'bg-gradient-to-r from-transparent via-white/15 to-transparent'}`} />

                  {pkg.badge && (
                    <div className="inline-flex w-fit mb-3 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-sky-400 to-indigo-500 text-slate-950 text-[10px] font-bold tracking-wide uppercase items-center space-x-1">
                      <Zap className="w-3 h-3 text-slate-950 fill-slate-950" />
                      <span>{pkg.badge}</span>
                    </div>
                  )}

                  <div>
                    <h4 className="font-display text-white text-xl font-bold tracking-tight mb-1">
                      {pkg.name}
                    </h4>
                    {pkg.tagline && (
                      <p className="text-[11px] text-sky-400 font-mono mb-3 font-medium">
                        {pkg.tagline}
                      </p>
                    )}
                    <p className="text-slate-300 text-xs leading-relaxed mb-5 min-h-[40px]">
                      {pkg.description}
                    </p>

                    {/* Price */}
                    <div className="mb-6 p-4 rounded-2xl bg-[#050811]/90 border border-white/[0.08]">
                      <div className="font-display text-3xl font-extrabold text-white tracking-tight tabular-nums">
                        {currency === 'PKR' ? pkg.priceDisplay : pkg.usdPriceDisplay}
                      </div>
                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/[0.06] text-[11px] text-slate-400 font-mono">
                        <span className="flex items-center text-sky-300">
                          <Clock className="w-3 h-3 text-sky-400 mr-1" />
                          {pkg.delivery}
                        </span>
                        <span className="text-sky-400 font-semibold font-mono">
                          Ready for Content
                        </span>
                      </div>
                    </div>

                    {/* Feature list */}
                    <div className="space-y-2.5 mb-6">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold block">
                        Included in this Package:
                      </span>
                      {pkg.features.map((feat, fIdx) => (
                        <div key={fIdx} className="text-xs text-slate-300 flex items-start">
                          <Check className="w-3.5 h-3.5 text-sky-400 mr-2 mt-0.5 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/[0.06] space-y-2">
                    <a
                      href={generateWhatsAppOrderLink(pkg.name, currency === 'PKR' ? pkg.priceDisplay : pkg.usdPriceDisplay, pkg.description)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 hover:brightness-110 text-slate-950 font-bold text-xs transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
                    >
                      <span>Order Blog Setup</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-950" />
                    </a>
                    <button
                      onClick={() => handleScrollToContact(pkg.name)}
                      className="w-full py-2 rounded-xl bg-[#050811] hover:bg-white/[0.06] border border-white/[0.08] hover:border-sky-400/40 text-slate-300 hover:text-white text-xs font-semibold transition-all cursor-pointer"
                    >
                      Request Customization
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* 3. SECTION: SEO & KEYWORD RESEARCH SERVICES */}
        {(activeTab === 'all' || activeTab === 'seo') && (
          <div className="mb-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div>
                <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-300 text-xs font-mono mb-2">
                  <Search className="w-3.5 h-3.5 text-sky-400" />
                  <span>Google Ranking & Organic Traffic</span>
                </div>
                <h3 className="font-display text-white text-2xl font-bold tracking-tight">
                  SEO & Keyword Research Services
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm mt-1">
                  Rank your website higher on Google and attract more organic traffic with niche-specific research.
                </p>
              </div>
              <div className="text-xs text-slate-400 bg-[#0b101e] px-3 py-1.5 rounded-xl border border-white/[0.08]">
                📊 Data-driven SEO strategies & niche research
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {seoPackages.map((pkg) => (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.25 }}
                  className={`rounded-3xl p-5 sm:p-7 flex flex-col justify-between relative transition-colors duration-200 backdrop-blur-xl overflow-hidden ${
                    pkg.popular
                      ? 'bg-[#0e1529]/95 border border-sky-400/60 ring-1 ring-sky-400/20 shadow-[0_16px_40px_rgba(0,0,0,0.45)] z-10'
                      : 'bg-[#0b101e]/90 border border-white/[0.08] hover:border-sky-400/35 hover:bg-[#10172b]'
                  }`}
                >
                  {/* Top Specular Accent */}
                  <div className={`absolute top-0 left-0 right-0 h-[2px] ${pkg.popular ? 'bg-gradient-to-r from-sky-400 to-indigo-500' : 'bg-gradient-to-r from-transparent via-white/15 to-transparent'}`} />

                  {pkg.badge && (
                    <div className="inline-flex w-fit mb-3 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-sky-400 to-indigo-500 text-slate-950 text-[10px] font-bold tracking-wide uppercase items-center space-x-1">
                      <Zap className="w-3 h-3 text-slate-950 fill-slate-950" />
                      <span>{pkg.badge}</span>
                    </div>
                  )}

                  <div>
                    <h4 className="font-display text-white text-xl font-bold tracking-tight mb-1">
                      {pkg.name}
                    </h4>
                    {pkg.tagline && (
                      <p className="text-[11px] text-sky-400 font-mono mb-3 font-medium">
                        {pkg.tagline}
                      </p>
                    )}
                    <p className="text-slate-300 text-xs leading-relaxed mb-5 min-h-[40px]">
                      {pkg.description}
                    </p>

                    {/* Price */}
                    <div className="mb-6 p-4 rounded-2xl bg-[#050811]/90 border border-white/[0.08]">
                      <div className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight tabular-nums">
                        {currency === 'PKR' ? pkg.priceDisplay : pkg.usdPriceDisplay}
                      </div>
                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/[0.06] text-[11px] text-slate-400 font-mono">
                        <span className="flex items-center text-sky-300">
                          <Clock className="w-3 h-3 text-sky-400 mr-1" />
                          {pkg.delivery}
                        </span>
                        <span className="text-sky-400 font-semibold font-mono">
                          Targeted Niche
                        </span>
                      </div>
                    </div>

                    {/* Feature list */}
                    <div className="space-y-2.5 mb-6">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold block">
                        Included in this SEO Tier:
                      </span>
                      {pkg.features.map((feat, fIdx) => (
                        <div key={fIdx} className="text-xs text-slate-300 flex items-start">
                          <Check className="w-3.5 h-3.5 text-sky-400 mr-2 mt-0.5 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/[0.06] space-y-2">
                    <a
                      href={generateWhatsAppOrderLink(pkg.name, currency === 'PKR' ? pkg.priceDisplay : pkg.usdPriceDisplay, pkg.description)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 hover:brightness-110 text-slate-950 font-bold text-xs transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
                    >
                      <span>Order SEO Plan</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-950" />
                    </a>
                    <button
                      onClick={() => handleScrollToContact(pkg.name)}
                      className="w-full py-2 rounded-xl bg-[#050811] hover:bg-white/[0.06] border border-white/[0.08] hover:border-sky-400/40 text-slate-300 hover:text-white text-xs font-semibold transition-all cursor-pointer"
                    >
                      Get Niche Quote
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* SEO Trust Guarantees and Disclaimer */}
            <div className="p-4 rounded-2xl bg-[#0b101e]/80 border border-white/[0.08] text-xs text-slate-400 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-4 text-slate-300">
                <span className="flex items-center text-emerald-400">
                  <CheckCircle2 className="w-4 h-4 mr-1.5" /> Data-driven SEO strategies
                </span>
                <span className="flex items-center text-sky-400">
                  <CheckCircle2 className="w-4 h-4 mr-1.5" /> Research based on your niche
                </span>
                <span className="flex items-center text-indigo-400">
                  <CheckCircle2 className="w-4 h-4 mr-1.5" /> Customized for your website
                </span>
                <span className="flex items-center text-pink-400">
                  <CheckCircle2 className="w-4 h-4 mr-1.5" /> Focus on long-term organic growth
                </span>
              </div>
              <p className="text-[11px] text-slate-500 italic">
                * Note: Pricing depends on your website size, niche, and project requirements. SEO results and Google rankings are not guaranteed.
              </p>
            </div>
          </div>
        )}

        {/* 4. SECTION: COMPLETE SEO & DIGITAL MARKETING (7 PILLARS) */}
        {(activeTab === 'all' || activeTab === 'marketing') && (
          <div className="mb-20">
            <div className="text-center mb-10">
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 text-xs font-mono mb-2">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                <span>End-to-End Growth Engine</span>
              </div>
              <h3 className="font-display text-white text-2xl sm:text-3xl font-bold tracking-tight">
                Complete SEO & Digital Marketing Services
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm max-w-2xl mx-auto mt-2">
                Whether you need keyword research, individual SEO services, backlink building, social media content, or a complete digital marketing solution, we customize packages for your requirements and budget.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-8">
              {digitalMarketingPillars.map((pillar, pIdx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pIdx}
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.2 }}
                    className="p-5 rounded-2xl bg-[#0b101e]/90 border border-white/[0.08] hover:border-sky-400/35 hover:bg-[#10172b] transition-colors duration-200 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className={`p-2.5 rounded-xl border ${pillar.bg} ${pillar.color}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-mono tabular-nums text-xs font-bold text-slate-500">
                          {pillar.step}
                        </span>
                      </div>
                      <h4 className="font-display text-white text-base font-bold group-hover:text-sky-300 transition-colors">
                        {pillar.title}
                      </h4>
                      <p className="text-slate-400 text-xs mt-2 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/[0.06]">
                      <a
                        href={generateWhatsAppOrderLink(pillar.title, 'Custom Quote', pillar.desc)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-sky-400 hover:text-white flex items-center space-x-1 transition-colors"
                      >
                        <span>Inquire on WhatsApp</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  </motion.div>
                );
              })}

              {/* Final Custom Package Card */}
              <div className="p-6 rounded-2xl bg-[#0e1529]/95 border border-indigo-400/35 flex flex-col justify-between">
                <div>
                  <div className="p-2.5 rounded-xl bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 w-fit mb-3">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <h4 className="font-display text-white text-base font-bold">
                    Customized Marketing Packages
                  </h4>
                  <p className="text-slate-300 text-xs mt-2 leading-relaxed">
                    Need a tailored combination of SEO, backlinks, and social media marketing? We build a bespoke monthly roadmap for your brand.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/[0.08]">
                  <button
                    onClick={() => handleScrollToContact('Complete Digital Marketing')}
                    className="w-full py-2.5 rounded-xl bg-white text-slate-950 hover:bg-sky-300 font-bold text-xs transition-colors flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <span>Request Custom Strategy</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 italic text-center">
              * Pricing depends on project scope, website size, backlink quality, and content requirements. Search rankings and marketing results are not guaranteed.
            </p>
          </div>
        )}

        {/* 5. SECTION: AI POST & AI REELS CREATION SERVICES (WITH INTERACTIVE CALCULATOR) */}
        {(activeTab === 'all' || activeTab === 'ai-content') && (
          <div className="mb-16">
            <div className="p-5 sm:p-8 md:p-10 rounded-3xl bg-[#0b101e]/95 border border-white/[0.1] backdrop-blur-xl relative overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              
              {/* Header */}
              <div className="text-center max-w-3xl mx-auto mb-10">
                <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-300 text-xs font-mono mb-3">
                  <Bot className="w-4 h-4 text-sky-400" />
                  <span>AI POST & AI REELS CREATION SERVICES</span>
                </div>
                <h3 className="font-display text-white text-2xl sm:text-4xl font-extrabold tracking-tight">
                  Bring Your Brand to Life with <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-400">AI-Powered Creativity</span>
                </h3>
                <p className="text-slate-300 text-sm mt-3 leading-relaxed">
                  Want professional AI content for your business at affordable prices? We create creative AI posts and engaging AI reels to help your brand stand out on social media!
                </p>

                {/* Main Price Highlights */}
                <div className="flex flex-wrap items-center justify-center gap-4 mt-6">
                  <div className="px-5 py-2.5 rounded-2xl bg-[#050811] border border-indigo-400/30 text-white flex items-center space-x-2">
                    <ImageIcon className="w-5 h-5 text-indigo-400" />
                    <span className="text-xs text-slate-300">AI Post Creation:</span>
                    <span className="font-extrabold text-white text-base tabular-nums">PKR 100</span>
                    <span className="text-[11px] text-slate-400">/ post</span>
                  </div>

                  <div className="px-5 py-2.5 rounded-2xl bg-[#050811] border border-sky-400/30 text-white flex items-center space-x-2">
                    <Film className="w-5 h-5 text-sky-400" />
                    <span className="text-xs text-slate-300">AI Reels Creation:</span>
                    <span className="font-extrabold text-white text-base tabular-nums">PKR 150</span>
                    <span className="text-[11px] text-slate-400">/ reel</span>
                  </div>
                </div>
              </div>

              {/* Supported Platforms Bar */}
              <div className="mb-10 text-center">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-3 font-semibold">
                  Platforms We Support:
                </span>
                <div className="flex flex-wrap justify-center gap-2.5">
                  {['Instagram', 'Facebook', 'TikTok', 'YouTube Shorts'].map(plat => {
                    const isSelected = selectedPlatforms.includes(plat);
                    return (
                      <button
                        key={plat}
                        onClick={() => togglePlatform(plat)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-2 border ${
                          isSelected
                            ? 'bg-sky-500/15 border-sky-400/60 text-white'
                            : 'bg-[#050811] border-white/[0.08] text-slate-400 hover:text-white'
                        }`}
                      >
                        <CheckCircle2 className={`w-3.5 h-3.5 ${isSelected ? 'text-sky-400' : 'text-slate-600'}`} />
                        <span>{plat}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Features comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                {/* AI Posts Card */}
                <div className="p-6 rounded-2xl bg-[#050811]/90 border border-white/[0.08]">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2.5">
                      <div className="p-2 rounded-xl bg-indigo-500/15 text-indigo-400">
                        <ImageIcon className="w-5 h-5" />
                      </div>
                      <h4 className="font-display text-white text-lg font-bold">🎨 AI Post Creation</h4>
                    </div>
                    <span className="text-xs font-bold font-mono tabular-nums text-indigo-300 bg-indigo-500/10 px-2.5 py-1 rounded-lg border border-indigo-400/25">
                      PKR 100 / post
                    </span>
                  </div>
                  <ul className="space-y-2 text-xs text-slate-300 mt-4">
                    <li className="flex items-center">
                      <Check className="w-3.5 h-3.5 text-sky-400 mr-2 shrink-0" />
                      AI-generated high-resolution images
                    </li>
                    <li className="flex items-center">
                      <Check className="w-3.5 h-3.5 text-sky-400 mr-2 shrink-0" />
                      Professional promotional & marketing designs
                    </li>
                    <li className="flex items-center">
                      <Check className="w-3.5 h-3.5 text-sky-400 mr-2 shrink-0" />
                      Product showcases and business announcement posts
                    </li>
                    <li className="flex items-center">
                      <Check className="w-3.5 h-3.5 text-sky-400 mr-2 shrink-0" />
                      Creative social media graphics tailored for your niche
                    </li>
                  </ul>
                </div>

                {/* AI Reels Card */}
                <div className="p-6 rounded-2xl bg-[#050811]/90 border border-white/[0.08]">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2.5">
                      <div className="p-2 rounded-xl bg-sky-500/15 text-sky-400">
                        <Film className="w-5 h-5" />
                      </div>
                      <h4 className="font-display text-white text-lg font-bold">🎬 AI Reels Creation</h4>
                    </div>
                    <span className="text-xs font-bold font-mono tabular-nums text-sky-300 bg-sky-500/10 px-2.5 py-1 rounded-lg border border-sky-400/25">
                      PKR 150 / reel
                    </span>
                  </div>
                  <ul className="space-y-2 text-xs text-slate-300 mt-4">
                    <li className="flex items-center">
                      <Check className="w-3.5 h-3.5 text-sky-400 mr-2 shrink-0" />
                      AI-generated dynamic video reels
                    </li>
                    <li className="flex items-center">
                      <Check className="w-3.5 h-3.5 text-sky-400 mr-2 shrink-0" />
                      Creative promotional videos with voiceover/music sync
                    </li>
                    <li className="flex items-center">
                      <Check className="w-3.5 h-3.5 text-sky-400 mr-2 shrink-0" />
                      Product showcase reels with attention-grabbing hooks
                    </li>
                    <li className="flex items-center">
                      <Check className="w-3.5 h-3.5 text-sky-400 mr-2 shrink-0" />
                      Engaging vertical short-form content for TikTok & Reels
                    </li>
                  </ul>
                </div>
              </div>

              {/* Interactive AI Order Calculator */}
              <div className="p-4 sm:p-8 rounded-3xl bg-[#050811] border border-white/[0.08]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 pb-4 border-b border-white/[0.06] gap-2">
                  <div>
                    <h4 className="font-display text-white text-lg font-bold flex items-center space-x-2">
                      <SlidersHorizontal className="w-4 h-4 text-sky-400" />
                      <span>Interactive AI Content Cost Calculator</span>
                    </h4>
                    <p className="text-slate-400 text-xs mt-0.5">
                      Adjust your desired quantities to see your instant total estimate
                    </p>
                  </div>
                  <div className="text-xs font-mono text-slate-400 bg-[#0b101e] px-3 py-1 rounded-lg border border-white/[0.08]">
                    Your Ideas, Our Creativity! 🚀
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  {/* Post Quantity Slider */}
                  <div>
                    <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                      <label className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
                        <ImageIcon className="w-4 h-4 text-indigo-400" />
                        <span>Number of AI Posts (PKR 100 each):</span>
                      </label>
                      <span className="font-mono tabular-nums text-sm sm:text-base font-extrabold text-sky-400 bg-[#0b101e] px-3 py-0.5 rounded-lg border border-white/[0.08]">
                        {aiPostCount} Posts
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="50"
                      step="1"
                      value={aiPostCount}
                      onChange={(e) => setAiPostCount(parseInt(e.target.value) || 0)}
                      className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-400"
                    />
                    <div className="flex justify-between text-[11px] text-slate-500 mt-1.5 font-mono tabular-nums">
                      <span>0 posts</span>
                      <span>Subtotal: PKR {totalPostsCost.toLocaleString()}</span>
                      <span>50 posts</span>
                    </div>
                  </div>

                  {/* Reel Quantity Slider */}
                  <div>
                    <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                      <label className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
                        <Film className="w-4 h-4 text-sky-400" />
                        <span>Number of AI Reels (PKR 150 each):</span>
                      </label>
                      <span className="font-mono tabular-nums text-sm sm:text-base font-extrabold text-sky-400 bg-[#0b101e] px-3 py-0.5 rounded-lg border border-white/[0.08]">
                        {aiReelCount} Reels
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="30"
                      step="1"
                      value={aiReelCount}
                      onChange={(e) => setAiReelCount(parseInt(e.target.value) || 0)}
                      className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-400"
                    />
                    <div className="flex justify-between text-[11px] text-slate-500 mt-1.5 font-mono tabular-nums">
                      <span>0 reels</span>
                      <span>Subtotal: PKR {totalReelsCost.toLocaleString()}</span>
                      <span>30 reels</span>
                    </div>
                  </div>
                </div>

                {/* Total Summary & WhatsApp Order CTA */}
                <div className="p-5 rounded-2xl bg-[#0b101e] border border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-slate-400 uppercase tracking-wider font-mono tabular-nums">
                      Estimated Package Total ({aiPostCount} Posts + {aiReelCount} Reels):
                    </div>
                    <div className="flex items-baseline space-x-2 mt-1">
                      <span className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight tabular-nums">
                        PKR {totalAiCostPKR.toLocaleString()}
                      </span>
                      <span className="text-xs text-slate-400 font-mono tabular-nums">
                        (~${totalAiCostUSD} USD)
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 w-full sm:w-auto">
                    <a
                      href={generateAiWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Order via WhatsApp Now</span>
                    </a>
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* Guarantees & Trust Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 p-5 sm:p-6 rounded-3xl bg-[#0b101e]/85 border border-white/[0.08] backdrop-blur-md">
          <div className="flex items-center space-x-3.5">
            <div className="p-3 rounded-2xl bg-sky-500/10 border border-sky-400/20 text-sky-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-white text-xs sm:text-sm font-bold">Affordable Pricing</h5>
              <p className="text-slate-400 text-[11px] mt-0.5">High-quality websites and AI media that fit every business budget.</p>
            </div>
          </div>

          <div className="flex items-center space-x-3.5">
            <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-400/20 text-indigo-400 shrink-0">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-white text-xs sm:text-sm font-bold">Code Cleanup & Custom</h5>
              <p className="text-slate-400 text-[11px] mt-0.5">We remove unwanted features and customize your existing codebase.</p>
            </div>
          </div>

          <div className="flex items-center space-x-3.5">
            <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-400/20 text-emerald-400 shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-white text-xs sm:text-sm font-bold">Fast Live Deployment</h5>
              <p className="text-slate-400 text-[11px] mt-0.5">Prompt milestone delivery with live server setup and mobile testing.</p>
            </div>
          </div>

          <div className="flex items-center space-x-3.5">
            <div className="p-3 rounded-2xl bg-pink-500/10 border border-pink-400/20 text-pink-400 shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-white text-xs sm:text-sm font-bold">Direct WhatsApp Support</h5>
              <p className="text-slate-400 text-[11px] mt-0.5">Instant communication on 0300 0610586 and fast project updates.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
