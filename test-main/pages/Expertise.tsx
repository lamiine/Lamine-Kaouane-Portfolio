import React from 'react';
import { EXPERTISE } from '../constants';

const Expertise: React.FC = () => {
  return (
    <div className="w-full pt-20 pb-16 px-6 md:px-12">
      <h1 className="text-[8vw] leading-[0.85] font-bold tracking-tighter text-neutral-900 mb-12">
        EXPERTISE
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
        {EXPERTISE.map((area) => (
          <div key={area.category} className="border-t border-neutral-900 pt-6">
            <h2 className="text-xl font-semibold mb-6">{area.category}</h2>
            <ul className="space-y-3">
              {area.items.map(item => (
                <li key={item} className="flex items-center gap-3 text-neutral-600 text-sm">
                  <span className="w-1.5 h-1.5 border border-neutral-400 rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-neutral-900 text-white p-8 md:p-12 text-center">
         <h2 className="text-2xl md:text-3xl font-bold mb-4">Need a specific stack?</h2>
         <p className="text-neutral-400 max-w-xl mx-auto mb-8 text-sm md:text-base">
           I adapt quickly to new technologies. Let's discuss how my skills can translate to your specific project requirements.
         </p>
         <a href="mailto:hello@alexmoreau.design" className="inline-block px-6 py-3 bg-white text-neutral-900 font-bold uppercase tracking-widest text-sm hover:bg-neutral-200 transition-colors">
           Get in Touch
         </a>
      </div>
    </div>
  );
};

export default Expertise;