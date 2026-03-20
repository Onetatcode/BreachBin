import React, { useState, Fragment } from 'react';
import { Link } from 'react-router-dom';

function Home() {

  // --- CLIPBOARD LOGIC ---
  const [copyFeedback, setCopyFeedback] = useState(false);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopyFeedback(true);
    setTimeout(() => setCopyFeedback(false), 2000);
  };

  const quickLinks = [
    { title: 'Payload Arsenal', desc: '800+ payloads', icon: '⚔️', color: 'bg-purple-500', path: '/arsenal' },
    { title: 'CTF Center', desc: 'Tools & cheatsheets', icon: '🚩', color: 'bg-pink-400', path: '/arsenal' },
    { title: 'Chain Builder', desc: 'Build exploit chains', icon: '🧩', color: 'bg-yellow-400', path: '/arsenal' },
    { title: 'Metadata Analyzer', desc: 'Analyze files', icon: '📄', color: 'bg-green-400', path: '/arsenal' },
    { title: 'Encoder/Decoder', desc: 'Encode & decode', icon: '↔️', color: 'bg-purple-500', path: '/arsenal' },
    { title: 'Methodology', desc: 'Step-by-step guide', icon: '🎯', color: 'bg-pink-400', path: '/arsenal' },
    { title: 'OWASP Top 10', desc: 'Vulnerability reference', icon: '🛡️', color: 'bg-yellow-400', path: '/arsenal' },
    { title: 'Toolkit', desc: '150+ tools', icon: '🔧', color: 'bg-green-400', path: '/arsenal' },
    { title: 'Free Labs', desc: '50+ practice labs', icon: '🧪', color: 'bg-purple-500', path: '/arsenal' },
    { title: 'Learning', desc: 'Courses & guides', icon: '📖', color: 'bg-pink-400', path: '/arsenal' },
    { title: 'Pro Tips', desc: 'Hunter strategies', icon: '🧠', color: 'bg-yellow-400', path: '/arsenal' },
    { title: 'Wordlists', desc: 'Fuzzing & brute force', icon: '📝', color: 'bg-green-400', path: '/arsenal' },
  ];

  // Features Data (Why Hunters Love It)
  const features = [
    { icon: '⌨️', title: '800+ Payloads', desc: 'Curated attack vectors for XSS, SQLi, SSRF, SSTI, RCE and more', color: 'bg-purple-500', shadow: 'shadow-[6px_6px_0px_0px_#a855f7]' },
    { icon: '🚩', title: 'CTF Command Center', desc: '60+ tools, cheatsheets, practice platforms & reverse shells', color: 'bg-pink-400', shadow: 'shadow-[6px_6px_0px_0px_#f472b6]' },
    { icon: '🧩', title: 'Chain Builder', desc: 'Combine vulnerabilities into multi-step exploit chains', color: 'bg-yellow-400', shadow: 'shadow-[6px_6px_0px_0px_#facc15]' },
    { icon: '📄', title: 'Metadata Analyzer', desc: 'Extract EXIF, GPS, hidden data from images & documents', color: 'bg-green-400', shadow: 'shadow-[6px_6px_0px_0px_#4ade80]' },
    { icon: '🛡️', title: 'OWASP Top 10', desc: 'Complete reference with examples, impact & remediation', color: 'bg-purple-500', shadow: 'shadow-[6px_6px_0px_0px_#a855f7]' },
    { icon: '↔️', title: 'Encoder/Decoder', desc: 'Base64, URL, HTML, Hex, JWT decode & Unicode encoding', color: 'bg-pink-400', shadow: 'shadow-[6px_6px_0px_0px_#f472b6]' },
    { icon: '🔍', title: 'Smart Search', desc: 'Instant fuzzy search across all payloads & tools', color: 'bg-yellow-400', shadow: 'shadow-[6px_6px_0px_0px_#facc15]' },
    { icon: '🔧', title: '150+ Tools', desc: 'Recon, scanning, exploitation & post-exploitation toolkit', color: 'bg-green-400', shadow: 'shadow-[6px_6px_0px_0px_#4ade80]' },
    { icon: '🌐', title: 'Browser Extensions', desc: 'Curated security extensions for Chrome & Firefox', color: 'bg-purple-500', shadow: 'shadow-[6px_6px_0px_0px_#a855f7]' },
  ];

  // Popular Payloads Data
  const popularPayloads = [
    { 
      type: 'XSS', typeColor: 'bg-purple-500 text-white', 
      severity: 'High', sevColor: 'bg-orange-500 text-white', 
      code: '<script>alert(document.domain)</script>', 
      shadow: 'shadow-[8px_8px_0px_0px_#f472b6]' // Pink shadow
    },
    { 
      type: 'SQLi', typeColor: 'bg-pink-400 text-white', 
      severity: 'Critical', sevColor: 'bg-red-500 text-white', 
      code: "' OR 1=1-- -", 
      shadow: 'shadow-[8px_8px_0px_0px_#a855f7]' // Purple shadow
    },
    { 
      type: 'SSTI', typeColor: 'bg-yellow-400 text-black', 
      severity: 'High', sevColor: 'bg-orange-500 text-white', 
      code: '{{7*7}}', 
      shadow: 'shadow-[8px_8px_0px_0px_#f472b6]' // Pink shadow
    },
    { 
      type: 'SSRF', typeColor: 'bg-green-400 text-black', 
      severity: 'Critical', sevColor: 'bg-red-500 text-white', 
      code: 'http://169.254.169.254/latest/meta-data/', 
      shadow: 'shadow-[8px_8px_0px_0px_#a855f7]' // Purple shadow
    },
  ];

  const resourceLinks = [
    { title: 'Security-Books', desc: 'Must-read collection of free cybersecurity & ethical hacking books — from beginner to elite.', icon: '📖', color: 'bg-purple-500', shadow: 'shadow-[#a855f7]', border: 'border-[#a855f7]' },
    { title: 'Ultimate Cybersecurity Resources Hub', desc: 'The ultimate hub — tools, guides, courses, labs, and references all in one place.', icon: '🗄️', color: 'bg-pink-400', shadow: 'shadow-[#f472b6]', border: 'border-[#f472b6]' },
    { title: 'Web-Pentesting-Guide', desc: 'Comprehensive web app pentesting guide with methodologies, checklists, and real-world techniques.', icon: '📜', color: 'bg-yellow-400', shadow: 'shadow-[#facc15]', border: 'border-[#facc15]' },
    { title: 'PenTrix-VulnLab', desc: 'ThePenTrix flagship — vulnerable web app & Linux machine with pre-configured exploits and CVE analysis.', icon: '🧪', color: 'bg-green-400', shadow: 'shadow-[#4ade80]', border: 'border-[#4ade80]' },
  ];

  const steps = [
    {
      number: '1',
      title: 'Pick a Module',
      desc: 'Browse payloads, CTF tools, chain builder, or any of 12+ modules',
      icon: '🎯',
      color: 'bg-purple-500'
    },
    {
      number: '2',
      title: 'Copy & Customize',
      desc: 'One-click copy with syntax highlighting. Build exploit chains visually',
      icon: '<>',
      color: 'bg-pink-400'
    },
    {
      number: '3',
      title: 'Hunt Bugs',
      desc: 'Deploy in your pentest workflow, crush CTFs, and earn bounties',
      icon: '💀',
      color: 'bg-green-400'
    }
  ];

  return (
    
    <main className="max-w-5xl mx-auto mt-24 px-6 text-center flex flex-col items-center relative pb-24">
      {/* Background Shapes */}
      <div className="absolute -top-20 -left-20 w-[300px] h-[300px] rounded-full bg-green-300/60 border-2 border-black -z-10 animate-shape-rotate hidden md:block"></div>
      
      {/* Hero */}
      <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-4">
        Breach<span className="inline-block relative">Bin
            <svg className="absolute w-full h-4 -bottom-2 left-0 text-pink-400" viewBox="0 0 100 20" preserveAspectRatio="none">
              <path d="M0,10 Q25,20 50,10 T100,10" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
            </svg>
        </span>
      </h1>
      <h2 className="text-2xl md:text-3xl font-bold mb-6">
        Your <span className="text-purple-600">complete</span> security & developer toolkit — in one place.
      </h2>
      <p className="text-gray-500 font-medium mb-10 max-w-3xl leading-relaxed">
        800+ payloads · 60+ tools · 150+ resources · Chain Builder · 
        Metadata Analyzer · Encoder/Decoder · OWASP Top 10 · Free Labs · Wordlists
        <br/>— all open-source, all free.
      </p>

      {/* Marquee */}
      <div className="w-full overflow-hidden flex mb-12 py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
          {[1, 2].map((set) => (
            <React.Fragment key={set}>
              <span className="px-4 py-1.5 bg-pink-400 border-2 border-black rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-black font-bold text-sm">XSS</span>
              <span className="px-4 py-1.5 bg-yellow-400 border-2 border-black rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-black font-bold text-sm">SQLi</span>
              <span className="px-4 py-1.5 bg-green-400 border-2 border-black rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-white font-bold text-sm">SSRF</span>
              <span className="px-4 py-1.5 bg-purple-500 border-2 border-black rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-white font-bold text-sm">SSTI</span>
              <span className="px-4 py-1.5 bg-blue-400 border-2 border-black rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-black font-bold text-sm">RCE</span>
              <span className="px-4 py-1.5 bg-red-400 border-2 border-black rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-white font-bold text-sm">JWT</span>
              <span className="px-4 py-1.5 bg-orange-400 border-2 border-black rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-black font-bold text-sm">IDOR</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 mb-16">
        <Link to="/arsenal" className="flex items-center justify-center gap-2 px-8 py-4 bg-purple-500 text-white font-bold text-lg border-2 border-black rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform">
          ⚡ Enter BreachBin
        </Link>
        <Link to="/arsenal" className="flex items-center justify-center gap-2 px-8 py-4 bg-white text-black font-bold text-lg border-2 border-black rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform">
          🏴 CTF Center
        </Link>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 w-full max-w-4xl mb-32">
        <div className="flex flex-col items-center justify-center py-6 bg-white border-2 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform"><span className="text-4xl font-black text-purple-500 mb-1">800+</span><span className="text-xs font-bold text-gray-400 tracking-widest">PAYLOADS</span></div>
        <div className="flex flex-col items-center justify-center py-6 bg-white border-2 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform"><span className="text-4xl font-black text-pink-400 mb-1">21+</span><span className="text-xs font-bold text-gray-400 tracking-widest">CATEGORIES</span></div>
        <div className="flex flex-col items-center justify-center py-6 bg-white border-2 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform"><span className="text-4xl font-black text-yellow-500 mb-1">60+</span><span className="text-xs font-bold text-gray-400 tracking-widest">CTF TOOLS</span></div>
        <div className="flex flex-col items-center justify-center py-6 bg-white border-2 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform"><span className="text-4xl font-black text-green-400 mb-1">100%</span><span className="text-xs font-bold text-gray-400 tracking-widest">FREE</span></div>
      </div>

      {/* Quick Access Grid */}
      <div className="w-full">
        <h2 className="text-4xl md:text-5xl font-black mb-12 flex items-center justify-center gap-3">
          <span className="text-purple-500">⊕</span> Quick Access
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 w-full">
          {quickLinks.map((link, index) => (
            <Link to={link.path} key={index} className="flex flex-col items-center justify-center p-6 bg-white border-2 border-black rounded-2xl cursor-pointer hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-all">
              <div className={`w-12 h-12 flex items-center justify-center rounded-full border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-white text-xl mb-4 ${link.color}`}>
                {link.icon}
              </div>
              <h3 className="font-bold text-lg mb-1">{link.title}</h3>
              <p className="text-sm text-gray-500 font-medium">{link.desc}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* --- THE PROBLEM I SOLVED SECTION --- */}
      <div className="mt-32 w-full max-w-4xl flex flex-col items-center relative mb-32">
        
        {/* Decorative Background Elements */}
        <div className="absolute -top-10 left-0 w-16 h-16 bg-pink-200 rounded-full border-2 border-black -z-10 hidden md:block"></div>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-black mb-12 flex items-center justify-center gap-3">
          <span className="text-pink-400">♡</span> The Problem I <span className="relative inline-block">Solved
            <svg className="absolute w-full h-3 -bottom-1 left-0 text-pink-400" viewBox="0 0 100 20" preserveAspectRatio="none">
              <path d="M0,10 Q25,20 50,10 T100,10" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
            </svg>
          </span>
        </h2>

        {/* Main Card */}
        {/* Notice the massive pink shadow here: shadow-[16px_16px_0px_0px_#f472b6] */}
        <div className="w-full bg-white border-2 border-black rounded-[2rem] p-8 md:p-12 text-left relative shadow-[16px_16px_0px_0px_#f472b6]">
          
          {/* Decorative overlapping circle */}
          <div className="absolute -top-6 -right-6 w-12 h-12 bg-yellow-200 rounded-full border-2 border-black z-10 hidden sm:block"></div>

          <h3 className="text-2xl md:text-3xl font-bold text-purple-600 mb-6">
            Security researchers lose hours to fragmented tooling.
          </h3>

          <p className="text-gray-600 mb-8 leading-relaxed">
            I'm <strong>Ali Khan</strong> — developer and open-source builder. After spending countless hours in the field, I identified a recurring productivity bottleneck that affects every professional:
          </p>

          {/* 2x2 Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="p-5 border-2 border-black rounded-2xl bg-[#fdfdfc]">
              <h4 className="font-bold flex items-center gap-2 mb-2"><span>🔍</span> Redundant research</h4>
              <p className="text-sm text-gray-500">Re-discovering the same payloads and techniques across engagements</p>
            </div>
            <div className="p-5 border-2 border-black rounded-2xl bg-[#fdfdfc]">
              <h4 className="font-bold flex items-center gap-2 mb-2"><span>🧰</span> Tool sprawl</h4>
              <p className="text-sm text-gray-500">Critical knowledge scattered across 20+ bookmarks, notes, and repos</p>
            </div>
            <div className="p-5 border-2 border-black rounded-2xl bg-[#fdfdfc]">
              <h4 className="font-bold flex items-center gap-2 mb-2"><span>⏰</span> Setup overhead</h4>
              <p className="text-sm text-gray-500">Hours spent configuring environments instead of finding vulnerabilities</p>
            </div>
            <div className="p-5 border-2 border-black rounded-2xl bg-[#fdfdfc]">
              <h4 className="font-bold flex items-center gap-2 mb-2"><span>📊</span> No unified workflow</h4>
              <p className="text-sm text-gray-500">No single platform bridging recon, testing, and reporting</p>
            </div>
          </div>

          <p className="text-gray-600 mb-6 leading-relaxed">
            <strong>BreachBin</strong> is my answer — a unified, open-source toolkit consolidating <strong>800+ payloads</strong>, a CTF command center, visual exploit chain builder, metadata analyzer, methodology frameworks, and specialized modules into a single browser-based platform. Zero installation. Zero cost. Zero sign-ups.
          </p>

          <p className="text-gray-600 mb-10 leading-relaxed italic">
            Built to eliminate the friction between knowing what to test and having the tools to test it.
          </p>

          {/* Author Footer */}
          <div className="border-t-2 border-black pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-purple-500 border-2 border-black rounded-full flex items-center justify-center text-white font-black text-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                AK
              </div>
              <div>
                <h4 className="font-black text-lg">Ali Khan</h4>
                <p className="text-sm text-gray-500 font-medium">Developer · Open Source Builder</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <a href="https://github.com/Onetatcode" target="_blank" rel="noopener noreferrer" className="px-5 py-2 bg-white border-2 border-black rounded-full text-sm font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-transform">
                GitHub
              </a>
              <button className="px-5 py-2 bg-white border-2 border-black rounded-full text-sm font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-transform">
                LinkedIn
              </button>
            </div>
          </div>
          
        </div>
      </div>

      {/* --- WHY HUNTERS LOVE IT SECTION --- */}
      <div className="mt-16 w-full max-w-6xl flex flex-col items-center relative mb-32">
        
        {/* Decorative Circle */}
        <div className="absolute -top-8 right-10 md:right-32 w-24 h-24 bg-yellow-200 rounded-full border-2 border-black -z-10 hidden sm:block"></div>

        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 flex items-center justify-center gap-3">
            Why Hunters <span className="relative inline-block">Love It
              {/* Wavy Underline */}
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-pink-400" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M0,10 Q25,20 50,10 T100,10" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
              </svg>
            </span>
          </h2>
          <p className="text-gray-500 font-medium">
            Everything you need for bug bounties, pentesting, and CTF challenges
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full px-4">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`flex flex-col p-6 bg-white border-2 border-black rounded-xl text-left transition-transform hover:-translate-y-1 ${feature.shadow}`}
            >
              {/* Icon Box */}
              <div className={`w-12 h-12 flex items-center justify-center rounded-xl border-2 border-black text-white text-xl mb-6 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${feature.color}`}>
                {feature.icon}
              </div>
              
              {/* Content */}
              <h3 className="font-black text-xl mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-500 font-medium leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* --- POPULAR PAYLOADS SECTION --- */}
      <div className="mt-16 w-full max-w-5xl flex flex-col items-center relative mb-32">
        
        {/* Decorative Floating Triangle */}
        <div className="absolute -bottom-10 -left-10 w-0 h-0 border-l-[30px] border-l-transparent border-r-[30px] border-r-transparent border-b-[50px] border-b-pink-200 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)] rotate-[-15deg] hidden md:block"></div>

        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black mb-4 flex items-center justify-center gap-3">
            <span className="text-pink-400">🔥</span> Popular <span className="relative inline-block">Payloads
              {/* Wavy Underline */}
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-pink-400" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M0,10 Q25,20 50,10 T100,10" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
              </svg>
            </span>
          </h2>
          <p className="text-gray-500 font-medium">
            A taste of what's inside — 800+ more waiting for you
          </p>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10 w-full px-4">
          {popularPayloads.map((payload, index) => (
            <div 
              key={index} 
              className={`flex flex-col p-5 bg-white border-2 border-black rounded-xl transition-transform hover:-translate-y-1 ${payload.shadow}`}
            >
              {/* Top Row: Pills */}
              <div className="flex justify-between items-center mb-4">
                <span className={`px-4 py-1 text-xs font-black border-2 border-black rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${payload.typeColor}`}>
                  {payload.type}
                </span>
                <span className={`px-4 py-1 text-xs font-black border-2 border-black rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${payload.sevColor}`}>
                  {payload.severity}
                </span>
              </div>

              {/* Code Block */}
              <div className="w-full bg-[#1e2128] border-2 border-black rounded-lg p-4 overflow-x-auto">
                <code className="text-emerald-400 font-mono text-sm whitespace-nowrap">
                  {payload.code}
                </code>
              </div>
            </div>
          ))}
        </div>

        {/* Primary CTA Button */}
        <Link 
          to="/arsenal" 
          className="mt-16 flex items-center justify-center gap-2 px-8 py-4 bg-purple-500 text-white font-bold text-lg border-2 border-black rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
          Explore All 800+ Payloads
        </Link>
        
      </div>

      {/* --- LEVEL UP YOUR GAME SECTION --- */}
      <div className="mt-32 w-full max-w-5xl flex flex-col items-center mb-12">
        
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black mb-4 flex items-center justify-center gap-3">
            <span className="text-green-400">📖</span> Level Up Your <span className="relative inline-block">Game
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-pink-400" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M0,10 Q25,20 50,10 T100,10" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
              </svg>
            </span>
          </h2>
          <p className="text-gray-500 font-medium">
            Free, top-tier resources from Ali Khan & BreachBin.
          </p>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full px-4">
          {resourceLinks.map((res, index) => (
            <div 
              key={index} 
              className={`flex items-center gap-6 p-6 bg-white border-2 border-black rounded-2xl text-left transition-all hover:-translate-y-1 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:${res.shadow}`}
            >
              {/* Squirclish Icon Box */}
              <div className={`w-14 h-14 flex-shrink-0 flex items-center justify-center rounded-2xl border-2 border-black text-2xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${res.color}`}>
                {res.icon}
              </div>
              
              <div>
                <h3 className="font-black text-lg mb-1">{res.title}</h3>
                <p className="text-sm text-gray-500 font-medium leading-snug">
                  {res.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* --- MINIMAL FOOTER --- */}
        <footer className="mt-32 py-8 w-full border-t-2 border-black/5 text-center">
          <p className="text-gray-400 font-bold text-sm tracking-wide">
            Crafted with <span className="text-pink-500">❤️</span> by <span className="text-purple-600">Ali Khan</span> & BreachBin
          </p>
        </footer>
      </div>

      {/* --- HOW IT WORKS SECTION --- */}
      <div className="mt-32 w-full max-w-5xl flex flex-col items-center mb-32">
        <h2 className="text-4xl md:text-5xl font-black mb-16 flex items-center justify-center gap-3">
          How It <span className="relative inline-block">Works
            <svg className="absolute w-full h-3 -bottom-1 left-0 text-pink-400" viewBox="0 0 100 20" preserveAspectRatio="none">
              <path d="M0,10 Q25,20 50,10 T100,10" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
            </svg>
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full px-4">
          {steps.map((step, index) => (
            <div key={index} className="bg-white border-2 border-black rounded-[2rem] p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center text-center">
              <div className={`w-14 h-14 ${step.color} border-2 border-black rounded-full flex items-center justify-center text-white text-xl mb-6 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]`}>
                {step.icon}
              </div>
              <span className="text-5xl font-black text-gray-100 mb-2 block">{step.number}</span>
              <h3 className="text-xl font-black mb-3">{step.title}</h3>
              <p className="text-sm text-gray-500 font-medium leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* --- READY TO HUNT (CTA CARD) --- */}
      <div className="mt-16 w-full max-w-4xl px-4 mb-32">
        <div className="bg-white border-2 border-black rounded-[2.5rem] p-12 text-center relative shadow-[10px_10px_0px_0px_#a855f7]">
          
          {/* Decorative Corner Circles */}
          <div className="absolute -top-6 -right-6 w-14 h-14 bg-yellow-200 rounded-full border-2 border-black z-10"></div>
          <div className="absolute -bottom-6 -left-6 w-10 h-10 bg-pink-200 rounded-full border-2 border-black z-10"></div>

          <div className="text-purple-500 text-4xl mb-6 flex justify-center">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
            </svg>
          </div>

          <h2 className="text-4xl md:text-5xl font-black mb-6">Ready to Hunt?</h2>
          <p className="text-gray-500 font-medium mb-10 max-w-2xl mx-auto">
            800+ payloads · 60+ CTF tools · Chain Builder · Metadata Analyzer — all free, forever.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/arsenal" className="flex items-center justify-center gap-2 px-10 py-4 bg-purple-500 text-white font-bold text-lg border-2 border-black rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform">
              ⚡ Enter the Arsenal
            </Link>
            <button className="px-10 py-4 bg-white text-black font-bold text-lg border-2 border-black rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Home;