import { useState, useRef } from 'react';
import { motion, useInView, Variants } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import WordsPullUp from './components/WordsPullUp';
import WordsPullUpMultiStyle from './components/WordsPullUpMultiStyle';
import { ScrollRevealParagraph } from './components/AnimatedLetter';

export default function App() {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  
  // Section 3 staggered grid animation trigger
  const gridRef = useRef<HTMLDivElement>(null);
  const isGridInView = useInView(gridRef, { once: true, margin: '-100px' });

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        ease: [0.22, 1, 0.36, 1] as any,
        duration: 0.8,
      },
    },
  };

  // Section 2 text segments
  const aboutHeadingSegments = [
    { text: 'I am Emmanuel Adeoye, ', className: 'font-normal text-[#E1E0CC]' },
    { text: 'a self-taught director. ', className: 'italic font-serif text-primary' },
    { text: 'I have skills in color grading, visual effects, and narrative design.', className: 'font-normal text-[#E1E0CC]' },
  ];

  // Section 3 heading segments
  const featuresLine1Segments = [
    { text: 'Studio-grade workflows for visionary creators.', className: 'text-primary' },
  ];
  const featuresLine2Segments = [
    { text: 'Built for pure vision. Powered by art.', className: 'text-gray-500 font-light' },
  ];

  return (
    <div className="bg-black min-h-screen text-[#E1E0CC] selection:bg-primary selection:text-black overflow-x-hidden">
      
      {/* ========================================================================= */}
      {/* SECTION 1: HERO                                                           */}
      {/* ========================================================================= */}
      <section className="h-screen w-screen p-4 md:p-6 flex flex-col relative">
        <div className="w-full h-full rounded-2xl md:rounded-[2rem] overflow-hidden relative flex flex-col justify-between">
          
          {/* Looping Cinematic Background Video */}
          <video
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover z-0"
          />

          {/* SVG Noise Overlay */}
          <div className="absolute inset-0 noise-overlay opacity-[0.7] mix-blend-overlay pointer-events-none z-10" />

          {/* Soft Dark Gradients */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/65 z-10" />

          {/* PILL NAVBAR (Hangs from Top Edge) */}
          <nav className="absolute top-0 left-1/2 -translate-x-1/2 z-50">
            <div className="bg-black rounded-b-2xl md:rounded-b-3xl px-4 py-2.5 md:px-8 md:py-3.5 flex items-center gap-3 sm:gap-6 md:gap-12 lg:gap-14 border-b border-l border-r border-white/10 shadow-2xl backdrop-blur-md">
              {['Our story', 'Collective', 'Workshops', 'Programs', 'Inquiries'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  onMouseEnter={() => setHoveredItem(item)}
                  onMouseLeave={() => setHoveredItem(null)}
                  style={{
                    color: hoveredItem === item ? '#E1E0CC' : 'rgba(225, 224, 204, 0.8)',
                    transition: 'color 0.3s ease',
                  }}
                  className="text-[10px] sm:text-xs md:text-sm font-medium tracking-wide uppercase transition-colors duration-300"
                >
                  {item}
                </a>
              ))}
            </div>
          </nav>

          {/* HERO CONTENT (Bottom Aligned Grid) */}
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 md:p-12 lg:p-16 z-20 w-full flex flex-col justify-end">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end w-full">
              
              {/* Giant Heading "Prisma" */}
              <div className="col-span-12 lg:col-span-8 flex items-end">
                <WordsPullUp
                  text="Prisma"
                  showAsterisk={true}
                  className="text-[26vw] sm:text-[24vw] md:text-[22vw] lg:text-[20vw] xl:text-[19vw] 2xl:text-[20vw] font-medium leading-[0.85] tracking-[-0.07em] text-[#E1E0CC]"
                />
              </div>

              {/* Description + CTA Button */}
              <div className="col-span-12 lg:col-span-4 flex flex-col items-start gap-6 lg:pl-4">
                
                {/* Description Paragraph */}
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: 0.5,
                    duration: 0.8,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ lineHeight: '1.2' }}
                  className="text-primary/70 text-xs sm:text-sm md:text-base font-normal tracking-wide"
                >
                  Prisma is a worldwide network of visual artists, filmmakers and storytellers bound not by place, status or labels but by passion and hunger to unlock potential through our unique perspectives.
                </motion.p>

                {/* Pill CTA Button */}
                <motion.button
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: 0.7,
                    duration: 0.8,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="bg-primary hover:bg-[#eae8d7] text-black font-medium text-sm sm:text-base rounded-full pl-5 pr-1.5 py-1.5 sm:pl-6 sm:pr-2 sm:py-2 flex items-center justify-between gap-4 group transition-all duration-300 w-full sm:w-auto shadow-xl cursor-pointer"
                >
                  <span className="tracking-wide">Join the lab</span>
                  <div className="bg-black text-[#E1E0CC] rounded-full w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shrink-0">
                    <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                  </div>
                </motion.button>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: ABOUT                                                          */}
      {/* ========================================================================= */}
      <section id="our-story" className="bg-black py-24 sm:py-32 px-4 md:px-8 lg:px-16 flex justify-center items-center">
        
        {/* Inner Card */}
        <div className="bg-[#101010] rounded-[2rem] md:rounded-[3rem] p-8 sm:p-12 md:p-20 max-w-6xl w-full border border-white/5 shadow-3xl text-center relative overflow-hidden">
          
          {/* Subtle glow background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[80px] pointer-events-none" />

          {/* Top Label */}
          <span className="text-primary text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] mb-8 block select-none">
            Visual arts
          </span>

          {/* Main Pull-up Multi-style Heading */}
          <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl max-w-4xl mx-auto leading-[0.95] sm:leading-[0.9] text-center mb-10 tracking-tight">
            <WordsPullUpMultiStyle segments={aboutHeadingSegments} />
          </div>

          {/* Scroll reveal narrative paragraph */}
          <div className="max-w-3xl mx-auto border-t border-white/10 pt-10 mt-8">
            <ScrollRevealParagraph
              text="Over the last seven years, I have worked with Parallax, a Berlin-based production house that crafts cinema, series, and Noir Studio in Paris. Together, we have created work that has earned international acclaim at several major festivals."
              className="text-[#DEDBC8] text-xs sm:text-sm md:text-base max-w-3xl mx-auto leading-relaxed text-center flex flex-wrap justify-center font-light tracking-wide gap-y-1"
            />
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3: FEATURES                                                       */}
      {/* ========================================================================= */}
      <section id="collective" className="min-h-screen bg-black py-24 sm:py-32 px-4 md:px-8 lg:px-16 relative overflow-hidden flex flex-col justify-center items-center">
        
        {/* Subtle Background Noise */}
        <div className="absolute inset-0 bg-noise opacity-[0.15] pointer-events-none z-0" />

        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16 sm:mb-20 flex flex-col gap-4 relative z-10 px-4">
          <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal leading-tight tracking-tight">
            <WordsPullUpMultiStyle segments={featuresLine1Segments} />
          </div>
          <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal leading-tight tracking-tight mt-1">
            <WordsPullUpMultiStyle segments={featuresLine2Segments} />
          </div>
        </div>

        {/* Responsive Staggered Card Grid */}
        <div className="w-full max-w-7xl relative z-10">
          <motion.div
            ref={gridRef}
            variants={containerVariants}
            initial="hidden"
            animate={isGridInView ? 'visible' : 'hidden'}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:h-[480px] gap-4 md:gap-3"
          >

            {/* CARD 1: Video Card */}
            <motion.div
              variants={cardVariants}
              className="rounded-[1.5rem] overflow-hidden relative border border-white/5 h-[350px] lg:h-full flex flex-col justify-end p-6 group"
            >
              <video
                src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10 z-10" />
              <span className="text-[#E1E0CC] text-lg sm:text-xl font-medium tracking-wide z-20 relative select-none">
                Your creative canvas.
              </span>
            </motion.div>

            {/* CARD 2: Project Storyboard */}
            <motion.div
              variants={cardVariants}
              className="bg-[#212121] rounded-[1.5rem] p-6 sm:p-7 flex flex-col justify-between border border-white/5 h-[400px] lg:h-full group hover:border-white/10 transition-colors duration-300"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <img
                    src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85"
                    alt="Storyboard icon"
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-cover filter brightness-90 shadow-md"
                  />
                  <span className="text-primary/40 text-xs sm:text-sm font-semibold tracking-wider select-none font-mono">01</span>
                </div>
                <h3 className="text-white text-lg sm:text-xl font-medium tracking-wide mb-5">
                  Project Storyboard
                </h3>
                <ul className="flex flex-col gap-3.5">
                  {[
                    'Visual flow planning & layouting',
                    'Scene-by-scene script connection',
                    'Real-time team visual reviews',
                    'Dynamic camera angle presets',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check size={14} className="text-primary mt-1 shrink-0" />
                      <span className="text-gray-400 text-xs sm:text-sm leading-tight tracking-wide font-light">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <a
                  href="#learn-storyboard"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#E1E0CC]/80 hover:text-white transition-all group-hover:gap-2.5 mt-6 border-b border-transparent hover:border-primary/40 pb-0.5"
                >
                  <span>Learn more</span>
                  <ArrowRight size={14} className="-rotate-45 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </div>
            </motion.div>

            {/* CARD 3: Smart Critiques */}
            <motion.div
              variants={cardVariants}
              className="bg-[#212121] rounded-[1.5rem] p-6 sm:p-7 flex flex-col justify-between border border-white/5 h-[400px] lg:h-full group hover:border-white/10 transition-colors duration-300"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <img
                    src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85"
                    alt="Critiques icon"
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-cover filter brightness-90 shadow-md"
                  />
                  <span className="text-primary/40 text-xs sm:text-sm font-semibold tracking-wider select-none font-mono">02</span>
                </div>
                <h3 className="text-white text-lg sm:text-xl font-medium tracking-wide mb-5">
                  Smart Critiques
                </h3>
                <ul className="flex flex-col gap-3.5">
                  {[
                    'AI-driven composition diagnostics',
                    'Cinematic color palette suggestions',
                    'Direct links to editing software',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check size={14} className="text-primary mt-1 shrink-0" />
                      <span className="text-gray-400 text-xs sm:text-sm leading-tight tracking-wide font-light">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <a
                  href="#learn-critiques"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#E1E0CC]/80 hover:text-white transition-all group-hover:gap-2.5 mt-6 border-b border-transparent hover:border-primary/40 pb-0.5"
                >
                  <span>Learn more</span>
                  <ArrowRight size={14} className="-rotate-45 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </div>
            </motion.div>

            {/* CARD 4: Immersion Capsule */}
            <motion.div
              variants={cardVariants}
              className="bg-[#212121] rounded-[1.5rem] p-6 sm:p-7 flex flex-col justify-between border border-white/5 h-[400px] lg:h-full group hover:border-white/10 transition-colors duration-300"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <img
                    src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85"
                    alt="Capsule icon"
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-cover filter brightness-90 shadow-md"
                  />
                  <span className="text-primary/40 text-xs sm:text-sm font-semibold tracking-wider select-none font-mono">03</span>
                </div>
                <h3 className="text-white text-lg sm:text-xl font-medium tracking-wide mb-5">
                  Immersion Capsule
                </h3>
                <ul className="flex flex-col gap-3.5">
                  {[
                    'One-click deep focus silencer',
                    'Generative visual soundtrack design',
                    'Intelligent device schedule syncing',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check size={14} className="text-primary mt-1 shrink-0" />
                      <span className="text-gray-400 text-xs sm:text-sm leading-tight tracking-wide font-light">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <a
                  href="#learn-capsule"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#E1E0CC]/80 hover:text-white transition-all group-hover:gap-2.5 mt-6 border-b border-transparent hover:border-primary/40 pb-0.5"
                >
                  <span>Learn more</span>
                  <ArrowRight size={14} className="-rotate-45 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* FOOTER                                                                    */}
      {/* ========================================================================= */}
      <footer className="bg-black border-t border-white/5 py-6 px-4 md:px-8 text-center text-xs sm:text-sm text-gray-500 font-light select-none tracking-wider">
        <p>© {new Date().getFullYear()} PRISMA STUDIO. ALL RIGHTS RESERVED. BOUND BY PASSION.</p>
      </footer>

    </div>
  );
}
