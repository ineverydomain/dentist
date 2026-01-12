import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Philosophy: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current,
        { 
          filter: "blur(20px)", 
          opacity: 0.2,
          color: "#00897B"
        },
        {
          filter: "blur(0px)",
          opacity: 1,
          color: "#004D40",
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "center center",
            scrub: 1,
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="min-h-[60vh] w-full flex items-center justify-center px-6 py-24 bg-[#E0F2F1]">
      <div className="max-w-5xl mx-auto text-center">
        <h2 ref={textRef} className="font-serif text-3xl md:text-5xl lg:text-6xl leading-tight text-[#004D40]">
          Your smile deserves care as gentle as morning light.
        </h2>
      </div>
    </section>
  );
};

export default Philosophy;