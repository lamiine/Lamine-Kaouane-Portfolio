import React from 'react';
import { SOCIALS } from '../constants';
import { ArrowUpRight } from 'lucide-react';

interface FooterProps {
  simple?: boolean;
}

const Contact: React.FC<FooterProps> = ({ simple }) => {
  return (
    <footer className="w-full bg-neutral-900 text-white px-6 md:px-12 py-24">
      {!simple && (
        <div className="mb-24">
           <h2 className="text-[10vw] leading-[0.8] font-bold tracking-tighter mb-8">
             LET'S<br/>TALK
           </h2>
           <a 
             href="mailto:hello@alexmoreau.design" 
             className="text-xl md:text-2xl border-b border-white/30 pb-1 hover:border-white hover:pb-2 transition-all inline-block"
           >
             hello@alexmoreau.design
           </a>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-white/10">
        {SOCIALS.map((social) => (
          <a 
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-2 text-sm uppercase tracking-widest text-neutral-400 hover:text-white transition-colors"
          >
            {social.label}
            <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        ))}
        
        <div className="col-span-2 md:col-span-4 flex flex-col md:flex-row justify-between items-start md:items-end mt-12 text-[10px] uppercase tracking-widest text-neutral-600 gap-4">
          <span>© 2024 Alex Moreau</span>
          <span>Zurich, Switzerland</span>
          <span>Local time: {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Zurich' })}</span>
        </div>
      </div>
    </footer>
  );
};

export default Contact;