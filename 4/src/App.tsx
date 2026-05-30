import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = ['Home', 'Studio', 'About', 'Journal', 'Reach Us'];

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-background text-foreground selection:bg-white/10 select-none">
      
      {/* Fullscreen Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 select-none pointer-events-none"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
      />

      {/* Subtle overlay to enhance readability without blobs or gradients */}
      <div className="absolute inset-0 bg-black/25 z-[1] pointer-events-none" />

      {/* Navigation Bar */}
      <header className="relative z-10 w-full px-8 py-6 max-w-7xl mx-auto flex items-center justify-between">
        <a 
          href="/4/" 
          className="text-3xl tracking-tight text-foreground"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Velorah<sup className="text-xs ml-0.5">®</sup>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => setActiveTab(link)}
              className={`nav-link text-sm transition-colors duration-300 py-1 cursor-pointer ${
                activeTab === link 
                  ? 'text-foreground active-nav-link font-medium' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {link}
            </button>
          ))}
        </nav>

        {/* Desktop CTA Button */}
        <button className="hidden md:block liquid-glass rounded-full px-6 py-2.5 text-sm text-foreground font-medium hover:scale-[1.03] transition-all duration-300 cursor-pointer active:scale-95">
          Begin Journey
        </button>

        {/* Mobile Menu Toggle Button */}
        <button 
          className="md:hidden p-2 text-foreground z-20 cursor-pointer"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile Glassmorphic Navigation Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-15 bg-black/60 backdrop-blur-md flex flex-col justify-center items-center">
          <nav className="flex flex-col items-center space-y-8 animate-fade-rise">
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => {
                  setActiveTab(link);
                  setMobileMenuOpen(false);
                }}
                className={`text-2xl transition-colors duration-300 cursor-pointer ${
                  activeTab === link 
                    ? 'text-foreground font-semibold border-b border-white' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {link}
              </button>
            ))}
            <button 
              className="liquid-glass rounded-full px-8 py-3.5 text-base text-foreground font-medium mt-4 cursor-pointer hover:scale-[1.03]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Begin Journey
            </button>
          </nav>
        </div>
      )}

      {/* Hero Section */}
      <main className="relative z-10 flex-grow flex flex-col justify-center items-center text-center px-6 pt-32 pb-40 py-[90px]">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          
          {/* Main Cinematic H1 Header */}
          <h1 
            className="text-5xl sm:text-7xl md:text-8xl tracking-[-2.46px] leading-[0.95] max-w-7xl font-normal text-foreground animate-fade-rise select-text"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Where <em className="not-italic text-muted-foreground italic">dreams</em> rise <br />
            <em className="not-italic text-muted-foreground">through the silence.</em>
          </h1>

          {/* Descriptive Subtext */}
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mt-8 leading-relaxed animate-fade-rise-delay font-normal px-4 select-text">
            We're designing tools for deep thinkers, bold creators, and quiet rebels. 
            Amid the chaos, we build digital spaces for sharp focus and inspired work.
          </p>

          {/* Cinematic Hero CTA Button */}
          <button className="animate-fade-rise-delay-2 liquid-glass rounded-full px-14 py-5 text-base text-foreground font-medium mt-12 hover:scale-[1.03] transition-all duration-300 cursor-pointer active:scale-95 flex items-center gap-2 group">
            <span>Begin Journey</span>
            <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
          </button>

        </div>
      </main>

      {/* Sleek, Enforced Lean Footer */}
      <footer className="relative z-10 w-full py-6 text-center text-xs text-muted-foreground/35 max-w-7xl mx-auto px-8 border-t border-white/[0.02]">
        <p>© {new Date().getFullYear()} Velorah® Studio. Crafted with absolute precision.</p>
      </footer>

    </div>
  );
}
