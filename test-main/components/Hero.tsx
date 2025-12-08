import React from 'react';
import { SectionId } from '../types';

const Hero: React.FC = () => {
  return (
    <section id={SectionId.HERO} className="min-h-[70vh] w-full flex flex-col justify-end pb-12 px-6 md:px-12 pt-20">
      <div className="max-w-7xl animate-fade-in">
        <h1 className="text-[10vw] md:text-[9vw] leading-[0.85] font-bold tracking-tighter text-neutral-900 mb-8">
          Branding<br />
          & Creativity
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 w-full border-t border-neutral-900 pt-6">
          <div className="col-span-1 md:col-span-4">
            <p className="text-base md:text-lg font-light leading-snug text-neutral-600 max-w-lg">
              Based in Algiers, Design Worldwide
            </p>
          </div>
          <div className="col-span-1 md:col-span-8">
            <p className="text-base md:text-lg font-light leading-snug text-neutral-600 max-w-lg">
              Helping companies, business owners, and marketers design brands.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;