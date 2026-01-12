import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "I finally found a dental practice where I feel genuinely cared for. Every visit feels like a wellness retreat.",
    author: "Sarah Chen"
  },
  {
    id: 2,
    quote: "The team's gentle approach transformed my anxiety into absolute trust. My smile has never felt more radiant.",
    author: "Marcus Thompson"
  },
  {
    id: 3,
    quote: "After years of avoiding the dentist, this practice gave me back my confidence. The experience is truly ethereal.",
    author: "Jennifer Martinez"
  }
];

const Testimonials: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.testimonial-card');
      
      cards.forEach((card) => {
        gsap.fromTo(card,
          { 
            filter: "blur(15px)", 
            scale: 0.95,
            opacity: 0.5 
          },
          {
            filter: "blur(0px)",
            scale: 1,
            opacity: 1,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            }
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-40 bg-white">
      <div className="max-w-4xl mx-auto px-6 space-y-32">
        {testimonials.map((t) => (
            <div key={t.id} className="testimonial-card relative w-full bg-white p-10 md:p-20 rounded-2xl shadow-[0_20px_60px_rgba(0,137,123,0.05)] border border-[#E0F2F1]">
                <span className="absolute top-10 left-10 font-serif text-8xl text-[#00897B] opacity-20 select-none">“</span>
                <p className="relative z-10 font-serif text-2xl md:text-3xl leading-relaxed text-[#004D40] text-center mb-10">
                    {t.quote}
                </p>
                <div className="text-center border-t border-[#E0F2F1] pt-6 inline-block w-full">
                    <span className="font-sans text-xs md:text-sm uppercase tracking-[0.15em] text-[#00897B]">
                        — {t.author}
                    </span>
                </div>
            </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;