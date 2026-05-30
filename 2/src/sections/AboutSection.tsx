// React import omitted to comply with unused imports rules
import ContactButton from '../components/ContactButton';
import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';
import AnimatedText from '../components/AnimatedText';

interface AboutSectionProps {
  onContactClick?: () => void;
}

export default function AboutSection({ onContactClick }: AboutSectionProps) {
  return (
    <section 
      id="about" 
      className="relative min-h-screen flex flex-col justify-center items-center select-none bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 overflow-hidden w-full"
    >
      
      {/* ================= DECORATIVE 3D FLOATING ICONS ================= */}
      
      {/* 1. Top-left: Moon icon */}
      <FadeIn 
        delay={0.1} 
        x={-80} 
        y={0} 
        duration={0.9}
        className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-10 pointer-events-auto"
      >
        <Magnet strength={12} padding={120} className="w-[120px] sm:w-[160px] md:w-[210px]">
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
            alt="Moon Icon"
            className="w-full h-auto object-contain pointer-events-none select-none drop-shadow-[0_15px_30px_rgba(255,255,255,0.05)]"
            loading="lazy"
          />
        </Magnet>
      </FadeIn>

      {/* 2. Bottom-left: 3D object */}
      <FadeIn 
        delay={0.25} 
        x={-80} 
        y={0} 
        duration={0.9}
        className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] z-10 pointer-events-auto"
      >
        <Magnet strength={10} padding={120} className="w-[100px] sm:w-[140px] md:w-[180px]">
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
            alt="3D Abstract Object"
            className="w-full h-auto object-contain pointer-events-none select-none drop-shadow-[0_15px_30px_rgba(181,1,167,0.1)]"
            loading="lazy"
          />
        </Magnet>
      </FadeIn>

      {/* 3. Top-right: Lego icon */}
      <FadeIn 
        delay={0.15} 
        x={80} 
        y={0} 
        duration={0.9}
        className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-10 pointer-events-auto"
      >
        <Magnet strength={12} padding={120} className="w-[120px] sm:w-[160px] md:w-[210px]">
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
            alt="Lego Icon"
            className="w-full h-auto object-contain pointer-events-none select-none drop-shadow-[0_15px_30px_rgba(255,255,255,0.05)]"
            loading="lazy"
          />
        </Magnet>
      </FadeIn>

      {/* 4. Bottom-right: 3D group */}
      <FadeIn 
        delay={0.3} 
        x={80} 
        y={0} 
        duration={0.9}
        className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] z-10 pointer-events-auto"
      >
        <Magnet strength={10} padding={120} className="w-[130px] sm:w-[170px] md:w-[220px]">
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
            alt="3D Group Geometric Shapes"
            className="w-full h-auto object-contain pointer-events-none select-none drop-shadow-[0_15px_30px_rgba(181,1,167,0.15)]"
            loading="lazy"
          />
        </Magnet>
      </FadeIn>

      {/* ================= ABOUT CONTENT BLOCK ================= */}
      
      <div className="flex flex-col items-center justify-center text-center max-w-4xl z-20 relative px-4">
        
        {/* About heading */}
        <FadeIn delay={0} y={40} className="mb-10 sm:mb-14 md:mb-16">
          <h2 
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            About me
          </h2>
        </FadeIn>

        {/* Animated paragraph */}
        <div className="mb-16 sm:mb-20 md:mb-24 flex justify-center w-full">
          <AnimatedText
            text="With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!"
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        {/* Contact button */}
        <FadeIn delay={0.4} y={20}>
          <ContactButton onClick={onContactClick} />
        </FadeIn>

      </div>

    </section>
  );
}
