// React import omitted to comply with unused imports rules
import ContactButton from '../components/ContactButton';
import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';

interface HeroSectionProps {
  onContactClick?: () => void;
}

export default function HeroSection({ onContactClick }: HeroSectionProps) {
  const navLinkClass = "text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200";

  return (
    <section className="relative h-screen flex flex-col justify-between overflow-hidden w-full bg-[#0C0C0C]">
      
      {/* 1. Navbar */}
      <FadeIn delay={0} y={-20} as="nav" className="flex justify-between items-center w-full px-6 md:px-10 pt-6 md:pt-8 z-20">
        <a href="#about" className={navLinkClass}>About</a>
        <a href="#services" className={navLinkClass}>Price</a>
        <a href="#projects" className={navLinkClass}>Projects</a>
        <a href="#contact" onClick={(e) => { e.preventDefault(); onContactClick?.(); }} className={navLinkClass}>Contact</a>
      </FadeIn>

      {/* 2. Absolute Centered Portrait (Behind Heading text or in front, z-10 as requested) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
        <FadeIn 
          delay={0.6} 
          y={30} 
          className="pointer-events-auto absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px]"
        >
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            className="w-full h-full flex items-center justify-center"
          >
            <img
              src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png"
              alt="Nuel Portrait"
              className="w-full h-auto object-contain select-none pointer-events-none drop-shadow-[0_20px_50px_rgba(181,1,167,0.15)]"
              loading="eager"
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* 3. Hero Heading */}
      <div className="flex-1 flex items-center justify-center z-0 relative w-full px-4">
        <div className="overflow-hidden w-full text-center">
          <FadeIn delay={0.15} y={40}>
            <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw] mt-6 sm:mt-4 md:-mt-5 select-none">
              Hi, i&apos;m nuel
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* 4. Bottom bar */}
      <div className="w-full flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 z-20">
        {/* Left tagline description */}
        <FadeIn delay={0.35} y={20}>
          <p 
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px] select-none"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            a 3d creator driven by crafting striking and unforgettable projects
          </p>
        </FadeIn>

        {/* Right Action button */}
        <FadeIn delay={0.5} y={20}>
          <ContactButton onClick={onContactClick} />
        </FadeIn>
      </div>

    </section>
  );
}
