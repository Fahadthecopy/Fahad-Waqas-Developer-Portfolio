/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Sparkles,
  Image as ImageIcon,
  Film,
  Code2,
  PenTool,
  Bot,
  FileSearch,
  CheckCircle2,
  ArrowRight,
  SlidersHorizontal,
  Phone
} from 'lucide-react';
import {
  ServiceHeroHeader,
  ServiceWorkflow,
  ServiceDeliverablesAndTools,
  ExpandableSpecDrawer,
  ServiceSpecificFaq
} from './ServiceShared';
import ServiceAdvisoryAndOrderSystem, {
  SemanticMetricComparisonCard
} from './ServiceAdvisoryAndOrderSystem';

const completeAiFaqs = [
  {
    question: 'What media assets are covered under AI Image & Video Generation?',
    answer: 'AI Image Generation covers studio product photos, YouTube thumbnails, marketing banners, and social media graphics (from PKR 100/post). AI Video Generation covers animated explainers, 3D cartoon scenes, and vertical social reels (from PKR 150/reel).'
  },
  {
    question: 'How does AI Website Creation compare to standard templates?',
    answer: 'We use AI-assisted prototyping and coding for speed, then verify every line of HTML/React/TypeScript, responsive breakpoint, and form/API handler manually so you receive clean, reliable production code.'
  },
  {
    question: 'Can you build AI Chatbots and workflow automations for my business?',
    answer: 'Yes. We configure AI chatbots grounded in your real service details and FAQs to answer visitor questions 24/7, qualify leads, and automate repetitive intake or spreadsheet tasks.'
  },
  {
    question: 'Is AI Content Creation reviewed by a human before delivery?',
    answer: 'Always. Every marketing copy draft, product description, caption, and SEO outline is edited manually for natural tone, brand accuracy, and readability.'
  }
];

import aiProductImg from '../../assets/images/ai_product_studio_1796285236293.jpg';
import aiThumbnailImg from '../../assets/images/ai_youtube_thumbnail_1796285236053.jpg';
import aiCartoonImg from '../../assets/images/ai_3d_cartoon_frame_1796285236558.jpg';
import aiSocialImg from '../../assets/images/ai_social_graphic_1796285235619.jpg';

interface CompleteAiSectionProps {
  onContactService: (serviceName: string) => void;
}

type AiPillarKey =
  | 'images'
  | 'videos'
  | 'websites'
  | 'content'
  | 'automation'
  | 'research';

interface AiPillarSpec {
  id: AiPillarKey;
  title: string;
  practicalUse: string;
  icon: React.ComponentType<{ className?: string }>;
  capabilities: { name: string; benefit: string }[];
}

