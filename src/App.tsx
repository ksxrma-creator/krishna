/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { 
  RotateCcw, 
  ArrowLeft, 
  Monitor, 
  Tablet, 
  Smartphone, 
  Sparkles, 
  Smile, 
  LayoutGrid, 
  Search, 
  Code,
  Flame,
  AlertCircle,
  HelpCircle,
  Play,
  Heart,
  Globe,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  Info
} from 'lucide-react';

import { Template, ClientQuote, InspectorData } from './types';
import { SaasLandingPage, PortfolioAgencyPage, MinimalShopPage } from './data/templates';
import { ClientFeedbackToast } from './components/ClientFeedbackToast';
import { LogoWarningModal } from './components/LogoWarningModal';
import { ExcusesModal } from './components/ExcusesModal';

// Static quote data for the annoying client simulation
const clientQuotes: ClientQuote[] = [
  { text: "Can you make the logo bigger? Like, way bigger. It needs to dominate the layout.", severity: "high", emotion: "😠 Corporate Demand" },
  { text: "Can you make it pop? Like, visually hop out of the monitor screens and dance around.", severity: "critical", emotion: "✨ Buzzword Attack" },
  { text: "My nephew has a pirated copy of Photoshop and he said this layout should only take 8 minutes.", severity: "critical", emotion: "🤡 Downplaying" },
  { text: "We absolutely love the clean minimalist spacing, but can we fit 14 huge red banners on top?", severity: "medium", emotion: "📈 Growth Metrics" },
  { text: "Could we pay you in corporate exposure? Our brand index is very popular among creative college students!", severity: "critical", emotion: "💸 Extreme Audacity" },
  { text: "Could we change the color scheme design entirely? We launch in about 45 minutes.", severity: "critical", emotion: "⏰ Last-Minute Crisis" },
  { text: "We understand the concept of white space, but can we make the white space look more colorful and busy?", severity: "medium", emotion: "🤔 Grid Paradox" },
  { text: "Can we use Comic Sans for body layouts? It feels way more family-friendly and authentic.", severity: "high", emotion: "🤪 Type Horror" },
  { text: "Can you make the blue hex colors look a little warmer, happier, and less cold?", severity: "low", emotion: "🎨 Spatial Warmth" },
  { text: "We don't have a liquid development budget. Let's split potential future app profits fifty-fifty instead!", severity: "high", emotion: "💰 Venture Hopium" },
  { text: "I honestly do not know what I want yet, but I'll definitely know it when I see it built.", severity: "medium", emotion: "🤯 Creative Mystery" },
  { text: "Can you add a flashing marquee that scrolls through the history of our client services?", severity: "high", emotion: "🧱 Scope Creep" }
];

