import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Technology as TechType } from '../types';
import { X } from 'lucide-react';

const technologies: TechType[] = [
  {
    id: 1,
    title: "Digital Scanning",
    description: "Say goodbye to uncomfortable impressions. Our 3D oral scanners create a perfect digital replica of your teeth in seconds.",
    image: "https://images.unsplash.com/photo-1583912267670-6575ad43263d?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Laser Dentistry",
    description: "Precision light energy for minimally invasive treatments, faster healing, and often no need for anesthesia.",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "3D Imaging",
    description: "Comprehensive views of your oral structure allow us to diagnose with clarity and plan treatments with absolute confidence.",
    image: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?q=80&w=800&auto=format&fit=crop"
  }
];

const Technology: React.FC = () => {
  const [selectedTech, setSelectedTech] = useState<TechType | null>(null);

  return (
    <section className="min-h-screen bg-[#FAFAFA] py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
            <h2 className="font-serif text-4xl md:text-5xl text-[#004D40] mb-4">Pure Precision</h2>
            <p className="font-sans text-sm uppercase tracking-widest text-[#00897B]/70">Advanced Technology</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {technologies.map((tech) => (
            <motion.div 
              key={tech.id}
              layoutId={`tech-card-${tech.id}`}
              onClick={() => setSelectedTech(tech)}
              className="relative aspect-square cursor-pointer group overflow-hidden rounded-xl shadow-sm hover:shadow-xl transition-shadow duration-500 interactive"
            >
              <img 
                src={tech.image} 
                alt={tech.title} 
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 filter grayscale-[0.2] group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-[#004D40]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-[2px] flex items-center justify-center">
                <span className="bg-white/90 px-6 py-3 rounded-full font-serif text-[#004D40] text-lg shadow-lg">
                    Discover
                </span>
              </div>
              <div className="absolute bottom-6 left-6 z-10">
                 <h3 className="font-serif text-2xl text-white drop-shadow-md">{tech.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedTech && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTech(null)}
              className="absolute inset-0 bg-[#004D40]/80 backdrop-blur-md"
            />
            
            <motion.div 
              layoutId={`tech-card-${selectedTech.id}`}
              className="relative w-full max-w-4xl bg-white shadow-2xl rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 z-[101]"
            >
              <button 
                onClick={() => setSelectedTech(null)}
                className="absolute top-4 right-4 z-20 p-2 bg-white/50 rounded-full hover:bg-white transition-colors"
              >
                <X size={24} className="text-[#004D40]" />
              </button>

              <div className="h-64 md:h-full">
                <img src={selectedTech.image} alt={selectedTech.title} className="w-full h-full object-cover" />
              </div>
              
              <div className="p-12 flex flex-col justify-center bg-white">
                <h3 className="font-serif text-4xl mb-6 text-[#004D40]">{selectedTech.title}</h3>
                <p className="font-sans text-lg text-[#4A4A4A]/80 leading-relaxed font-light">
                    {selectedTech.description}
                </p>
                <div className="mt-8 pt-8 border-t border-[#F0F0F0]">
                    <p className="font-sans text-xs uppercase tracking-widest text-[#00897B]/70">Benefits</p>
                    <ul className="mt-4 space-y-2 font-serif text-[#004D40]">
                        <li>• Minimal Discomfort</li>
                        <li>• Instant Results</li>
                        <li>• Enhanced Accuracy</li>
                    </ul>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Technology;