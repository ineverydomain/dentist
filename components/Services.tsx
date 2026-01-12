import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Service } from '../types';

const services: Service[] = [
  {
    id: 1,
    title: "General Dentistry",
    tagline: "Preventive care for lifelong health",
    image: "https://images.unsplash.com/photo-1629909615184-74f495363b63?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Cosmetic Dentistry",
    tagline: "Enhance your natural radiance",
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Orthodontics",
    tagline: "Gentle alignment for confident smiles",
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=800&auto=format&fit=crop" 
    // Reusing high quality image as distinct ortho images are rare on free unsplash without clear faces
  },
  {
    id: 4,
    title: "Emergency Care",
    tagline: "Immediate relief when you need us",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop"
  }
];

const Services: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only enable horizontal scroll on desktop
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const wrapper = wrapperRef.current;
      const section = sectionRef.current;
      
      if (!wrapper || !section) return;

      const scrollWidth = wrapper.scrollWidth;
      const amountToScroll = scrollWidth - window.innerWidth;

      gsap.to(wrapper, {
        x: -amountToScroll,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          end: () => `+=${amountToScroll}`,
          invalidateOnRefresh: true,
          anticipatePin: 1, 
        }
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full h-auto md:h-screen overflow-hidden bg-white flex flex-col justify-center z-10">
        {/* Mobile View: Vertical Stack */}
        <div className="md:hidden w-full px-6 py-20 space-y-16">
            {services.map((service) => (
                <div key={service.id} className="w-full flex flex-col items-center text-center">
                     <div className="w-full aspect-[3/4] overflow-hidden rounded-2xl mb-8 shadow-lg">
                        <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                     </div>
                     <h3 className="font-serif text-3xl mb-2 text-[#004D40]">{service.title}</h3>
                     <p className="font-sans text-sm text-[#00897B] uppercase tracking-widest">{service.tagline}</p>
                </div>
            ))}
        </div>

        {/* Desktop View: Horizontal Scroll */}
        <div ref={wrapperRef} className="hidden md:flex w-[400vw] h-full items-center pl-[10vw]">
            {services.map((service) => (
            <div key={service.id} className="w-[80vw] md:w-[60vw] lg:w-[40vw] h-[70vh] flex-shrink-0 flex flex-col items-center justify-center px-8 mx-4 group interactive">
                <div className="relative w-full h-3/4 overflow-hidden rounded-lg mb-8 shadow-[0_20px_60px_rgba(0,137,123,0.1)] transition-all duration-700 group-hover:-translate-y-4 group-hover:shadow-[0_30px_80px_rgba(0,137,123,0.3)]">
                    <div className="absolute inset-0 bg-[#004D40] opacity-0 group-hover:opacity-20 transition-opacity duration-500 z-10 mix-blend-overlay"></div>
                    <img 
                        src={service.image} 
                        alt={service.title} 
                        className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                    />
                </div>
                <div className="text-center opacity-80 group-hover:opacity-100 transition-opacity duration-500">
                    <h3 className="font-serif text-4xl mb-3 text-[#004D40]">{service.title}</h3>
                    <p className="font-sans text-sm tracking-[0.15em] text-[#00897B]">{service.tagline}</p>
                </div>
            </div>
            ))}
        </div>
    </section>
  );
};

export default Services;