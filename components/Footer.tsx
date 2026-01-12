import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#004D40] pt-24 pb-12 px-6 text-white border-t border-[#00382e]">
      <div className="max-w-7xl mx-auto">
        
        {/* Newsletter */}
        <div className="mb-24 max-w-2xl">
            <label className="block font-sans text-xs uppercase tracking-[0.15em] text-white/40 mb-6">Stay Connected</label>
            <div className="relative group interactive">
                <input 
                    type="email" 
                    placeholder="Your email address" 
                    className="w-full bg-transparent border-b border-white/20 py-4 text-2xl md:text-3xl font-serif text-white placeholder-white/20 focus:outline-none focus:border-white transition-colors duration-500"
                />
                <button className="absolute right-0 bottom-4 text-white/40 hover:text-white transition-colors font-sans text-sm uppercase tracking-widest">
                    Join
                </button>
            </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-24 font-sans text-white/80">
            <div>
                <h4 className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-6">Address</h4>
                <p className="leading-relaxed">
                    123 Serenity Lane<br/>
                    Suite 100<br/>
                    Seattle, WA 98101
                </p>
            </div>
            <div>
                <h4 className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-6">Hours</h4>
                <p className="leading-relaxed">
                    Mon - Fri: 8am - 6pm<br/>
                    Saturday: 9am - 2pm<br/>
                    <span className="text-[#004D40] bg-white px-2 py-0.5 text-xs rounded-full mt-2 inline-block font-medium">Emergency 24/7</span>
                </p>
            </div>
            <div>
                <h4 className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-6">Contact</h4>
                <p className="leading-relaxed hover:text-white transition-colors cursor-pointer interactive">
                    (206) 555-0123
                </p>
                <p className="leading-relaxed hover:text-white transition-colors cursor-pointer interactive">
                    care@serenedental.com
                </p>
            </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10">
            <p className="font-sans text-xs text-white/30 mb-4 md:mb-0">© 2024 Serene Dental</p>
            <p className="font-serif italic text-sm text-white/30">Crafted with care</p>
            <div className="flex gap-6">
                <a href="#" className="font-sans text-xs text-white/30 hover:text-white transition-colors interactive">Privacy</a>
                <a href="#" className="font-sans text-xs text-white/30 hover:text-white transition-colors interactive">Terms</a>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;