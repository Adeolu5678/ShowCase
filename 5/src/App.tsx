import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

export default function App() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoOpacity, setVideoOpacity] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Home');

  // Custom high-fidelity video loop fade-in/fade-out logic
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let animationFrameId: number;

    const checkTime = () => {
      const currentTime = video.currentTime;
      const duration = video.duration;

      if (duration && duration > 0) {
        // Fade in over 0.5s at the start (0 to 1)
        if (currentTime < 0.5) {
          setVideoOpacity(currentTime / 0.5);
        }
        // Fade out over 0.5s before the end (1 to 0)
        else if (currentTime > duration - 0.5) {
          const timeRemaining = duration - currentTime;
          setVideoOpacity(Math.max(0, timeRemaining / 0.5));
        }
        // Static full opacity in the middle
        else {
          setVideoOpacity(1);
        }
      }

      animationFrameId = requestAnimationFrame(checkTime);
    };

    const onPlay = () => {
      animationFrameId = requestAnimationFrame(checkTime);
    };

    const onPause = () => {
      cancelAnimationFrame(animationFrameId);
    };

    const onEnded = () => {
      cancelAnimationFrame(animationFrameId);
      setVideoOpacity(0);
      
      // Wait 100ms, reset currentTime, then play again
      setTimeout(() => {
        if (video) {
          video.currentTime = 0;
          video.play().catch(err => {
            console.log("Video playback loop was interrupted:", err);
          });
        }
      }, 100);
    };

    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);
    video.addEventListener('ended', onEnded);

    // Auto-play action
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        console.log("Auto-play blocked by browser. Video is muted and playsinline, waiting for user trigger.");
      });
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      video.removeEventListener('play', onPlay);
      video.removeEventListener('pause', onPause);
      video.removeEventListener('ended', onEnded);
    };
  }, []);

  const menuItems = ['Home', 'Studio', 'About', 'Journal', 'Reach Us'];

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-white selection:bg-black selection:text-white">
      {/* Background Video Layer */}
      <div 
        className="absolute right-0 bottom-0 left-0 overflow-hidden pointer-events-none z-0" 
        style={{ 
          top: '300px', 
          inset: '300px 0 0 0',
          transition: 'opacity 500ms ease-in-out'
        }}
      >
        <video
          ref={videoRef}
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4"
          className="w-full h-full object-cover"
          style={{ opacity: videoOpacity }}
          muted
          playsInline
          loop={false} /* Explicit manual loop managed via ended event */
        />
        
        {/* Gradient overlays positioned OVER the video */}
        <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white pointer-events-none" />
      </div>

      {/* Navigation Bar */}
      <nav className="relative z-20 w-full">
        <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
          {/* Logo */}
          <a 
            href="#" 
            className="font-display text-3xl tracking-tight text-[#000000] font-normal hover:opacity-85 transition-opacity"
          >
            Aethera<sup className="text-sm font-semibold select-none ml-[1px] relative -top-[0.6em]">®</sup>
          </a>

          {/* Desktop Menu Items */}
          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <button
                key={item}
                onClick={() => setActiveTab(item)}
                className={`text-sm font-body tracking-wide font-normal transition-colors relative py-1.5 ${
                  item === 'Home' && activeTab === 'Home'
                    ? 'text-[#000000] font-medium'
                    : item === activeTab
                    ? 'text-[#000000] font-medium'
                    : 'text-[#6F6F6F] hover:text-[#000000]'
                }`}
              >
                {item}
                {activeTab === item && (
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-black animate-[scaleX_0.3s_ease]" />
                )}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <button className="font-body text-sm rounded-full px-6 py-2.5 bg-[#000000] text-white hover:scale-103 active:scale-98 transition-all duration-300 shadow-sm hover:shadow-md flex items-center gap-1.5">
              Begin Journey
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#000000] hover:bg-neutral-50 rounded-full transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-md border-b border-neutral-100 px-8 py-6 z-30 flex flex-col gap-5 shadow-lg animate-fade-rise">
            {menuItems.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setActiveTab(item);
                  setMobileMenuOpen(false);
                }}
                className={`text-left text-base font-body tracking-wide py-2 border-b border-neutral-50 transition-colors ${
                  item === activeTab ? 'text-[#000000] font-medium' : 'text-[#6F6F6F]'
                }`}
              >
                {item}
              </button>
            ))}
            <button className="font-body text-sm rounded-full py-3 bg-[#000000] text-white text-center hover:bg-neutral-800 transition-colors mt-2">
              Begin Journey
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section Container */}
      <header className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center justify-center text-center px-6" style={{ paddingTop: 'calc(8rem - 75px)', paddingBottom: '10rem' }}>
        
        {/* Headline */}
        <h1 
          className="font-display text-5xl sm:text-7xl md:text-8xl max-w-7xl font-normal text-[#000000] tracking-[-2.46px] animate-fade-rise select-none"
          style={{ lineHeight: 0.95 }}
        >
          Beyond <span className="text-[#6F6F6F] italic">silence,</span> we build <span className="text-[#6F6F6F] italic">the eternal.</span>
        </h1>

        {/* Description */}
        <p className="font-body text-base sm:text-lg max-w-2xl mt-8 text-[#6F6F6F] leading-relaxed animate-fade-rise-delay">
          Building platforms for brilliant minds, fearless makers, and thoughtful souls. 
          Through the noise, we craft digital havens for deep work and pure flows.
        </p>

        {/* Hero CTA Button */}
        <button className="font-body text-base rounded-full px-14 py-5 mt-12 bg-[#000000] text-[#FFFFFF] hover:scale-103 active:scale-98 transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 group animate-fade-rise-delay-2">
          <span>Begin Journey</span>
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </header>

      {/* Subtle Premium Footer */}
      <footer className="absolute bottom-6 left-0 w-full z-10 text-center text-xs font-body text-[#6F6F6F] tracking-widest uppercase select-none opacity-60">
        © {new Date().getFullYear()} Aethera Inc. Crafted with Pure Flow.
      </footer>
    </div>
  );
}
