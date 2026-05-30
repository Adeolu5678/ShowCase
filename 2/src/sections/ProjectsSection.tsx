import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import LiveProjectButton from '../components/LiveProjectButton';
import FadeIn from '../components/FadeIn';

interface Project {
  num: string;
  category: string;
  name: string;
  col1Img1: string;
  col1Img2: string;
  col2Img: string;
}

const PROJECTS_DATA: Project[] = [
  {
    num: "01",
    category: "Client",
    name: "Nextlevel Studio",
    col1Img1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85",
    col1Img2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
    col2Img: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85"
  },
  {
    num: "02",
    category: "Personal",
    name: "Aura Brand Identity",
    col1Img1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85",
    col1Img2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85",
    col2Img: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85"
  },
  {
    num: "03",
    category: "Client",
    name: "Solaris Digital",
    col1Img1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85",
    col1Img2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85",
    col2Img: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85"
  }
];

interface ProjectCardProps {
  project: Project;
  index: number;
  totalCards: number;
  progress: any;
}

function ProjectCard({ project, index, totalCards, progress }: ProjectCardProps) {
  // Scale calculation: targetScale = 1 - (totalCards - 1 - index) * 0.06 for more pronounced depth
  const targetScale = 1 - (totalCards - 1 - index) * 0.06;
  
  // Staggered slide-up y-translation based on scroll progress (completing at 0.9)
  let yVal: any;
  if (index === 0) {
    yVal = 0;
  } else if (index === 1) {
    yVal = useTransform(progress, [0, 0.45], [1000, 0]);
  } else {
    yVal = useTransform(progress, [0.45, 0.9], [1000, 0]);
  }

  // Staggered uniform scale scaling-down animation (completing at 0.9)
  let scaleVal: any;
  if (index === 0) {
    scaleVal = useTransform(progress, [0, 0.9], [1, targetScale]);
  } else if (index === 1) {
    scaleVal = useTransform(progress, [0, 0.45, 0.9], [1, 1, targetScale]);
  } else {
    scaleVal = 1;
  }

  return (
    <div 
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: `${index * 28}px`,
        height: 'calc(85vh - 56px)', // Offset height to prevent overflow clipping
        zIndex: index + 1,
      }}
      className="absolute w-full flex justify-center"
    >
      <motion.div
        style={{
          scale: scaleVal,
          y: yVal,
          transformOrigin: 'top center',
          willChange: 'transform',
        }}
        className="w-full h-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
      >
        {/* Top Row inside Card */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center w-full gap-4 mb-4 sm:mb-6 md:mb-8">
          <div className="flex items-center gap-4 sm:gap-6">
            
            {/* Project Index */}
            <span 
              className="font-black text-[#D7E2EA] leading-none shrink-0"
              style={{ fontSize: 'clamp(2rem, 6vw, 90px)' }}
            >
              {project.num}
            </span>
            
            {/* Meta text */}
            <div className="flex flex-col text-left">
              <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-medium">
                {project.category}
              </span>
              <h3 className="text-lg sm:text-2xl md:text-3xl font-black uppercase text-[#D7E2EA] tracking-tight">
                {project.name}
              </h3>
            </div>
            
          </div>
          
          {/* Action button */}
          <LiveProjectButton href="#" />
        </div>

        {/* Bottom Row: 2-Column Image Grid */}
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 w-full items-stretch flex-1 overflow-hidden">
          
          {/* Left Column (40%): 2 Stacked Images */}
          <div className="w-full md:w-[40%] flex flex-col gap-4 md:gap-6 justify-between">
            <img
              src={project.col1Img1}
              alt={`${project.name} Asset 1`}
              className="w-full object-cover rounded-[20px] sm:rounded-[30px] md:rounded-[40px] border border-[#D7E2EA]/10"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
              loading="lazy"
            />
            <img
              src={project.col1Img2}
              alt={`${project.name} Asset 2`}
              className="w-full object-cover rounded-[20px] sm:rounded-[30px] md:rounded-[40px] border border-[#D7E2EA]/10"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
              loading="lazy"
            />
          </div>

          {/* Right Column (60%): 1 Tall Image */}
          <div className="w-full md:w-[60%] flex">
            <img
              src={project.col2Img}
              alt={`${project.name} Render Highlight`}
              className="w-full object-cover rounded-[20px] sm:rounded-[30px] md:rounded-[40px] border border-[#D7E2EA]/10 w-full h-full"
              style={{ minHeight: 'clamp(306px, 40vw, 594px)' }}
              loading="lazy"
            />
          </div>

        </div>

      </motion.div>
    </div>
  );
}

export default function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  return (
    <section 
      id="projects" 
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 pb-28 sm:pb-36 -mt-10 sm:-mt-12 md:-mt-14 z-10 relative w-full flex flex-col items-center select-none"
    >
      
      {/* Title */}
      <FadeIn delay={0} y={40} className="mb-10 sm:mb-16 md:mb-20 text-center">
        <h2 
          className="hero-heading font-black uppercase leading-none tracking-tight text-center"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      {/* Scroll Track (Height 180vh - reduced for responsive snappiness and exit) */}
      <div 
        ref={containerRef}
        className="w-full max-w-5xl relative"
        style={{ height: '180vh' }}
      >
        {/* Sticky Viewport Container */}
        <div className="sticky top-24 md:top-32 w-full h-[85vh] overflow-visible">
          {PROJECTS_DATA.map((project, index) => (
            <ProjectCard 
              key={project.num}
              project={project} 
              index={index} 
              totalCards={PROJECTS_DATA.length} 
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>

    </section>
  );
}
