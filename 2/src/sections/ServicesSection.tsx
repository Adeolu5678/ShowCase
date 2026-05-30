// React import omitted to comply with unused imports rules
import FadeIn from '../components/FadeIn';

interface ServiceItem {
  num: string;
  name: string;
  desc: string;
}

const SERVICES_DATA: ServiceItem[] = [
  {
    num: "01",
    name: "3D Modeling",
    desc: "Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations."
  },
  {
    num: "02",
    name: "Rendering",
    desc: "High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life."
  },
  {
    num: "03",
    name: "Motion Design",
    desc: "Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences."
  },
  {
    num: "04",
    name: "Branding",
    desc: "Crafting cohesive visual identities -- from logos to full brand systems -- that communicate a clear and memorable presence."
  },
  {
    num: "05",
    name: "Web Design",
    desc: "Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience."
  }
];

export default function ServicesSection() {
  return (
    <section 
      id="price" 
      className="bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 w-full flex flex-col items-center select-none"
    >
      
      {/* Services Section Title */}
      <FadeIn delay={0} y={40} className="mb-16 sm:mb-20 md:mb-28 text-center">
        <h2 
          className="font-black uppercase text-[#0C0C0C] leading-none"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Services
        </h2>
      </FadeIn>

      {/* Services List */}
      <div className="w-full max-w-5xl flex flex-col">
        {SERVICES_DATA.map((service, index) => (
          <FadeIn 
            key={service.num} 
            delay={index * 0.1} 
            y={30}
            className="w-full border-b border-[rgba(12,12,12,0.15)] first:border-t"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 md:gap-12 py-8 sm:py-10 md:py-12 text-left">
              
              {/* Massive Item Index */}
              <span 
                className="font-black text-[#0C0C0C] leading-none shrink-0" 
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {service.num}
              </span>
              
              {/* Stacked Title & Description */}
              <div className="flex flex-col gap-2 sm:gap-3">
                <h3 
                  className="font-medium uppercase text-[#0C0C0C] tracking-wide"
                  style={{ fontSize: 'clamp(1.1rem, 2.2vw, 2.1rem)' }}
                >
                  {service.name}
                </h3>
                <p 
                  className="font-light leading-relaxed text-[#0C0C0C] opacity-60 max-w-2xl"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {service.desc}
                </p>
              </div>

            </div>
          </FadeIn>
        ))}
      </div>

    </section>
  );
}
