import { useRef, useEffect } from 'react';

const ROW1_IMAGES = [
  'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif',
  'https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
  'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif',
  'https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif',
  'https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif',
  'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
  'https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif'
];

const ROW2_IMAGES = [
  'https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif',
  'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
  'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
  'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
  'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
  'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif',
  'https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif',
  'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif',
  'https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif',
  'https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif'
];

// Tripling the rows for flawless, infinite wrapping during scroll translation
const ROW1_TRIPLED = [...ROW1_IMAGES, ...ROW1_IMAGES, ...ROW1_IMAGES];
const ROW2_TRIPLED = [...ROW2_IMAGES, ...ROW2_IMAGES, ...ROW2_IMAGES];

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      
      // Calculate offset based on scroll position as requested:
      // (window.scrollY - sectionTop + window.innerHeight) * 0.3
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      
      // Translate Row 1 to the right: translateX(offset - 200)
      if (row1Ref.current) {
        row1Ref.current.style.transform = `translate3d(${offset - 200}px, 0px, 0px)`;
      }
      
      // Translate Row 2 to the left: translateX(-(offset - 200))
      if (row2Ref.current) {
        row2Ref.current.style.transform = `translate3d(${-(offset - 200)}px, 0px, 0px)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial paint
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="bg-[#0C0C0C] w-full pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden flex flex-col gap-3 select-none"
    >
      {/* Row 1: Moves right on scroll */}
      <div className="w-full overflow-hidden">
        <div 
          ref={row1Ref}
          className="flex gap-3 will-change-transform"
          style={{ transform: 'translate3d(-200px, 0px, 0px)' }}
        >
          {ROW1_TRIPLED.map((url, index) => (
            <img
              key={`row1-${index}`}
              src={url}
              alt={`Marquee row 1 tile ${index}`}
              className="w-[420px] h-[270px] flex-shrink-0 rounded-2xl object-cover select-none pointer-events-none"
              loading="lazy"
            />
          ))}
        </div>
      </div>

      {/* Row 2: Moves left on scroll */}
      <div className="w-full overflow-hidden">
        <div 
          ref={row2Ref}
          className="flex gap-3 will-change-transform"
          style={{ transform: 'translate3d(200px, 0px, 0px)' }}
        >
          {ROW2_TRIPLED.map((url, index) => (
            <img
              key={`row2-${index}`}
              src={url}
              alt={`Marquee row 2 tile ${index}`}
              className="w-[420px] h-[270px] flex-shrink-0 rounded-2xl object-cover select-none pointer-events-none"
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
