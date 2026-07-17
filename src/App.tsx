import { ArrowRight, Box, Compass, Cpu, Layers } from 'lucide-react';

export default function App() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="app-wrapper">
      {/* 1. High-fidelity Grain Texture Overlay */}
      <div className="bg-grain" />

      {/* 2. Floating Ambient Glow Blobs */}
      <div className="glow-blob glow-1" />
      <div className="glow-blob glow-2" />

      {/* 3. Main Portfolio Layout */}
      <div className="portfolio-container">
        
        {/* Header */}
        <header>
          <div className="logo-tag">
            <Compass size={13} style={{ verticalAlign: 'middle', marginRight: '6px', marginBottom: '2px' }} />
            Architect Portal
          </div>
          <h1 className="main-title">Digital Showcase</h1>
          <p className="subtitle">
            A premium collection of high-fidelity, interactive web experiences, custom applications, and bespoke designs.
          </p>
        </header>

        {/* Portal Grid */}
        <main className="portal-grid">
          
          {/* Card 01: ToonHub Figurines (Active Showcase) */}
          <a href="/1/" target="_blank" rel="noopener noreferrer" className="project-card glass-panel toonhub col-8">
            <div className="card-glow" />
            
            <div className="card-top">
              <span className="project-index">PROJECT // 01</span>
              <span className="status-badge">
                <span className="status-dot" />
                Live Deployment
              </span>
            </div>

            <div className="project-info">
              <h2 className="project-title">ToonHub Figurines</h2>
              <p className="project-desc">
                An ultra-premium, interactive 3D figurine carousel. Features smooth, high-fidelity slide transitions, 
                dynamic canvas coloring based on active selections, customized letter spacing, and a responsive glassmorphic aesthetic.
              </p>
              
              <div className="tag-list">
                <span className="tag">React 19</span>
                <span className="tag">Vite</span>
                <span className="tag">Tailwind 4</span>
                <span className="tag">TypeScript</span>
                <span className="tag">Micro-Animations</span>
              </div>

              <div className="launch-action">
                <span>Enter Showcase</span>
                <ArrowRight size={16} strokeWidth={2.5} />
              </div>
            </div>
          </a>

          {/* Card 02: Stack & Capabilities */}
          <div className="project-card glass-panel about col-4">
            <div className="card-glow" />
            
            <div className="card-top">
              <span className="project-index">CAPABILITIES</span>
              <Layers size={16} className="status-badge" style={{ padding: '4px', height: '26px', width: '26px', borderRadius: '50%' }} />
            </div>

            <div className="project-info">
              <h2 className="project-title" style={{ fontSize: '24px' }}>Tech Blueprint</h2>
              <p className="project-desc" style={{ marginBottom: '16px' }}>
                Engineering web applications that combine pixel-perfect UI execution, ultra-fast performance, and robust architecture.
              </p>
              
              <div className="tech-pills">
                <span className="tech-pill">React 19</span>
                <span className="tech-pill">TypeScript</span>
                <span className="tech-pill">Vite</span>
                <span className="tech-pill">Tailwind CSS</span>
                <span className="tech-pill">Vanilla CSS</span>
                <span className="tech-pill">Vercel</span>
                <span className="tech-pill">UI/UX Craft</span>
              </div>
            </div>
          </div>

          {/* Card 02: Nuel 3D Creator (Active Showcase) */}
          <a href="/2/" target="_blank" rel="noopener noreferrer" className="project-card glass-panel toonhub col-6">
            <div className="card-glow" style={{ background: 'linear-gradient(135deg, #B600A8, #7621B0)' }} />
            
            <div className="card-top">
              <span className="project-index">PROJECT // 02</span>
              <span className="status-badge">
                <span className="status-dot" style={{ backgroundColor: '#B600A8', boxShadow: '0 0 10px #B600A8' }} />
                Live Deployment
              </span>
            </div>

            <div className="project-info">
              <h2 className="project-title">Nuel 3D Creator</h2>
              <p className="project-desc">
                An ultra-premium, interactive 3D creator portfolio. Features a sleek cyberpunk aesthetic, 
                smooth Framer Motion animations, interactive service listings, and a responsive glassmorphic contact overlay.
              </p>
              
              <div className="tag-list">
                <span className="tag">React 18</span>
                <span className="tag">Vite</span>
                <span className="tag">Tailwind CSS</span>
                <span className="tag">Framer Motion</span>
                <span className="tag">TypeScript</span>
              </div>

              <div className="launch-action">
                <span>Enter Showcase</span>
                <ArrowRight size={16} strokeWidth={2.5} />
              </div>
            </div>
          </a>

          {/* Card 03: Prisma Studio (Active Showcase) */}
          <a href="/3/" target="_blank" rel="noopener noreferrer" className="project-card glass-panel toonhub col-6">
            <div className="card-glow" style={{ background: 'linear-gradient(135deg, #DEDBC8, #101010)' }} />
            
            <div className="card-top">
              <span className="project-index">PROJECT // 03</span>
              <span className="status-badge">
                <span className="status-dot" style={{ backgroundColor: '#DEDBC8', boxShadow: '0 0 10px #DEDBC8' }} />
                Live Deployment
              </span>
            </div>

            <div className="project-info">
              <h2 className="project-title">Prisma Studio</h2>
              <p className="project-desc">
                A premium, cinematic landing page for a creative studio. Features high-fidelity ambient background videos, 
                customized SVG noise overlays, elegant pull-up typography, and scroll-linked progressive text reveal animations.
              </p>
              
              <div className="tag-list">
                <span className="tag">React 18</span>
                <span className="tag">Vite</span>
                <span className="tag">Tailwind v3</span>
                <span className="tag">Framer Motion</span>
                <span className="tag">TypeScript</span>
                <span className="tag">Cinematic</span>
              </div>

              <div className="launch-action">
                <span>Enter Showcase</span>
                <ArrowRight size={16} strokeWidth={2.5} />
              </div>
            </div>
          </a>

          {/* Card 04: Velorah® (Active Showcase) */}
          <a href="/4/" target="_blank" rel="noopener noreferrer" className="project-card glass-panel toonhub col-6">
            <div className="card-glow" style={{ background: 'linear-gradient(135deg, #0A2E44, #001F33)' }} />
            
            <div className="card-top">
              <span className="project-index">PROJECT // 04</span>
              <span className="status-badge">
                <span className="status-dot" style={{ backgroundColor: '#ffffff', boxShadow: '0 0 10px #ffffff' }} />
                Live Deployment
              </span>
            </div>

            <div className="project-info">
              <h2 className="project-title">Velorah®</h2>
              <p className="project-desc">
                A premium, cinematic single-page experience. Features an immersive fullscreen background video, 
                an elegant glassmorphic navigation system, and highly stylized Instrument Serif typography with fluid animations.
              </p>
              
              <div className="tag-list">
                <span className="tag">React 19</span>
                <span className="tag">Vite</span>
                <span className="tag">Tailwind CSS</span>
                <span className="tag">TypeScript</span>
                <span className="tag">Cinematic</span>
              </div>

              <div className="launch-action">
                <span>Enter Showcase</span>
                <ArrowRight size={16} strokeWidth={2.5} />
              </div>
            </div>
          </a>

          {/* Card 05: Aethera® (Active Showcase) */}
          <a href="/5/" target="_blank" rel="noopener noreferrer" className="project-card glass-panel toonhub col-6">
            <div className="card-glow" style={{ background: 'linear-gradient(135deg, #E5E5E5, #6F6F6F)' }} />
            
            <div className="card-top">
              <span className="project-index">PROJECT // 05</span>
              <span className="status-badge">
                <span className="status-dot" style={{ backgroundColor: '#ffffff', boxShadow: '0 0 10px #ffffff' }} />
                Live Deployment
              </span>
            </div>

            <div className="project-info">
              <h2 className="project-title">Aethera®</h2>
              <p className="project-desc">
                An ultra-premium, cinematic hero landing page featuring a seamless manual video looping system, 
                an elegant minimal navigation system, and highly stylized Instrument Serif display typography with custom fade-rise animations.
              </p>
              
              <div className="tag-list">
                <span className="tag">React 18</span>
                <span className="tag">Vite</span>
                <span className="tag">Tailwind CSS</span>
                <span className="tag">TypeScript</span>
                <span className="tag">Cinematic</span>
              </div>

              <div className="launch-action">
                <span>Enter Showcase</span>
                <ArrowRight size={16} strokeWidth={2.5} />
              </div>
            </div>
          </a>

          {/* Card 06: Astraea Voyage (Active Showcase) */}
          <a href="/6/" target="_blank" rel="noopener noreferrer" className="project-card glass-panel toonhub col-6">
            <div className="card-glow" style={{ background: 'linear-gradient(135deg, #1f1c2c, #928dab)' }} />
            
            <div className="card-top">
              <span className="project-index">PROJECT // 06</span>
              <span className="status-badge">
                <span className="status-dot" style={{ backgroundColor: '#ffffff', boxShadow: '0 0 10px #ffffff' }} />
                Live Deployment
              </span>
            </div>

            <div className="project-info">
              <h2 className="project-title">Astraea Voyage</h2>
              <p className="project-desc">
                An immersive, cinematic space-travel landing page featuring high-fidelity background videos with custom JavaScript crossfading, an elegant liquid-glass design system, and custom Framer Motion word-by-word blur-in entrance animations.
              </p>
              
              <div className="tag-list">
                <span className="tag">React 18</span>
                <span className="tag">Vite</span>
                <span className="tag">Tailwind CSS</span>
                <span className="tag">Framer Motion</span>
                <span className="tag">Babel Standalone</span>
              </div>

              <div className="launch-action">
                <span>Enter Showcase</span>
                <ArrowRight size={16} strokeWidth={2.5} />
              </div>
            </div>
          </a>

          {/* Card 07: VEX (Active Showcase) */}
          <a href="/7/" target="_blank" rel="noopener noreferrer" className="project-card glass-panel toonhub col-6">
            <div className="card-glow" style={{ background: 'linear-gradient(135deg, #ffffff, #1a1a1a)' }} />
            
            <div className="card-top">
              <span className="project-index">PROJECT // 07</span>
              <span className="status-badge">
                <span className="status-dot" style={{ backgroundColor: '#ffffff', boxShadow: '0 0 10px #ffffff' }} />
                Live Deployment
              </span>
            </div>

            <div className="project-info">
              <h2 className="project-title">VEX</h2>
              <p className="project-desc">
                An ultra-premium, cinematic hero experience with a RAW fullscreen background video, Inter typography, and precise character-by-character staggered entrance animations within a custom liquid-glass aesthetic.
              </p>
              
              <div className="tag-list">
                <span className="tag">React 19</span>
                <span className="tag">Vite</span>
                <span className="tag">Tailwind CSS</span>
                <span className="tag">TypeScript</span>
                <span className="tag">Staggered Entrance</span>
              </div>

              <div className="launch-action">
                <span>Enter Showcase</span>
                <ArrowRight size={16} strokeWidth={2.5} />
              </div>
            </div>
          </a>

          {/* Card 08: SkyElite (Active Showcase) */}
          <a href="/8/" target="_blank" rel="noopener noreferrer" className="project-card glass-panel toonhub col-6">
            <div className="card-glow" style={{ background: 'linear-gradient(135deg, #202A36, #4A5568)' }} />
            
            <div className="card-top">
              <span className="project-index">PROJECT // 08</span>
              <span className="status-badge">
                <span className="status-dot" style={{ backgroundColor: '#ffffff', boxShadow: '0 0 10px #ffffff' }} />
                Live Deployment
              </span>
            </div>

            <div className="project-info">
              <h2 className="project-title">SkyElite</h2>
              <p className="project-desc">
                A premium, accessible private jet charter landing experience. Features a fullscreen looping background video, light elegant contrast styling, an interactive route rates estimator, and smooth mobile menu navigation.
              </p>
              
              <div className="tag-list">
                <span className="tag">React 19</span>
                <span className="tag">Vite</span>
                <span className="tag">Tailwind CSS</span>
                <span className="tag">TypeScript</span>
                <span className="tag">Inter Font</span>
              </div>

              <div className="launch-action">
                <span>Enter Showcase</span>
                <ArrowRight size={16} strokeWidth={2.5} />
              </div>
            </div>
          </a>

          {/* Card 09: Unified Architecture (col-6 closing banner) */}
          <div className="project-card glass-panel col-6">
            <div className="card-glow" style={{ background: 'var(--accent-cyan)' }} />
            
            <div className="card-top">
              <span className="project-index">PLATFORM SYSTEM</span>
              <Box size={16} className="status-badge" style={{ padding: '4px', height: '26px', width: '26px', borderRadius: '50%' }} />
            </div>

            <div className="project-info">
              <h2 className="project-title" style={{ fontSize: '24px' }}>Unified Architecture</h2>
              <p className="project-desc" style={{ marginBottom: '16px' }}>
                Hosted inside a single Vercel deployment project. Each showcase sub-application runs fully isolated inside 
                its own folder directory with custom dependencies, while unified routing maps them cleanly to their paths.
              </p>
              
              <div className="tag-list">
                <span className="tag">Static Hosting</span>
                <span className="tag">Workspace Builds</span>
                <span className="tag">Zero Overhead</span>
              </div>
            </div>
          </div>

        </main>

        {/* Footer */}
        <footer>
          <p>© {currentYear} Project Showcase. Crafted with precision.</p>
        </footer>

      </div>
    </div>
  );
}
