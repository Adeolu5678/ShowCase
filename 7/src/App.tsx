import AnimatedHeading from './components/AnimatedHeading';
import FadeIn from './components/FadeIn';

export default function App() {
  return (
    <div className="relative min-h-screen w-full flex flex-col overflow-hidden bg-black text-white selection:bg-white selection:text-black">
      {/* Video Background (RAW - absolutely positioned, covering viewport, no overlays) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover -z-10"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4"
          type="video/mp4"
        />
      </video>

      {/* Navbar Container */}
      <header className="w-full px-6 md:px-12 lg:px-16 pt-6 relative z-20">
        <nav className="liquid-glass rounded-xl px-4 py-2 flex items-center justify-between">
          {/* Left: Logo */}
          <div className="text-2xl font-semibold tracking-tight select-none">
            VEX
          </div>

          {/* Center Links (hidden on mobile, visible md+) */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#story"
              className="text-sm font-medium text-white/80 hover:text-gray-300 transition-colors duration-200"
            >
              Story
            </a>
            <a
              href="#investing"
              className="text-sm font-medium text-white/80 hover:text-gray-300 transition-colors duration-200"
            >
              Investing
            </a>
            <a
              href="#building"
              className="text-sm font-medium text-white/80 hover:text-gray-300 transition-colors duration-200"
            >
              Building
            </a>
            <a
              href="#advisory"
              className="text-sm font-medium text-white/80 hover:text-gray-300 transition-colors duration-200"
            >
              Advisory
            </a>
          </div>

          {/* Right: CTA Button */}
          <div>
            <button className="bg-white text-black px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors duration-200">
              Start a Chat
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Content (Bottom of viewport) */}
      <main className="flex-1 flex flex-col justify-end px-6 md:px-12 lg:px-16 pb-12 lg:pb-16 relative z-10">
        <div className="w-full lg:grid lg:grid-cols-2 lg:items-end gap-8">
          
          {/* Left Column - Main Content */}
          <div className="flex flex-col items-start max-w-2xl">
            {/* Animated character heading */}
            <AnimatedHeading
              text={"Shaping tomorrow\nwith vision and action."}
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.05]"
            />

            {/* Subheading with 800ms delay, 1000ms duration */}
            <FadeIn delay={800} duration={1000}>
              <p className="text-base md:text-lg text-gray-300 mb-5 max-w-lg leading-relaxed">
                We back visionaries and craft ventures that define what comes next.
              </p>
            </FadeIn>

            {/* CTA Buttons Row with 1200ms delay, 1000ms duration */}
            <FadeIn delay={1200} duration={1000}>
              <div className="flex flex-wrap gap-4">
                <button className="bg-white text-black px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200">
                  Start a Chat
                </button>
                <button className="liquid-glass border border-white/20 text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-black transition-all duration-200">
                  Explore Now
                </button>
              </div>
            </FadeIn>
          </div>

          {/* Right Column - Glass Tag Card */}
          <div className="flex items-end justify-start lg:justify-end mt-8 lg:mt-0">
            {/* Tag with 1400ms delay, 1000ms duration */}
            <FadeIn delay={1400} duration={1000}>
              <div className="liquid-glass border border-white/20 px-6 py-3 rounded-xl select-none">
                <span className="text-lg md:text-xl lg:text-2xl font-light tracking-wide text-white">
                  Investing. Building. Advisory.
                </span>
              </div>
            </FadeIn>
          </div>

        </div>
      </main>
    </div>
  );
}
