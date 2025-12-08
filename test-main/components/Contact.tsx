import React from 'react';
import { ArrowUpRight } from 'lucide-react';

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

      <div className="flex flex-col gap-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/10">
          <a 
            href="mailto:lamine.kaou@gmail.com"
            className="group flex items-center gap-2 text-sm uppercase tracking-widest text-neutral-400 hover:text-white transition-colors"
          >
            Email
            <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
          <a 
            href="https://wa.me/213770333726"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-2 text-sm uppercase tracking-widest text-neutral-400 hover:text-white transition-colors"
          >
            WhatsApp
            <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
          <a 
            href="https://www.linkedin.com/in/lamiine/"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-2 text-sm uppercase tracking-widest text-neutral-400 hover:text-white transition-colors"
          >
            LinkedIn
            <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        </div>
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-8 border-t border-white/10 text-[10px] uppercase tracking-widest text-neutral-500 gap-4">
          <span>© 2024 Lamine Kaouane</span>
          <span>Algeria</span>
          <span>Local time: {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Algiers' })}</span>
        </div>
      </div>
    </footer>
  );
};

export default Contact;