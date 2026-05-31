import React, { useState } from 'react';

// Live interactive components for the templates to make them feel highly reactive and organic!

export function SaasLandingPage() {
  const [metricType, setMetricType] = useState<'conversion' | 'bounce' | 'retention'>('conversion');
  const [trialCount, setTrialCount] = useState(1337);

  const getMetricValue = () => {
    switch (metricType) {
      case 'conversion': return { val: '24.8%', label: 'Avg. Conversion Rate', tint: 'text-indigo-600' };
      case 'bounce': return { val: '31.2%', label: 'Bounce Rate (Lower is Better)', tint: 'text-rose-600' };
      case 'retention': return { val: '78.5%', label: 'Day 30 User Retention', tint: 'text-emerald-600' };
    }
  };

  const metric = getMetricValue();

  return (
    <div className="py-6 px-1 text-slate-800 selection:bg-indigo-100">
      {/* Badge */}
      <div className="flex justify-center mb-6">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100/80">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" />
          Next-Gen AI Core Analytics
        </span>
      </div>

      {/* Hero Header */}
      <div className="text-center max-w-xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
          Smart Space &amp; Layout <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600">
            For Aesthetic Design
          </span>
        </h1>
        <p className="mt-4 text-xs sm:text-sm text-slate-500 leading-relaxed max-w-md mx-auto">
          Analyze website structure directly in our sandboxed browser. Run real-time performance models that sync perfectly with modern layout standards.
        </p>
      </div>

      {/* Interactive Visual Tool block */}
      <div className="mt-8 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 mb-4">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Live Dashboard Simulator</h3>
            <p className="text-xs text-slate-500">Tap parameters to recalculate grid density metric</p>
          </div>
          <div className="flex gap-1.5 bg-slate-50 p-1 rounded-lg border border-slate-100">
            {(['conversion', 'bounce', 'retention'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setMetricType(type)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md capitalize transition-all ${
                  metricType === type ? 'bg-white text-indigo-600 shadow-xs border border-indigo-100' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-2">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100/80">
            <span className="text-xs text-slate-400 block mb-1">{metric.label}</span>
            <span className={`text-2xl font-black ${metric.tint} tracking-tight`}>{metric.val}</span>
            <span className="text-[10px] text-slate-400 block mt-1">+4.2% since yesterday</span>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100/80">
            <span className="text-xs text-slate-400 block mb-1">Interactive Sandbox Status</span>
            <span className="text-2xl font-black text-slate-900 tracking-tight">Active</span>
            <span className="text-[10px] text-emerald-500 font-semibold block mt-1">● Latency: 4ms</span>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100/80">
            <span className="text-xs text-slate-400 block mb-1">Grid Density index</span>
            <span className="text-2xl font-black text-slate-900 tracking-tight">0.89</span>
            <span className="text-[10px] text-indigo-600 font-semibold block mt-1">Optimized for Ultra-Wide</span>
          </div>
        </div>
      </div>

      {/* Button & CTA Actions */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
        <button 
          onClick={() => setTrialCount(prev => prev + 1)}
          className="w-full sm:w-auto px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-md active:scale-95 transition-all text-center cursor-pointer"
        >
          Activate Smart Analytics (Used by {trialCount} teams)
        </button>
        <button className="w-full sm:w-auto px-5 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl text-xs font-semibold transition-all text-center cursor-pointer">
          Book Custom Demo Tour
        </button>
      </div>

      {/* Features bento style list */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl border border-slate-150 bg-white hover:border-indigo-200 transition-all">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 text-sm font-bold mb-3">⚡</div>
          <h4 className="text-xs font-bold text-slate-900">Immediate Speed Boost</h4>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">Our content delivery pipeline compiles templates globally in under 20 milliseconds.</p>
        </div>
        <div className="p-4 rounded-xl border border-slate-150 bg-white hover:border-indigo-200 transition-all">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 text-sm font-bold mb-3">🎨</div>
          <h4 className="text-xs font-bold text-slate-900">Theme Agnostic Styles</h4>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">No matter if you make it pop or apply Comic sans, layouts keep dynamic structural bounds.</p>
        </div>
      </div>
    </div>
  );
}

export function PortfolioAgencyPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Atmosphere' | 'Design' | 'Space'>('All');
  const [likes, setLikes] = useState<Record<string, number>>({ 'p1': 42, 'p2': 18, 'p3': 95 });

  const projects = [
    { id: 'p1', title: 'Spatial Light Study', category: 'Atmosphere', color: 'bg-zinc-100', emoji: '🎐' },
    { id: 'p2', title: 'Monolith Core Structure', category: 'Space', color: 'bg-stone-100', emoji: '⛰️' },
    { id: 'p3', title: 'Tactile Interface Design', category: 'Design', color: 'bg-slate-100', emoji: '🎨' },
  ];

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === selectedCategory);

  const incrementLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikes(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  return (
    <div className="py-6 px-1 text-stone-900 selection:bg-stone-200">
      {/* Intro section */}
      <div className="border-b border-stone-200 pb-8 mb-8">
        <p className="text-[10px] uppercase tracking-[0.3em] text-stone-400 font-semibold mb-2">Based in Berlin &amp; Creative Web Design Environment</p>
        <h1 className="text-4xl font-extrabold text-stone-950 font-serif leading-tight tracking-tight mt-1 max-w-xl">
          We construct spatial digital atmospheres.
        </h1>
        <p className="text-xs text-stone-500 mt-4 leading-relaxed max-w-sm">
          A design collective operating at the intersections of human ergonomics, typography curation, and aesthetic layout patterns.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {(['All', 'Atmosphere', 'Design', 'Space'] as const).map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              selectedCategory === cat 
                ? 'bg-stone-900 text-stone-50' 
                : 'text-stone-500 hover:bg-stone-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {filteredProjects.map(proj => (
          <div key={proj.id} className="group cursor-pointer">
            <div className={`aspect-square ${proj.color} rounded-xl p-6 flex flex-col justify-between border border-stone-200/50 hover:border-stone-400 transition-all`}>
              <div className="text-3xl">{proj.emoji}</div>
              <div className="flex items-center justify-between mt-8">
                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">{proj.category}</span>
                <button 
                  onClick={(e) => incrementLike(proj.id, e)}
                  className="px-2 py-1 bg-white hover:bg-stone-50 text-stone-800 text-[10px] rounded-lg border border-stone-200 transition-all flex items-center gap-1 cursor-pointer"
                >
                  ❤️ {likes[proj.id]}
                </button>
              </div>
            </div>
            <h3 className="text-xs font-bold text-stone-900 mt-2.5 transition-all group-hover:text-amber-700">{proj.title}</h3>
            <p className="text-[11px] text-stone-400">View Installation Case Study &rarr;</p>
          </div>
        ))}
      </div>

      {/* Philosophy Callout Card */}
      <div className="mt-10 p-5 bg-stone-50 rounded-2xl border border-stone-200/50 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div>
          <h4 className="text-xs font-bold text-stone-950 font-serif">Want a bespoke spatial agency design?</h4>
          <p className="text-xs text-stone-500 mt-0.5">Let us collaborate to deliver modern web products that stand out absolute.</p>
        </div>
        <button className="px-4 py-2 bg-stone-950 hover:bg-stone-800 text-white rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer">
          Inquire Workspace Project
        </button>
      </div>
    </div>
  );
}

export function MinimalShopPage() {
  const [cart, setCart] = useState<{ id: string; name: string; price: number; qty: number }[]>([]);
  const [filterType, setFilterType] = useState<'all' | 'lighting' | 'desk'>('all');

  const products = [
    { id: 'item-1', name: 'Ceramic Sconce Bulb', category: 'lighting', price: 180, emoji: '💡', description: 'Hand-thrown high density ceramic lighting.' },
    { id: 'item-2', name: 'Oak Desk Organiser', category: 'desk', price: 95, emoji: '🪵', description: 'Minimalist solid oiled wood storage.' },
    { id: 'item-3', name: 'Brass Balancing Pendulum', category: 'desk', price: 140, emoji: '⏳', description: 'Calming layout accent with kinetic movement.' },
  ];

  const filteredProducts = filterType === 'all' 
    ? products 
    : products.filter(p => p.category === filterType);

  const addToCart = (product: typeof products[0]) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, qty: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartTotal = cart.reduce((acc, curr) => acc + (curr.price * curr.qty), 0);
  const cartItemCount = cart.reduce((acc, curr) => acc + curr.qty, 0);

  return (
    <div className="py-5 px-1 text-slate-800 selection:bg-rose-100">
      {/* Shop Header */}
      <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-6">
        <div>
          <h2 className="text-lg font-extrabold tracking-tight text-slate-900">Minimalist Studio Objects</h2>
          <p className="text-xs text-slate-400">Timeless accents for the sophisticated designer.</p>
        </div>
        <div className="flex items-center gap-1 bg-rose-50 text-rose-700 px-3 py-1 rounded-full text-xs font-bold border border-rose-100">
          🛒 Cart ({cartItemCount})
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left / Middle: Catalog */}
        <div className="md:col-span-2">
          {/* Subfilters */}
          <div className="flex gap-1.5 mb-5">
            {(['all', 'lighting', 'desk'] as const).map(type => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize transition-all cursor-pointer ${
                  filterType === type 
                    ? 'bg-slate-900 text-white' 
                    : 'bg-slate-50 text-slate-500 hover:text-slate-800 border border-slate-100'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredProducts.map(prod => (
              <div key={prod.id} className="p-4 bg-white rounded-xl border border-slate-100/90 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between">
                <div>
                  <div className="aspect-video w-full bg-slate-50 rounded-lg flex items-center justify-center text-3xl mb-3 border border-slate-100">
                    {prod.emoji}
                  </div>
                  <h3 className="text-xs font-bold text-slate-900">{prod.name}</h3>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">{prod.description}</p>
                </div>
                <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-50">
                  <span className="text-xs font-extrabold text-slate-800">${prod.price}</span>
                  <button 
                    onClick={() => addToCart(prod)}
                    className="px-2.5 py-1 bg-slate-950 hover:bg-slate-850 text-white text-[10px] rounded-md font-bold transition-all cursor-pointer"
                  >
                    + Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Pane: Cart Sidebar Drawer/Section */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-150 h-fit">
          <h3 className="text-xs font-bold text-slate-950 uppercase tracking-wide border-b border-slate-200 pb-2 mb-3">Your Checkout</h3>
          {cart.length === 0 ? (
            <p className="text-[11px] text-slate-400 py-4 text-center">Cart is currently empty. Tap a product to explore.</p>
          ) : (
            <div className="space-y-3">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-slate-900">{item.name}</span>
                    <span className="text-slate-400 block text-[10px]">Qty: {item.qty} × ${item.price}</span>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-rose-500 hover:text-rose-700 font-bold text-[10px] px-1 cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <div className="border-t border-slate-200 pt-3 mt-3 flex justify-between items-center font-bold text-xs">
                <span>Total Balance:</span>
                <span className="text-indigo-600">${cartTotal}</span>
              </div>
              <button 
                onClick={() => {
                  alert("🎉 Order Simulator: Custom Exposure received! Client promised the payment will process after visual inspection.");
                  setCart([]);
                }}
                className="w-full mt-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg text-center cursor-pointer shadow-xs"
              >
                Proceed with Exposure Payment
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
