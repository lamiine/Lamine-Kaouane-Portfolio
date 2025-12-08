import React from 'react';
import { SectionId } from '../types';

const Hero: React.FC = () => {
  return (
    <section id={SectionId.HERO} className="min-h-[70vh] w-full flex flex-col justify-end pb-12 px-6 md:px-12 pt-20">
      <div className="max-w-7xl animate-fade-in">
        <h1 className="text-[10vw] md:text-[9vw] leading-[0.85] font-bold tracking-tighter text-neutral-900 mb-8">
          DESIGN<br />
          ENGINEER
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 w-full border-t border-neutral-900 pt-6">
          <div className="col-span-1 md:col-span-4">
            <p className="text-xs md:text-sm font-medium uppercase tracking-wide text-neutral-500">
              Based in Zurich
            </p>
          </div>
          <div className="col-span-1 md:col-span-4">
            <p className="text-base md:text-lg font-light leading-snug text-neutral-800 max-w-md">
              Crafting digital products with Swiss precision and modern aesthetics. 
              Focusing on the intersection of rigorous design and scalable code.
            </p>
          </div>
          <div className="col-span-1 md:col-span-4 flex justify-start md:justify-end items-start">
             <span className="animate-pulse w-2 h-2 bg-green-500 rounded-full mt-2 mr-2"></span>
             <span className="text-sm font-medium text-neutral-500">Available for Q4 2024</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;