const aiPillars: AiPillarSpec[] = [
  {
    id: 'images',
    title: 'AI Image Generation',
    practicalUse: 'Turn product ideas and campaigns into clean studio visuals, thumbnails, and social graphics without costly photoshoots.',
    icon: ImageIcon,
    capabilities: [
      { name: 'Professional Image Creation', benefit: 'Custom high-resolution visuals tailored to brand colors and composition.' },
      { name: 'Product Images', benefit: 'Clean e-commerce product scenes with studio lighting and neutral backdrops.' },
      { name: 'Social Media Graphics', benefit: 'Scroll-stopping posts sized for Instagram, Facebook, and LinkedIn (PKR 100/post).' },
      { name: 'YouTube Thumbnails', benefit: 'High-contrast creator visual backdrops engineered for strong click appeal.' },
      { name: 'Marketing Images', benefit: 'Promotional campaign banners for ads, launches, and seasonal offers.' },
      { name: 'Creative Visuals', benefit: 'Concept illustrations and editorial art styles matching modern brand identities.' }
    ]
  },
  {
    id: 'videos',
    title: 'AI Video Generation',
    practicalUse: 'Produce short promotional clips, animated explainers, 3D cartoon scenes, and vertical reels quickly for social channels.',
    icon: Film,
    capabilities: [
      { name: 'AI-Generated Videos', benefit: 'Concept-to-clip visual sequences for digital ads and explainers.' },
      { name: 'Animated Videos', benefit: 'Clean motion explainers clarifying product features and onboarding steps.' },
      { name: '3D Cartoon Videos', benefit: 'Stylized 3D character storytelling for engaging educational or brand reels.' },
      { name: 'Promotional Videos', benefit: 'Concise offer highlights built for product launches and service promos.' },
      { name: 'Social Media Videos', benefit: 'Vertical reels formatted for Instagram, TikTok & Facebook (PKR 150/reel).' },
      { name: 'YouTube Content Creation', benefit: 'B-roll sequences, visual hooks, and Shorts packages for creators.' }
    ]
  },
  {
    id: 'websites',
    title: 'AI Website Development',
    practicalUse: 'Combine AI-assisted speed with hands-on software engineering to prototype, design, and build production web solutions faster.',
    icon: Code2,
    capabilities: [
      { name: 'AI-Assisted Website Creation', benefit: 'Rapid layout assembly combined with clean human-reviewed production code.' },
      { name: 'AI Website Design', benefit: 'Exploring tailored UI directions and visual hierarchies before coding.' },
      { name: 'AI-Assisted Coding', benefit: 'Faster feature scaffolding verified with TypeScript and clean architecture.' },
      { name: 'Website Prototyping', benefit: 'Interactive clickable concepts ready for stakeholder review in days.' },
      { name: 'UI/UX Concepts', benefit: 'Multiple user-flow layouts tested early to keep navigation effortless.' },
      { name: 'AI-Powered Web Solutions', benefit: 'Integrating smart search, summarization, and Gemini API tools into web apps.' }
    ]
  },
  {
    id: 'content',
    title: 'AI Content Creation',
    practicalUse: 'Create structured, human-edited marketing copy, product descriptions, captions, and SEO drafts that match your brand voice.',
    icon: PenTool,
    capabilities: [
      { name: 'Blog Content', benefit: 'Well-organized article drafts edited for clarity, structure, and readability.' },
      { name: 'SEO Content', benefit: 'Search-intent aligned landing copy with clean H1–H3 formatting.' },
      { name: 'Social Media Captions', benefit: 'Engaging post captions paired with relevant hooks and hashtags.' },
      { name: 'Marketing Copy', benefit: 'Persuasive value propositions, email promos, and ad headline variations.' },
      { name: 'Product Descriptions', benefit: 'Scannable e-commerce descriptions highlighting benefits and specifications.' },
      { name: 'Creative Writing', benefit: 'Brand storytelling, video scripts, and campaign narrative concepts.' }
    ]
  },
  {
    id: 'automation',
    title: 'AI Automation',
    practicalUse: 'Save hours every week by automating customer FAQs, repetitive data entry, and business intake workflows.',
    icon: Bot,
    capabilities: [
      { name: 'Workflow Automation', benefit: 'Connecting forms, spreadsheets, and notifications so tasks run automatically.' },
      { name: 'AI Chatbots', benefit: 'Website assistants answering common visitor questions and capturing leads 24/7.' },
      { name: 'Customer Support Automation', benefit: 'Smart ticket routing and instant first-response help grounded in your docs.' },
      { name: 'Repetitive Task Automation', benefit: 'Automating formatting, tagging, summaries, and weekly status updates.' },
      { name: 'AI-Assisted Business Processes', benefit: 'Practical custom pipelines tailored to real daily team operations.' }
    ]
  },
  {
    id: 'research',
    title: 'AI Research & Productivity',
    practicalUse: 'Turn scattered PDFs, notes, and market data into structured summaries, insights, and faster daily workflows.',
    icon: FileSearch,
    capabilities: [
      { name: 'AI Research Tools', benefit: 'Guided synthesis of competitor offerings, trends, and industry references.' },
      { name: 'Data Analysis', benefit: 'Cleaning spreadsheets and spotting clear patterns in customer or sales logs.' },
      { name: 'Document Assistance', benefit: 'Summarizing long proposals, drafting SOPs, and organizing knowledge bases.' },
      { name: 'AI Productivity Workflows', benefit: 'Custom prompt libraries and reusable templates tailored to your team daily tasks.' },
      { name: 'Business Research', benefit: 'Fast market overviews and structured comparison briefs before launching offers.' }
    ]
  }
];