export default function App() {
  const [currentTemplate, setCurrentTemplate] = useState<'saas' | 'portfolio' | 'shop' | 'custom'>('saas');
  const [urlField, setUrlField] = useState('browser://workspace/saas-landing-page');
  const [viewportSize, setViewportSize] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  
  // Custom Live Code block
  const [customHtml, setCustomHtml] = useState<string>(`<!-- Enter custom HTML elements for style experiments! -->
<div class="p-8 text-center bg-zinc-50 border border-zinc-150 rounded-2xl max-w-md mx-auto my-10">
  <span class="inline-block px-3 py-1 bg-rose-50 text-rose-700 text-[10px] font-extrabold uppercase rounded-full mb-3">
    ⚠️ Client Alert #401
  </span>
  <h1 class="text-xl font-bold tracking-tight text-zinc-950 mb-2">
    "Can we make it more viral?"
  </h1>
  <p class="text-xs text-zinc-500 leading-relaxed max-w-sm mx-auto mb-4">
    An organic layout design that fits standard social shares. Modify these styles below and tap 'Apply'.
  </p>
  <button class="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold shadow-xs hover:bg-indigo-700 transition-all cursor-pointer">
    Accept Budget Plan
  </button>
</div>`);

  // Meme Modes State
  const [isMakeItPop, setIsMakeItPop] = useState(false);
  const [isComicSans, setIsComicSans] = useState(false);
  const [is12ColumnGrid, setIs12ColumnGrid] = useState(false);
  const [isInspectorActive, setIsInspectorActive] = useState(false);
  
  // Fun Scale & Modals
  const [logoScale, setLogoScale] = useState(1.0);
  const [showLogoModal, setShowLogoModal] = useState(false);
  const [showExcusesModal, setShowExcusesModal] = useState(false);
  
  // Active Feedback status toasts
  const [activeToast, setActiveToast] = useState<ClientQuote | null>(null);
  
  // Inspector coordinates hovered
  const [inspectData, setInspectData] = useState<InspectorData | null>(null);
  const [mouseCoords, setMouseCoords] = useState({ x: 0, y: 0 });

  const simulatedViewportRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto clean inspector state on exit
  useEffect(() => {
    if (!isInspectorActive) {
      setInspectData(null);
    }
  }, [isInspectorActive]);

  // Handle logo scale increments
  const handleLogoUp = () => {
    const nextScale = logoScale + 0.25;
    if (nextScale > 2.75) {
      setLogoScale(1.0);
      setShowLogoModal(true);
    } else {
      setLogoScale(nextScale);
    }
  };

  // Trigger simulated client feedback toast
  const triggerClientFeedback = () => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }

    const randomIndex = Math.floor(Math.random() * clientQuotes.length);
    const selectQuote = clientQuotes[randomIndex];
    setActiveToast(selectQuote);

    // Auto hide toast after 7500ms
    toastTimerRef.current = setTimeout(() => {
      setActiveToast(null);
    }, 7500);
  };

  const closeToast = () => {
    setActiveToast(null);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
  };

  // Inspect hovering operations
  const handleInspectHover = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isInspectorActive) return;
    const target = e.target as HTMLElement;
    if (!target || target === simulatedViewportRef.current) return;

    const rect = target.getBoundingClientRect();
    const computedStyle = window.getComputedStyle(target);

    setInspectData({
      tagName: target.tagName.toLowerCase(),
      width: Math.round(rect.width),
      height: Math.round(rect.height),
      color: computedStyle.color,
      fontFamily: computedStyle.fontFamily.replace(/["']/g, '')
    });
  };

  const handleInspectMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isInspectorActive) return;
    setMouseCoords({ x: e.clientX, y: e.clientY });
  };

  const handleInspectLeave = () => {
    setInspectData(null);
  };

  // Navigate back / refresh template helper
  const navigateHome = () => {
    setCurrentTemplate('saas');
    setUrlField('browser://workspace/saas-landing-page');
  };

  const handleTemplateSelect = (key: 'saas' | 'portfolio' | 'shop') => {
    setCurrentTemplate(key);
    if (key === 'saas') setUrlField('browser://workspace/saas-landing-page');
    else if (key === 'portfolio') setUrlField('browser://workspace/creative-agency');
    else if (key === 'shop') setUrlField('browser://workspace/minimal-shop');
  };

  const handleCustomEditorOpen = () => {
    setCurrentTemplate('custom');
    setUrlField('browser://live-editor');
  };

  // Reset all filters easily
  const handleResetFilters = () => {
    setIsMakeItPop(false);
    setIsComicSans(false);
    setIs12ColumnGrid(false);
    setIsInspectorActive(false);
    setLogoScale(1.0);
    setActiveToast(null);
  };

  return (
    <div className="min-h-screen bg-brand-bg text-zinc-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* TOP CHROME WINDOW HEADER BAR */}
      <header className="bg-brand-surface border-b border-brand-border px-5 py-3 flex flex-col md:flex-row items-center justify-between gap-4 z-50 shadow-md">
        
        {/* LOGO TEXT - DYNAMIC SIZES VIA MEME SCALE */}
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1.5 mr-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 hover:bg-rose-600 block transition-all" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 hover:bg-amber-600 block transition-all" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 hover:bg-emerald-600 block transition-all" />
          </div>
          
          <h1 
            id="logo"
            onClick={handleLogoUp}
            style={{ 
              transform: `scale(${logoScale})`,
              transformOrigin: 'left center',
              transition: 'transform 0.18s cubic-bezier(0.175, 0.885, 0.32, 1.25)' 
            }}
            className="font-display font-extrabold text-[13px] text-indigo-400 tracking-[0.12em] cursor-pointer hover:text-indigo-300 whitespace-nowrap mr-3 group"
            title="Make Logo Bigger!"
          >
            DESIGNER PRO-BROWSER <span className="text-[9px] text-zinc-500 font-normal opacity-0 group-hover:opacity-100 transition-all ml-1">(scale)</span>
          </h1>
        </div>

        {/* BROWSER INTERACTION RAIL */}
        <div className="flex items-center gap-2.5 w-full md:w-auto flex-1 max-w-2xl px-1">
          {/* Back Button */}
          <button 
            onClick={navigateHome}
            disabled={currentTemplate === 'saas'}
            className={`w-8 h-8 rounded-lg bg-brand-input border border-brand-border flex items-center justify-center transition-all ${
              currentTemplate === 'saas' 
                ? 'opacity-40 cursor-not-allowed' 
                : 'hover:bg-brand-border text-zinc-200 hover:text-indigo-400 cursor-pointer'
            }`}
            title="Return to SaaS Home"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          {/* Refresh / Reset Button */}
          <button 
            onClick={handleResetFilters}
            className="w-8 h-8 rounded-lg bg-brand-input border border-brand-border flex items-center justify-center hover:bg-brand-border text-zinc-300 hover:text-indigo-400 cursor-pointer/ transition-all"
            title="Reset active visual styles"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          {/* Simulated URL Input */}
          <div className="flex-1 flex items-center bg-brand-input border border-brand-border rounded-lg px-3 py-1 bg-zinc-950/70 select-none">
            <Globe className="w-3.5 h-3.5 text-zinc-500 shrink-0 mr-2.5" />
            <input 
              type="text" 
              readOnly 
              value={urlField}
              className="bg-transparent border-none text-zinc-300 text-xs w-full outline-hidden font-mono focus:ring-0 cursor-default"
            />
          </div>
        </div>

        {/* DEVICE COMPATIBILITY SWITCHERS */}
        <div className="flex items-center gap-1.5 bg-brand-input border border-brand-border p-1 rounded-xl shadow-xs">
          {(['desktop', 'tablet', 'mobile'] as const).map(device => (
            <button
              key={device}
              onClick={() => setViewportSize(device)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                viewportSize === device 
                  ? 'bg-indigo-600 text-white shadow-xs' 
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-brand-border'
              }`}
            >
              {device === 'desktop' && <Monitor className="w-3.5 h-3.5" />}
              {device === 'tablet' && <Tablet className="w-3.5 h-3.5" />}
              {device === 'mobile' && <Smartphone className="w-3.5 h-3.5" />}
              <span className="capitalize">{device}</span>
            </button>
          ))}
        </div>

      </header>

      {/* CORE WORKSPACE ENVIRONMENT */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        
        {/* SIDEBAR NAVIGATION PANEL */}
        <aside className="w-full lg:w-72 bg-brand-surface lg:border-r border-brand-border p-6 flex flex-col gap-6 overflow-y-auto shrink-0 border-b lg:border-b-0">
          
          {/* FUN MEME BUTTONS SECTION */}
          <div className="flex flex-col gap-2">
            <h4 className="text-[10px] uppercase font-bold tracking-widest text-amber-500 flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              🔥 MEME CONTROLS (FUN)
            </h4>
            
            <div className="flex flex-col gap-2 mt-2">
              {/* Make it Pop toggle */}
              <button
                onClick={() => setIsMakeItPop(p => !p)}
                className={`w-full p-2.5 text-xs text-left font-semibold rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                  isMakeItPop 
                    ? 'bg-purple-600/10 border-purple-500/50 text-purple-300' 
                    : 'bg-brand-input border-brand-border text-zinc-300 hover:bg-brand-border'
                }`}
              >
                <span>Make It Pop! ✨</span>
                <span className={`w-2 h-2 rounded-full ${isMakeItPop ? 'bg-purple-500 shadow-xs' : 'bg-zinc-600'}`} />
              </button>

              {/* Comic Sans Filter toggle */}
              <button
                onClick={() => setIsComicSans(p => !p)}
                className={`w-full p-2.5 text-xs text-left font-semibold rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                  isComicSans 
                    ? 'bg-amber-600/15 border-amber-500/50 text-amber-300' 
                    : 'bg-brand-input border-brand-border text-zinc-300 hover:bg-brand-border'
                }`}
              >
                <span>Comic Sans Filter 🤡</span>
                <span className={`w-2 h-2 rounded-full ${isComicSans ? 'bg-amber-500 shadow-xs' : 'bg-zinc-600'}`} />
              </button>

              {/* Client Feedback Simulator Trigger-Button */}
              <button
                onClick={triggerClientFeedback}
                className="w-full p-2.5 text-xs text-left font-semibold bg-brand-input border border-brand-border text-xs rounded-xl text-zinc-300 hover:border-rose-500/50 hover:bg-rose-500/5 hover:text-rose-300 transition-all flex items-center justify-between cursor-pointer"
              >
                <span>Client Feedback Simulator 💬</span>
                <span className="text-[9px] uppercase font-extrabold bg-rose-500/20 text-rose-400 px-1.5 py-0.5 rounded border border-rose-500/20">
                  Rage
                </span>
              </button>

              {/* Bigger Logo Scaling */}
              <button
                onClick={handleLogoUp}
                className="w-full p-2.5 text-xs text-left font-semibold bg-brand-input border border-brand-border rounded-xl text-zinc-300 hover:bg-brand-border transition-all flex items-center justify-between cursor-pointer"
              >
                <span>Make Logo Bigger! 📈</span>
                <span className="text-[10px] font-bold text-indigo-400 uppercase">
                  +{Math.round((logoScale - 1.0) * 100)}%
                </span>
              </button>
            </div>
          </div>

          {/* DESIGN HELPERS CONTROLS */}
          <div className="flex flex-col gap-2">
            <h4 className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">
              📐 DESIGN HELPERS
            </h4>
            
            <div className="flex flex-col gap-2 mt-2">
              {/* 12-Column Layout Grid */}
              <button
                onClick={() => setIs12ColumnGrid(g => !g)}
                className={`w-full p-2.5 text-xs text-left font-semibold rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                  is12ColumnGrid 
                    ? 'bg-indigo-600/10 border-indigo-500/50 text-indigo-300' 
                    : 'bg-brand-input border-brand-border text-zinc-300 hover:bg-brand-border'
                }`}
              >
                <span>12-Column Grid Layout</span>
                <span className={`w-2 h-2 rounded-full ${is12ColumnGrid ? 'bg-indigo-400 shadow-xs' : 'bg-zinc-600'}`} />
              </button>

              {/* Element Inspection Tool hover */}
              <button
                onClick={() => setIsInspectorActive(ins => !ins)}
                className={`w-full p-2.5 text-xs text-left font-semibold rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                  isInspectorActive 
                    ? 'bg-rose-600/10 border-rose-500/50 text-rose-300' 
                    : 'bg-brand-input border-brand-border text-zinc-300 hover:bg-brand-border'
                }`}
              >
                <span>Inspect Elements on Hover</span>
                <span className={`w-2 h-2 rounded-full ${isInspectorActive ? 'bg-rose-400 shadow-xs animate-ping' : 'bg-zinc-600'}`} />
              </button>

              {/* Live HTML/CSS Custom Editor Page */}
              <button
                onClick={handleCustomEditorOpen}
                className={`w-full p-2.5 text-xs text-left font-semibold rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                  currentTemplate === 'custom' 
                    ? 'bg-zinc-800 border-indigo-500 text-white' 
                    : 'bg-brand-input border-brand-border text-zinc-300 hover:bg-brand-border'
                }`}
              >
                <span>Live HTML / CSS Editor</span>
                <Code className="w-4 h-4 text-zinc-500" />
              </button>
            </div>
          </div>

          {/* TEMPLATE DEMOS LIST */}
          <div className="flex flex-col gap-2">
            <h4 className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">
              📁 DEMO TEMPLATES
            </h4>
            
            <div className="flex flex-col gap-1.5 mt-2">
              <button 
                onClick={() => handleTemplateSelect('saas')}
                className={`w-full px-3.5 py-2 rounded-xl text-left text-xs font-semibold cursor-pointer transition-all flex items-center gap-2 ${
                  currentTemplate === 'saas' 
                    ? 'bg-indigo-600/10 text-indigo-300 border border-indigo-500/30' 
                    : 'text-zinc-455 hover:text-zinc-100 hover:bg-brand-input border border-transparent'
                }`}
              >
                <span className="text-sm shrink-0">📊</span>
                <span className="flex-1 truncate">SaaS Analytics Landing</span>
                <ChevronRight className="w-3.5 h-3.5 opacity-50 text-zinc-500" />
              </button>

              <button 
                onClick={() => handleTemplateSelect('portfolio')}
                className={`w-full px-3.5 py-2 rounded-xl text-left text-xs font-semibold cursor-pointer transition-all flex items-center gap-2 ${
                  currentTemplate === 'portfolio' 
                    ? 'bg-indigo-600/10 text-indigo-300 border border-indigo-500/30' 
                    : 'text-zinc-455 hover:text-zinc-100 hover:bg-brand-input border border-transparent'
                }`}
              >
                <span className="text-sm shrink-0">🎨</span>
                <span className="flex-1 truncate">Creative Design Agency</span>
                <ChevronRight className="w-3.5 h-3.5 opacity-50 text-zinc-500" />
              </button>

              <button 
                onClick={() => handleTemplateSelect('shop')}
                className={`w-full px-3.5 py-2 rounded-xl text-left text-xs font-semibold cursor-pointer transition-all flex items-center gap-2 ${
                  currentTemplate === 'shop' 
                    ? 'bg-indigo-600/10 text-indigo-300 border border-indigo-500/30' 
                    : 'text-zinc-455 hover:text-zinc-100 hover:bg-brand-input border border-transparent'
                }`}
              >
                <span className="text-sm shrink-0">🛍️</span>
                <span className="flex-1 truncate">Minimal Design Shop</span>
                <ChevronRight className="w-3.5 h-3.5 opacity-50 text-zinc-500" />
              </button>
            </div>
          </div>

          {/* EXPLANATION TIP BOX */}
          <div className="mt-auto p-4 bg-zinc-950/40 rounded-xl border border-brand-border text-[11px] text-zinc-500 leading-relaxed">
            <div className="flex items-center gap-1.5 text-zinc-400 font-bold mb-1.5 uppercase tracking-wide text-[10px]">
              <Info className="w-3.5 h-3.5 text-indigo-400" />
              Workflow Design Tip
            </div>
            Active device states update viewport measurements locally to match desktop, tablet, or mobile frames instantly. Adjust and test on-the-fly!
          </div>

        </aside>

        {/* VIEWPORT GRAPHIC CANVAS BLOCK */}
        <main className="flex-1 bg-brand-bg bg-dotted-grid p-4 flex items-center justify-center relative overflow-hidden">
          
          {/* SANDBOX DEVICE CONTAINER FRAME */}
          <div 
            id="device-wrapper"
            style={{
              width: viewportSize === 'desktop' ? '100%' : viewportSize === 'tablet' ? '768px' : '375px',
              maxWidth: '100%',
              height: 'calc(100vh - 120px)',
              transition: 'width 0.38s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
            className="bg-white text-zinc-900 rounded-2xl shadow-2xl flex flex-col relative overflow-hidden border border-zinc-200"
          >
            {/* Top Chrome device header */}
            <div className="h-8 bg-zinc-50 border-b border-zinc-100 flex items-center px-4 justify-between select-none">
              <div className="flex gap-1">
                <span className="w-2 h-2 rounded-full bg-zinc-300 block" />
                <span className="w-2 h-2 rounded-full bg-zinc-300 block" />
                <span className="w-2 h-2 rounded-full bg-zinc-300 block" />
              </div>
              <span className="text-[10px] text-zinc-400 font-bold tracking-widest uppercase">
                {viewportSize === 'desktop' ? '1920 × 1080 Viewport' : viewportSize === 'tablet' ? '768px Tablet Frame' : '375px Mobile Frame'}
              </span>
              <div className="w-6" />
            </div>

            {/* Core simulation stage */}
            <div 
              ref={simulatedViewportRef}
              id="simulated-viewport"
              onMouseOver={handleInspectHover}
              onMouseMove={handleInspectMove}
              onMouseLeave={handleInspectLeave}
              className={`flex-1 overflow-y-auto relative p-6 sm:p-8 ${isComicSans ? 'comic-sans-mode' : ''} ${isMakeItPop ? 'pop-mode' : 'bg-[#fafafc]'} ${isInspectorActive ? 'inspecting-active' : ''}`}
            >
              {/* 12-COLUMN STRUCTURAL GRID OVERLAY */}
              {is12ColumnGrid && (
                <div className="grid-overlay pointer-events-none absolute inset-0 grid grid-cols-12 gap-4 px-6 sm:px-8 z-[999] opacity-100">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div 
                      key={i} 
                      className="bg-rose-500/5 border-x border-dashed border-rose-550/15 h-full" 
                    />
                  ))}
                </div>
              )}

              {/* RENDER ACTIVE PAGE CONTENT */}
              {currentTemplate === 'saas' && <SaasLandingPage />}
              {currentTemplate === 'portfolio' && <PortfolioAgencyPage />}
              {currentTemplate === 'shop' && <MinimalShopPage />}

              {/* LIVE CUSTOM EDITOR */}
              {currentTemplate === 'custom' && (
                <div className="flex flex-col gap-4 h-full relative" id="editor-view">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-zinc-950 uppercase tracking-wide flex items-center gap-1.5">
                        <Code className="w-4 h-4 text-indigo-600" />
                        HTML / CSS Live Workspace sandbox
                      </h3>
                      <p className="text-xs text-zinc-500 mt-0.5">Customize real elements using utility Tailwind CSS classes.</p>
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col gap-3 min-h-[250px]">
                    <textarea 
                      id="code-text-area"
                      value={customHtml}
                      onChange={(e) => setCustomHtml(e.target.value)}
                      className="flex-1 w-full bg-zinc-900 text-indigo-300 font-mono text-xs p-4 rounded-xl border border-zinc-250/30 outline-hidden resize-none leading-relaxed shadow-inner"
                      placeholder="Enter raw HTML container with styles here..."
                    />
                  </div>

                  {/* Render Area Frame Preview directly below when in Custom editor */}
                  <div className="mt-4 p-5 bg-white border border-zinc-150 rounded-xl max-h-[350px] overflow-y-auto">
                    <span className="text-[9px] uppercase tracking-wider text-zinc-400 font-extrabold block mb-2">Live Rendering Section Preview</span>
                    <div 
                      dangerouslySetInnerHTML={{ __html: customHtml }} 
                      className="prose prose-zinc max-w-none text-zinc-800"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* INSPECTOR TOOL COORDINATE TOOLTIP */}
          {isInspectorActive && inspectData && (
            <div 
              id="inspect-tooltip"
              style={{
                top: `${mouseCoords.y + 16}px`,
                left: `${mouseCoords.x + 16}px`,
                position: 'fixed'
              }}
              className="bg-zinc-950/95 border border-zinc-800/80 rounded-xl p-3 shadow-2xl z-[9999999] pointer-events-none text-[11px] leading-relaxed max-w-[220px]"
            >
              <strong className="text-rose-400 uppercase font-black text-[12px] block mb-1">
                &lt;{inspectData.tagName}&gt;
              </strong>
              <div className="space-y-0.5 text-zinc-300 font-mono text-[10px]">
                <div><span className="text-zinc-505">W × H:</span> {inspectData.width}px × {inspectData.height}px</div>
                <div className="truncate"><span className="text-zinc-505">Color:</span> {inspectData.color}</div>
                <div className="truncate"><span className="text-zinc-505">Family:</span> {inspectData.fontFamily}</div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* COMPACT FLOATING TOAST SIMULATION */}
      <ClientFeedbackToast 
        toast={activeToast} 
        onClose={closeToast}
        onArgument={() => setShowExcusesModal(true)}
      />

      {/* SCALE LIMIT EXCESS WARNING MODAL */}
      <LogoWarningModal 
        isOpen={showLogoModal} 
        onClose={() => setShowLogoModal(false)} 
      />

      {/* EXCUSES RETORT PACKAGE MODAL */}
      <ExcusesModal 
        isOpen={showExcusesModal} 
        onClose={() => setShowExcusesModal(false)}
        clientQuoteText={activeToast?.text || "Can you make it pop?"}
      />
    </div>
  );
}
