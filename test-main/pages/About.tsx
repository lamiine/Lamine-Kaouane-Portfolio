import React from 'react';
import { BIO, LANGUAGES } from '../constants';

const About: React.FC = () => {
  return (
    <div className="w-full pt-8 pb-16 px-6 md:px-12">
      <div className="mb-12">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter">
          ABOUT
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
        <div className="md:col-span-4">
          <div className="aspect-[3/4] bg-neutral-200 w-full grayscale relative overflow-hidden">
            <img src="https://picsum.photos/600/800?random=99" alt="Profile" className="w-full h-full object-cover" />
          </div>
        </div>
        
        <div className="md:col-span-8 flex flex-col">
          <div className="text-xl md:text-2xl font-light leading-relaxed text-neutral-900 mb-12 max-w-2xl">
            {BIO}
          </div>

          <div className="mt-auto pt-12 border-t border-neutral-100">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-6">Languages</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {LANGUAGES.map((lang, index) => (
                <div key={index} className="bg-neutral-50 p-4 border border-neutral-100">
                  <div className="text-lg font-bold mb-1">{lang.language}</div>
                  <div className="text-xs text-neutral-500 uppercase tracking-wider">{lang.proficiency}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