const gallerySamples = [
  {
    title: 'E-Commerce Product Studio Visual',
    category: 'Product Images',
    aspect: '4:3',
    img: aiProductImg,
    useCase: 'Hero product cards, online store catalogs, and clean ad creatives without studio photography costs.'
  },
  {
    title: 'Brand Social Media Creative',
    category: 'Social Graphics · PKR 100/post',
    aspect: '1:1',
    img: aiSocialImg,
    useCase: 'Architectural lighting graphics for Instagram, LinkedIn, and product announcements.'
  },
  {
    title: 'Creator YouTube Thumbnail Scene',
    category: 'YouTube Thumbnails',
    aspect: '16:9',
    img: aiThumbnailImg,
    useCase: 'High-contrast workspace compositions designed to boost video click appeal cleanly.'
  },
  {
    title: '3D Cartoon Storytelling Frame',
    category: 'AI Video & 3D Reels · PKR 150/reel',
    aspect: '16:9',
    img: aiCartoonImg,
    useCase: 'Stylized 3D animated characters for explainer videos, Shorts, and brand storytelling.'
  }
];

export default function CompleteAiSection({ onContactService }: CompleteAiSectionProps) {
  const [activePillar, setActivePillar] = useState<AiPillarKey>('images');
  const [aiPostCount, setAiPostCount] = useState<number>(10);
  const [aiReelCount, setAiReelCount] = useState<number>(5);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([
    'Instagram',
    'Facebook',
    'TikTok',
    'YouTube Shorts'
  ]);

  const togglePlatform = (platform: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platform) ? prev.filter((p) => p !== platform) : [...prev, platform]
    );
  };

  const totalPostsCost = aiPostCount * 100;
  const totalReelsCost = aiReelCount * 150;
  const totalAiCostPKR = totalPostsCost + totalReelsCost;
  const totalAiCostUSD = Math.round(totalAiCostPKR / 278);

  const aiOrderWhatsappUrl = `https://wa.me/923000610586?text=${encodeURIComponent(
    `Hi Fahad! I want to order AI Content Services:\n- ${aiPostCount} AI Posts (PKR ${totalPostsCost})\n- ${aiReelCount} AI Reels (PKR ${totalReelsCost})\n- Platforms: ${selectedPlatforms.join(', ') || 'All Platforms'}\nTotal Estimate: PKR ${totalAiCostPKR.toLocaleString()} (~$${totalAiCostUSD} USD).`
  )}`;

  const currentPillar = aiPillars.find((p) => p.id === activePillar) || aiPillars[0];
  const CurrentIcon = currentPillar.icon;

  return (
    <div id="service-complete-ai" className="scroll-mt-24 space-y-6">
      <ServiceHeroHeader
        indexLabel="06. Complete AI"
        categoryLabel="Images · Video · Web · Content · Automation · Research"
        title="Practical Artificial Intelligence Solutions for Content, Media, Code & Automation"
        subtitle="From studio product images, 3D cartoon videos, and promotional reels to AI-assisted websites, customer chatbots, and productivity workflows—every AI capability tailored to real business work."
        accentColor="indigo"
        primaryCtaLabel="Start Complete AI Project"
        onPrimaryCta={() => onContactService('Complete AI')}
        whatsappMessage="Hi Fahad, I am interested in your Complete AI services (Images, Videos, Web, Content & Automation)!"
        highlights={[
          { label: 'AI Social Posts', value: 'PKR 100 / Post' },
          { label: 'AI Video Reels', value: 'PKR 150 / Reel' },
          { label: 'Coverage', value: '6 Full AI Disciplines' },
          { label: 'Quality Standard', value: 'Human-Verified Polish' }
        ]}
      />

      {/* Interactive AI Services Dashboard (6 Pillars Explorer) */}
      <div className="p-5 sm:p-7 rounded-3xl bg-[#0b101e]/85 border border-white/[0.08] space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono text-indigo-400">AI Services Dashboard</div>
            <h4 className="font-display text-white text-lg sm:text-xl font-bold mt-0.5">
              Explore All 6 Practical AI Service Categories
            </h4>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#050811] border border-white/[0.08]">
            {aiPillars.map((pillar) => {
              const active = activePillar === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActivePillar(pillar.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-indigo-400 text-slate-950 font-semibold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {pillar.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active AI Pillar Detail View */}
        <div className="p-5 rounded-2xl bg-[#050811]/90 border border-white/[0.07] space-y-5">
          <div className="flex items-start space-x-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-400/25 text-indigo-400 shrink-0">
              <CurrentIcon className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-white text-base font-bold">{currentPillar.title}</h5>
              <p className="text-slate-300 text-xs sm:text-sm mt-1 leading-relaxed">
                {currentPillar.practicalUse}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {currentPillar.capabilities.map((cap) => (
              <div
                key={cap.name}
                className="p-3.5 rounded-xl bg-[#0b101e] border border-white/[0.07] hover:border-indigo-400/35 transition-colors"
              >
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span className="text-xs font-semibold text-white">{cap.name}</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">{cap.benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Image Generation Gallery & AI Video Showcase */}
      <div className="p-5 sm:p-7 rounded-3xl bg-[#0b101e]/85 border border-white/[0.08] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <div className="text-xs font-mono text-indigo-400">
              AI Image Generation Gallery & AI Video Visual Showcase
            </div>
            <h4 className="font-display text-white text-lg sm:text-xl font-bold mt-0.5">
              Sample Creative Formats: Product Visuals, Thumbnails, Social Posts & 3D Animation
            </h4>
          </div>
          <span className="text-xs font-mono text-slate-400">
            Custom Brand Dimensions · Ready to Publish
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {gallerySamples.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-[#050811]/90 border border-white/[0.08] hover:border-indigo-400/35 transition-colors overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] w-full bg-[#0b101e] overflow-hidden relative">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-slate-200">
                    <span className="truncate">{item.category}</span>
                    <span className="text-indigo-300 shrink-0">{item.aspect}</span>
                  </div>
                </div>
                <div className="p-4">
                  <h5 className="text-white text-sm font-semibold">{item.title}</h5>
                  <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">{item.useCase}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* AI Video Production Breakdown Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-2">
          {[
            {
              title: 'Animated & 3D Cartoon Videos',
              specs: 'Storyboarded scenes · Character consistency · Clean voiceover/caption pacing',
              use: 'Ideal for product explainers, brand stories, and educational YouTube Shorts.'
            },
            {
              title: 'Promotional Reels & Social Videos',
              specs: '9:16 vertical format · Crisp product hooks · Ready for IG, TikTok & FB',
              use: 'Cost-effective short-form marketing starting at PKR 150 per reel.'
            },
            {
              title: 'YouTube Long & Short Packages',
              specs: 'Custom thumbnail backdrop + B-roll scenes + structured SEO title & description',
              use: 'Helps creators publish consistently with higher visual production value.'
            }
          ].map((vid) => (
            <div
              key={vid.title}
              className="p-4 rounded-2xl bg-[#050811]/85 border border-white/[0.07]"
            >
              <div className="text-xs font-semibold text-white">{vid.title}</div>
              <div className="text-[11px] font-mono text-indigo-300 mt-1">{vid.specs}</div>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">{vid.use}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive AI Posts & AI Reels Cost Calculator */}
      <div className="p-5 sm:p-7 rounded-3xl bg-[#0b101e]/90 border border-indigo-400/25 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/[0.07]">
          <div>
            <div className="text-xs font-mono text-indigo-400 flex items-center space-x-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Interactive AI Posts & Reels Calculator</span>
            </div>
            <h4 className="font-display text-white text-lg sm:text-xl font-bold mt-0.5">
              1 AI Post = PKR 100 · 1 AI Reel = PKR 150
            </h4>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {['Instagram', 'Facebook', 'TikTok', 'YouTube Shorts'].map((plat) => {
              const selected = selectedPlatforms.includes(plat);
              return (
                <button
                  key={plat}
                  type="button"
                  onClick={() => togglePlatform(plat)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    selected
                      ? 'bg-indigo-400 text-slate-950 border-indigo-400 font-semibold'
                      : 'bg-[#050811] text-slate-400 border-white/[0.08] hover:text-white'
                  }`}
                >
                  {plat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2 text-xs">
              <span className="font-semibold text-slate-200">AI Posts (PKR 100 each)</span>
              <span className="font-mono font-bold text-indigo-300 tabular-nums">{aiPostCount} Posts</span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              step="1"
              value={aiPostCount}
              onChange={(e) => setAiPostCount(parseInt(e.target.value, 10) || 0)}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-400"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1 tabular-nums">
              <span>0</span>
              <span>Subtotal: PKR {totalPostsCost.toLocaleString()}</span>
              <span>50</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 mb-2 text-xs">
              <span className="font-semibold text-slate-200">AI Reels (PKR 150 each)</span>
              <span className="font-mono font-bold text-sky-300 tabular-nums">{aiReelCount} Reels</span>
            </div>
            <input
              type="range"
              min="0"
              max="30"
              step="1"
              value={aiReelCount}
              onChange={(e) => setAiReelCount(parseInt(e.target.value, 10) || 0)}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-400"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1 tabular-nums">
              <span>0</span>
              <span>Subtotal: PKR {totalReelsCost.toLocaleString()}</span>
              <span>30</span>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#050811] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-[11px] font-mono text-slate-400">
              Estimated Total ({aiPostCount} Posts + {aiReelCount} Reels)
            </div>
            <div className="flex items-baseline space-x-2 mt-0.5">
              <span className="font-display text-2xl font-bold text-white tabular-nums">
                PKR {totalAiCostPKR.toLocaleString()}
              </span>
              <span className="text-xs font-mono text-slate-400 tabular-nums">
                (~${totalAiCostUSD} USD)
              </span>
            </div>
          </div>

          <a
            href={aiOrderWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs flex items-center justify-center space-x-2 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Order on WhatsApp</span>
          </a>
        </div>
      </div>

      {/* AI Automation & AI Website Creation Visual Flow Diagrams */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* AI Website Creation Workflow */}
        <div className="p-5 sm:p-6 rounded-3xl bg-[#0b101e]/85 border border-white/[0.08] space-y-4">
          <div>
            <div className="text-xs font-mono text-indigo-400">AI Website Creation Workflow</div>
            <h4 className="font-display text-white text-lg font-bold mt-0.5">
              Speed of AI Prototyping + Precision of Human Engineering
            </h4>
          </div>

          <div className="space-y-2.5">
            {[
              { step: '01', name: 'UI/UX Concept & Wireframe', note: 'Generate clean page layout directions matching client goals.' },
              { step: '02', name: 'AI-Assisted Component Coding', note: 'Build React/HTML/Tailwind sections rapidly without bloat.' },
              { step: '03', name: 'Human Code Review & Security', note: 'Verify responsive behavior, clean forms, backend APIs & speed.' },
              { step: '04', name: 'Production Launch', note: 'Deploy an affordable, custom-polished site ready for real traffic.' }
            ].map((st) => (
              <div
                key={st.step}
                className="p-3 rounded-2xl bg-[#050811]/90 border border-white/[0.07] flex items-start space-x-3"
              >
                <span className="font-mono text-xs font-bold text-indigo-400 tabular-nums mt-0.5">
                  {st.step}
                </span>
                <div>
                  <div className="text-xs font-semibold text-white">{st.name}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{st.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Automation Flow Diagram */}
        <div className="p-5 sm:p-6 rounded-3xl bg-[#0b101e]/85 border border-white/[0.08] space-y-4">
          <div>
            <div className="text-xs font-mono text-indigo-400">AI Automation Flow Diagram</div>
            <h4 className="font-display text-white text-lg font-bold mt-0.5">
              How Business Tasks & Customer Support Automate Cleanly
            </h4>
          </div>

          <div className="p-4 rounded-2xl bg-[#050811]/90 border border-white/[0.07] space-y-3">
            {[
              {
                stage: 'Trigger Event',
                detail: 'Customer sends website chat message, form inquiry, or support email'
              },
              {
                stage: 'AI Reasoning & Context Lookup',
                detail: 'Reads verified business pricing, FAQs, or order policy documents'
              },
              {
                stage: 'Automated Action',
                detail: 'Replies accurately, qualifies lead scope, logs row to sheet/CRM, or alerts owner'
              },
              {
                stage: 'Measurable Result',
                detail: 'Instant response 24/7 with zero missed leads and fewer manual repetitive tasks'
              }
            ].map((node, idx, arr) => (
              <div key={node.stage} className="space-y-2">
                <div className="p-3 rounded-xl bg-[#0b101e] border border-white/[0.08] flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-white">{node.stage}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{node.detail}</div>
                  </div>
                  {idx < arr.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-indigo-400 shrink-0 rotate-90 sm:rotate-0" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Expandable Full Matrix of All 6 AI Pillars */}
      <ExpandableSpecDrawer
        title="Complete AI Capabilities Index (All 34 Tools & Use Cases Across 6 Disciplines)"
        summary="Expand to browse every capability across Images, Video, Web, Content, Automation, and Research."
        icon={SlidersHorizontal}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {aiPillars.map((pillar) => (
            <div key={pillar.id} className="p-4 rounded-xl bg-[#0b101e] border border-white/[0.07]">
              <div className="text-xs font-semibold text-indigo-300 mb-2">{pillar.title}</div>
              <ul className="space-y-1.5 text-[11px] text-slate-300">
                {pillar.capabilities.map((c) => (
                  <li key={c.name}>· {c.name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </ExpandableSpecDrawer>

      {/* Workflow */}
      <ServiceWorkflow
        heading="Complete AI Delivery Workflow"
        subheading="Human direction paired with reliable AI execution—never unedited generic output."
        accentText="text-indigo-400"
        steps={[
          { step: '01', title: 'Goal Brief', description: 'Define media format, web prototype, or automation need.' },
          { step: '02', title: 'Prompt & Spec', description: 'Design brand style guidelines, knowledge docs, or flow logic.' },
          { step: '03', title: 'AI Generation', description: 'Produce visuals, videos, code, copy, or workflow runs.' },
          { step: '04', title: 'Human Polish', description: 'Review typography, accuracy, framing, and code cleanliness.' },
          { step: '05', title: 'Revisions', description: 'Refine outputs directly around your brand feedback.' },
          { step: '06', title: 'Ready Assets', description: 'Deliver publish-ready files, prompts, or live automations.' }
        ]}
      />

      {/* Illustrative AI Production & QA Delta Benchmarks */}
      <SemanticMetricComparisonCard
        title="Human-Verified AI Workflow Benchmarks (Sample Model)"
        subtitle="Why structured prompts, real brand rules, and human QA outperform raw unedited AI output."
        isSample={true}
        rows={[
          {
            label: 'Brand Visual & Copy Consistency',
            previousPercent: 42,
            currentPercent: 95,
            higherIsBetter: true,
            note: 'Guided brand dimensions, tone constraints & manual curation'
          },
          {
            label: 'Structured Automation Reliability',
            previousPercent: 38,
            currentPercent: 91,
            higherIsBetter: true,
            note: 'Grounded FAQ/data validation & clear error fallbacks'
          },
          {
            label: 'Manual Rework & Generic Output Rate',
            previousPercent: 64,
            currentPercent: 11,
            higherIsBetter: false,
            note: 'Clear pre-generation specs prevent costly regeneration loops'
          },
          {
            label: 'Human Final Sign-Off Standard',
            previousPercent: 100,
            currentPercent: 100,
            higherIsBetter: true,
            note: 'Every AI asset & automation flow receives manual pre-delivery QA'
          }
        ]}
      />

      {/* Complete AI Capabilities, Client Mistakes, Solutions & Dynamic Order Configurator */}
      <ServiceAdvisoryAndOrderSystem serviceId="complete-ai" />

      {/* Deliverables & CTA */}
      <ServiceDeliverablesAndTools
        deliverables={[
          'High-resolution product images, social posts, thumbnails & promotional reels',
          'Human-edited marketing copy, SEO drafts & product descriptions',
          'AI-assisted website prototypes & Gemini-powered web workflows',
          'Configured AI chatbots, workflow automations & reusable prompt sheets'
        ]}
        benefits={[
          'Produce studio-grade visuals and videos at a fraction of agency cost',
          'Respond to customer inquiries faster with tailored AI support flows',
          'Launch website concepts and content campaigns in days instead of weeks',
          'Zero raw robotic output—everything is reviewed and refined manually'
        ]}
        tools={['Gemini AI Models', 'AI Image & Video Studio', 'React / TypeScript', 'Chatbot & Webhook Flows', 'SEO Content Editing', 'Research & Data Automation']}
        ctaTitle="Ready to Put Complete AI to Work for Your Brand?"
        ctaDescription="From PKR 100 social posts and PKR 150 reels to full AI chatbots and AI-assisted websites—message me with what you need."
        ctaButtonText="Order Complete AI Service"
        onCtaClick={() => onContactService('Complete AI')}
        whatsappText="Hi Fahad, I want to discuss Complete AI services (Images, Videos, Websites, Content, or Automation)!"
      />

      {/* Complete AI-Only FAQs */}
      <ServiceSpecificFaq
        serviceTitle="Complete AI"
        accentText="text-indigo-400"
        items={completeAiFaqs}
      />
    </div>
  );
}
