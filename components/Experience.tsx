import React from 'react';
import { motion } from 'framer-motion';
import { ExperienceStep } from '../types';

const steps: ExperienceStep[] = [
  {
    id: "01",
    title: "Arrival",
    description: "Step into our lounge, breathe in the calming aromatherapy, and enjoy a warm herbal tea before your appointment.",
    color: "from-[#E0F2F1]",
    image: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "02",
    title: "Treatment",
    description: "Relax in our ergonomic chairs with noise-canceling headphones and a weighted blanket while we work gently.",
    color: "from-[#B2DFDB]",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "03",
    title: "Recovery",
    description: "Leave with a hot towel refresh and a personalized care kit. We check in on you later to ensure you're feeling great.",
    color: "from-[#80CBC4]",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop"
  }
];

const Experience: React.FC = () => {
  return (
    <section className="py-32 px-6 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 md:gap-32">
        <div className="md:w-1/3">
          <div className="sticky top-32">
             <h2 className="font-serif text-5xl md:text-6xl text-[#004D40] mb-8 leading-tight">
                The <br/>
                <span className="italic opacity-50 text-[#00897B]">Serene</span> <br/>
                Experience
             </h2>
             <p className="font-sans text-[#4A4A4A]/70 leading-relaxed">
                We've reimagined the dental visit as a restorative ritual. Every detail is curated for your peace of mind.
             </p>
          </div>
        </div>

        <div className="md:w-2/3 space-y-32">
          {steps.map((step) => (
            <motion.div 
              key={step.id}
              initial="initial"
              whileHover="hover"
              viewport={{ once: true, margin: "-100px" }}
              className="relative group interactive"
            >
              {/* Bloom Background */}
              <motion.div 
                className={`absolute -inset-10 rounded-full bg-gradient-to-r ${step.color} to-transparent opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-40 pointer-events-none`}
              />
              
              <div className="relative z-10 flex flex-col gap-6">
                <span className="font-sans text-xs font-bold tracking-[0.2em] text-[#00897B]">{step.id}</span>
                <h3 className="font-serif text-3xl md:text-4xl text-[#004D40]">{step.title}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <p className="font-sans text-[#4A4A4A]/70 leading-relaxed">
                        {step.description}
                    </p>
                    <div className="overflow-hidden rounded-lg shadow-lg opacity-80 group-hover:opacity-100 transition-opacity duration-500">
                         <img src={step.image} alt={step.title} className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out" />
                    </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;