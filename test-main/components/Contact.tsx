import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface FooterProps {
  simple?: boolean;
}

const Contact: React.FC<FooterProps> = ({ simple }) => {
  return (
    <footer className="w-full bg-neutral-900 text-white px-6 md:px-12 py-16">
      {!simple && (
        <div className="mb-16">
           <h2 className="text-[10vw] leading-[0.8] font-bold tracking-tighter mb-8">
             LET'S<br/>TALK
           </h2>
           <a 
             href="mailto:lamine.kaou@gmail.com" 
             className="text-xl md:text-2xl border-b border-white/30 pb-1 hover:border-white hover:pb-2 transition-all inline-block"
           >
             lamine.kaou@gmail.com
           </a>
        </div>
      )}

      <div className="flex flex-col gap-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-white/10">
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-4">Navigation</h4>
            <div className="flex flex-col gap-3">
              <Link to="/" className="text-sm text-neutral-400 hover:text-white transition-colors">Home</Link>
              <Link to="/portfolio" className="text-sm text-neutral-400 hover:text-white transition-colors">Portfolio</Link>
              <Link to="/services" className="text-sm text-neutral-400 hover:text-white transition-colors">Services</Link>
              <Link to="/about" className="text-sm text-neutral-400 hover:text-white transition-colors">About</Link>
              <Link to="/pricing" className="text-sm text-neutral-400 hover:text-white transition-colors">Pricing</Link>
              <Link to="/contact" className="text-sm text-neutral-400 hover:text-white transition-colors">Contact</Link>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-4">Services</h4>
            <div className="flex flex-col gap-3">
              <Link to="/services/visual-identity" className="text-sm text-neutral-400 hover:text-white transition-colors">Visual Identity</Link>
              <Link to="/services/packaging" className="text-sm text-neutral-400 hover:text-white transition-colors">Packaging</Link>
              <Link to="/services/graphic-design" className="text-sm text-neutral-400 hover:text-white transition-colors">Graphic Design</Link>
              <Link to="/services/brand-strategy" className="text-sm text-neutral-400 hover:text-white transition-colors">Brand Strategy</Link>
              <Link to="/services/ai-image-prompting" className="text-sm text-neutral-400 hover:text-white transition-colors">AI Image Prompting</Link>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-4">Contact</h4>
            <div className="flex flex-col gap-3">
              <a 
                href="mailto:lamine.kaou@gmail.com"
                className="group flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors"
              >
                Email
                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a 
                href="https://wa.me/213770333726"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors"
              >
                WhatsApp
                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a 
                href="https://www.linkedin.com/in/lamiine/"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors"
              >
                LinkedIn
                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-4">Location</h4>
            <div className="flex flex-col gap-3">
              <span className="text-sm text-neutral-400">Algiers, Algeria</span>
              <span className="text-sm text-neutral-400">
                Local time: {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Algiers' })}
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center pt-8 border-t border-white/10 gap-6">
          <div className="flex flex-col gap-1">
            <span className="text-sm text-neutral-400">Based in Algiers, Design Worldwide</span>
            <span className="text-sm text-neutral-400">Helping companies, business owners, and marketers design brands.</span>
          </div>
          <span className="text-[10px] uppercase tracking-widest text-neutral-500">© 2024 All Rights Reserved</span>
        </div>
      </div>
    </footer>
  );
};

export default Contact;