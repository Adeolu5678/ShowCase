const { useEffect, useState, useRef } = React;
const { motion } = window.FramerMotion;

// Suppress benign Framer Motion list keys warnings in developer console
const originalError = console.error;
console.error = (...args) => {
  if (args[0] && typeof args[0] === 'string' && args[0].includes('Framer Motion')) return;
  originalError(...args);
};

const FadingVideo = window.FadingVideo;
const BlurText = window.BlurText;

function App() {
  const fadeInUp = {
    initial: { filter: "blur(10px)", opacity: 0, y: 20 },
    animate: { filter: "blur(0px)", opacity: 1, y: 0 },
    transition: { ease: "easeOut", duration: 0.8 }
  };

  return (
    <div className="bg-[#000] text-white min-h-screen font-body select-none">
      
      {/* ----------------- FIXED NAVBAR ----------------- */}
      <nav className="fixed top-4 left-4 right-4 z-50 flex items-center justify-between mx-auto max-w-[1400px] px-4 md:px-8">
        {/* Left: 48x48 liquid-glass logo with italic a */}
        <div className="w-12 h-12 rounded-full flex items-center justify-center liquid-glass font-heading italic text-2xl text-white">
          a
        </div>
        
        {/* Center: Desktop liquid-glass pill navbar */}
        <div className="hidden md:flex items-center gap-1 liquid-glass rounded-full p-1.5 pl-6 pr-1.5">
          <a href="#home" className="px-3 py-2 text-sm font-medium text-white/90 hover:text-white transition-colors">Home</a>
          <a href="#voyages" className="px-3 py-2 text-sm font-medium text-white/90 hover:text-white transition-colors">Voyages</a>
          <a href="#worlds" className="px-3 py-2 text-sm font-medium text-white/90 hover:text-white transition-colors">Worlds</a>
          <a href="#innovation" className="px-3 py-2 text-sm font-medium text-white/90 hover:text-white transition-colors">Innovation</a>
          <a href="#launch" className="px-3 py-2 text-sm font-medium text-white/90 hover:text-white transition-colors mr-3">Plan Launch</a>
          
          <button className="bg-white text-black hover:bg-white/90 transition-all font-medium rounded-full px-5 py-2.5 text-sm flex items-center gap-1.5 whitespace-nowrap shadow-lg">
            Claim a Spot
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          </button>
        </div>

        {/* Right: Invisible spacer to balance the navbar alignment */}
        <div className="w-12 h-12" />
      </nav>

      {/* ----------------- SECTION 1: HERO ----------------- */}
      <section id="home" className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-black z-10">
        {/* Loop video with FadingVideo */}
        <FadingVideo
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4"
          className="absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top z-0"
          style={{ width: "120%", height: "120%" }}
        />

        {/* Hero Main Content */}
        <div className="relative z-10 flex-1 flex flex-col justify-center items-center text-center pt-32 px-4 max-w-[1000px] mx-auto">
          {/* Badge: delay 0.4s */}
          <motion.div
            initial={fadeInUp.initial}
            animate={fadeInUp.animate}
            transition={{ ...fadeInUp.transition, delay: 0.4 }}
            className="liquid-glass rounded-full p-1 pr-4 inline-flex items-center gap-2 mb-6"
          >
            <span className="bg-white text-black px-3 py-1 text-xs font-semibold rounded-full uppercase tracking-wider">
              New
            </span>
            <span className="text-xs md:text-sm text-white/90 font-medium">
              Maiden Crewed Voyage to Mars Arrives 2026
            </span>
          </motion.div>

          {/* Headline: BlurText (word-by-word intersection blur-in) */}
          <div className="mb-4 tracking-[-4px]">
            <BlurText
              text="Venture Past Our Sky Across the Universe"
              className="text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic text-white leading-[0.8] max-w-3xl justify-center font-normal"
            />
          </div>

          {/* Subheading: delay 0.8s */}
          <motion.p
            initial={fadeInUp.initial}
            animate={fadeInUp.animate}
            transition={{ ...fadeInUp.transition, delay: 0.8 }}
            className="text-sm md:text-base text-white/80 max-w-2xl font-body font-light leading-relaxed mt-4 mb-8"
          >
            Discover the universe in ways once unimaginable. Our pioneering vessels and breakthrough engineering bring deep-space exploration within reach—secure and extraordinary.
          </motion.p>

          {/* CTAs: delay 1.1s */}
          <motion.div
            initial={fadeInUp.initial}
            animate={fadeInUp.animate}
            transition={{ ...fadeInUp.transition, delay: 1.1 }}
            className="flex flex-row items-center gap-6"
          >
            <button className="liquid-glass-strong hover:bg-white/[0.04] transition-all rounded-full px-6 py-3 text-sm font-medium text-white flex items-center gap-2 group">
              Start Your Voyage
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </button>

            <button className="text-white hover:text-white/80 transition-colors text-sm font-medium flex items-center gap-2">
              View Liftoff
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="6,4 20,12 6,20"></polygon>
              </svg>
            </button>
          </motion.div>

          {/* Stats row: delay 1.3s */}
          <motion.div
            initial={fadeInUp.initial}
            animate={fadeInUp.animate}
            transition={{ ...fadeInUp.transition, delay: 1.3 }}
            className="flex flex-col sm:flex-row items-stretch justify-center gap-4 mt-12 w-full"
          >
            {/* Card 1 */}
            <div className="liquid-glass p-5 w-full sm:w-[220px] rounded-[1.25rem] flex flex-col justify-between text-left h-36">
              {/* Clock Outline SVG */}
              <div className="text-white/70">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <div>
                <h3 className="font-heading italic text-white text-4xl tracking-[-1px] leading-none">
                  34.5 Min
                </h3>
                <p className="text-xs text-white/60 font-body font-light mt-2">
                  Average Videos Watch Time
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="liquid-glass p-5 w-full sm:w-[220px] rounded-[1.25rem] flex flex-col justify-between text-left h-36">
              {/* Globe Outline SVG */}
              <div className="text-white/70">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                </svg>
              </div>
              <div>
                <h3 className="font-heading italic text-white text-4xl tracking-[-1px] leading-none">
                  2.8B+
                </h3>
                <p className="text-xs text-white/60 font-body font-light mt-2">
                  Users Across the Globe
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Partners: delay 1.4s */}
        <motion.div
          initial={fadeInUp.initial}
          animate={fadeInUp.animate}
          transition={{ ...fadeInUp.transition, delay: 1.4 }}
          className="relative z-10 flex flex-col items-center gap-4 pb-8 mt-12"
        >
          <div className="liquid-glass rounded-full px-4 py-1.5 text-[11px] font-medium text-white/80 tracking-wide uppercase">
            Collaborating with top aerospace pioneers globally
          </div>
          <div className="flex flex-wrap items-center justify-center font-heading italic text-white text-2xl md:text-3xl tracking-tight gap-x-12 md:gap-x-16 px-4 py-2 mt-2">
            <span>Aeon</span>
            <span>·</span>
            <span>Vela</span>
            <span>·</span>
            <span>Apex</span>
            <span>·</span>
            <span>Orbit</span>
            <span>·</span>
            <span>Zeno</span>
          </div>
        </motion.div>
      </section>

      {/* ----------------- SECTION 2: CAPABILITIES ----------------- */}
      <section id="voyages" className="relative min-h-screen flex flex-col justify-between bg-black overflow-hidden z-10 border-t border-white/5">
        {/* Full-bleed background video with FadingVideo */}
        <FadingVideo
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_094631_d30ab262-45ee-4b7d-99f3-5d5848c8ef13.mp4"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        {/* Main Content Area */}
        <div className="relative z-10 flex-1 flex flex-col justify-between px-6 md:px-16 lg:px-20 pt-32 pb-10 max-w-[1400px] mx-auto w-full">
          
          {/* Section Header */}
          <div className="text-left mb-auto">
            <span className="text-sm font-body text-white/70 block mb-4 uppercase tracking-widest">
              // Capabilities
            </span>
            <h2 className="font-heading italic text-white text-6xl md:text-7xl lg:text-[6rem] leading-[0.9] tracking-[-3px] font-normal">
              Production<br />evolved
            </h2>
          </div>

          {/* Grid of 3 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 mb-12">
            
            {/* CARD 1: AI Scenery */}
            <div className="liquid-glass rounded-[1.25rem] p-6 min-h-[360px] flex flex-col justify-between hover:bg-white/[0.02] transition-colors duration-500">
              {/* Top Row */}
              <div className="flex items-start justify-between gap-4">
                {/* Nested Icon Square */}
                <div className="w-11 h-11 rounded-[0.75rem] flex items-center justify-center liquid-glass text-white">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21H5Zm1-4h12l-3.75-5-3 4L9 13l-3 4Z"></path>
                  </svg>
                </div>
                {/* Tags */}
                <div className="flex flex-wrap justify-end gap-1.5 max-w-[70%]">
                  <span className="liquid-glass rounded-full px-2.5 py-1 text-[10px] text-white/80 font-body">Natural Context</span>
                  <span className="liquid-glass rounded-full px-2.5 py-1 text-[10px] text-white/80 font-body">Photo Realism</span>
                  <span className="liquid-glass rounded-full px-2.5 py-1 text-[10px] text-white/80 font-body">Infinite Settings</span>
                  <span className="liquid-glass rounded-full px-2.5 py-1 text-[10px] text-white/80 font-body">Eco-Vibe</span>
                </div>
              </div>
              {/* Bottom Row */}
              <div className="mt-6 text-left">
                <h3 className="font-heading italic text-white text-3xl md:text-4xl tracking-[-1px] leading-none">
                  AI Scenery
                </h3>
                <p className="mt-3 text-sm text-white/80 font-body font-light leading-snug max-w-[32ch]">
                  AI analyzes your product to create indistinguishable natural environments — from Icelandic cliffs to misty forests.
                </p>
              </div>
            </div>

            {/* CARD 2: Batch Production */}
            <div className="liquid-glass rounded-[1.25rem] p-6 min-h-[360px] flex flex-col justify-between hover:bg-white/[0.02] transition-colors duration-500">
              {/* Top Row */}
              <div className="flex items-start justify-between gap-4">
                {/* Nested Icon Square */}
                <div className="w-11 h-11 rounded-[0.75rem] flex items-center justify-center liquid-glass text-white">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M4 6.47 5.76 10H20v8H4V6.47M22 4h-4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.89-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4Z"></path>
                  </svg>
                </div>
                {/* Tags */}
                <div className="flex flex-wrap justify-end gap-1.5 max-w-[70%]">
                  <span className="liquid-glass rounded-full px-2.5 py-1 text-[10px] text-white/80 font-body">Scale Fast</span>
                  <span className="liquid-glass rounded-full px-2.5 py-1 text-[10px] text-white/80 font-body">Visual Consistency</span>
                  <span className="liquid-glass rounded-full px-2.5 py-1 text-[10px] text-white/80 font-body">Time Saver</span>
                  <span className="liquid-glass rounded-full px-2.5 py-1 text-[10px] text-white/80 font-body">Ready to Post</span>
                </div>
              </div>
              {/* Bottom Row */}
              <div className="mt-6 text-left">
                <h3 className="font-heading italic text-white text-3xl md:text-4xl tracking-[-1px] leading-none">
                  Batch Production
                </h3>
                <p className="mt-3 text-sm text-white/80 font-body font-light leading-snug max-w-[32ch]">
                  Style your entire product line in minutes. Create a unified visual identity for catalogues and social media without weeks of retouching.
                </p>
              </div>
            </div>

            {/* CARD 3: Smart Lighting */}
            <div className="liquid-glass rounded-[1.25rem] p-6 min-h-[360px] flex flex-col justify-between hover:bg-white/[0.02] transition-colors duration-500">
              {/* Top Row */}
              <div className="flex items-start justify-between gap-4">
                {/* Nested Icon Square */}
                <div className="w-11 h-11 rounded-[0.75rem] flex items-center justify-center liquid-glass text-white">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1Zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7Z"></path>
                  </svg>
                </div>
                {/* Tags */}
                <div className="flex flex-wrap justify-end gap-1.5 max-w-[70%]">
                  <span className="liquid-glass rounded-full px-2.5 py-1 text-[10px] text-white/80 font-body">Ray Tracing</span>
                  <span className="liquid-glass rounded-full px-2.5 py-1 text-[10px] text-white/80 font-body">Physical Shadows</span>
                  <span className="liquid-glass rounded-full px-2.5 py-1 text-[10px] text-white/80 font-body">Studio Quality</span>
                  <span className="liquid-glass rounded-full px-2.5 py-1 text-[10px] text-white/80 font-body">Sunlight Sync</span>
                </div>
              </div>
              {/* Bottom Row */}
              <div className="mt-6 text-left">
                <h3 className="font-heading italic text-white text-3xl md:text-4xl tracking-[-1px] leading-none">
                  Smart Lighting
                </h3>
                <p className="mt-3 text-sm text-white/80 font-body font-light leading-snug max-w-[32ch]">
                  Automatic lighting and material adjustment. Achieve flawless integration with realistic shadows and sunlight.
                </p>
              </div>
            </div>

          </div>

          {/* Enforced Lean Footer */}
          <footer className="w-full border-t border-white/5 pt-6 pb-2 text-center text-xs font-body text-white/40">
            <p>© 2026 Astraea Voyage. Crafted with precision.</p>
          </footer>

        </div>
      </section>

    </div>
  );
}

window.App = App;
