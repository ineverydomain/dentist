import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rippleRef = useRef<SVGCircleElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Ripple Animation
      tl.to(rippleRef.current, {
        attr: { r: 2000 },
        opacity: 0,
        duration: 2.5,
        ease: "power2.out",
      })
      .to(containerRef.current, {
        backgroundColor: '#00897B', // Teal Background
        duration: 1,
      }, "-=2.0");

      // Text and Image Reveal
      tl.fromTo([textRef.current, imageRef.current], 
        { 
          y: 50, 
          opacity: 0,
          filter: "blur(10px)"
        },
        { 
          y: 0, 
          opacity: 1, 
          filter: "blur(0px)",
          duration: 1.2, 
          stagger: 0.2,
          ease: "power3.out" 
        }, 
        "-=1.0"
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen w-full flex flex-col md:flex-row items-center justify-center overflow-hidden bg-[#00897B] px-6">
      {/* Ripple SVG */}
      <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none z-0 overflow-visible">
        <circle 
          ref={rippleRef}
          cx="50%" 
          cy="50%" 
          r="0" 
          fill="none" 
          stroke="#E0F2F1" 
          strokeWidth="2"
          className="opacity-50"
        />
      </svg>
      
      {/* Decorative dots pattern overlay */}
      <div className="absolute inset-0 z-0 opacity-10" 
           style={{ backgroundImage: 'radial-gradient(#FFFFFF 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-12 mt-20 md:mt-0">
        
        <div ref={textRef} className="flex-1 space-y-8 text-center md:text-left">
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-tight text-white leading-[1.1]">
            Smile with <br /> Confidence.
            </h1>
            <p className="font-sans text-lg text-white/90 max-w-lg leading-relaxed mx-auto md:mx-0">
            We offer comprehensive stomatology care with a focus on your comfort and well-being. From routine checkups to advanced procedures.
            </p>
            <div className="flex flex-col md:flex-row gap-4 pt-4 justify-center md:justify-start">
                <button className="px-8 py-4 bg-[#004D40] text-white font-serif text-lg rounded-lg shadow-lg hover:bg-[#00382e] transition-colors interactive">
                    Book an Appointment
                </button>
                <button className="px-8 py-4 bg-white text-[#00897B] font-serif text-lg rounded-lg shadow-lg hover:bg-[#F0F0F0] transition-colors interactive">
                    Our Services
                </button>
            </div>
        </div>

        <div ref={imageRef} className="flex-1 w-full max-w-md md:max-w-xl aspect-[3/4] md:aspect-square relative">
            <div className="absolute inset-0 bg-[#004D40]/20 rounded-full blur-3xl transform translate-y-12"></div>
            <div className="w-full h-full relative rounded-2xl md:rounded-full overflow-hidden shadow-2xl ring-4 ring-white/20">
                <img 
                    src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=1200&auto=format&fit=crop" 
                    alt="Radiant confident smile" 
                    className="w-full h-full object-cover"
                />
            </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;