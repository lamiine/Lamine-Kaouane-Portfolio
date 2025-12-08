import React from 'react';
import { SectionId } from '../types';
import { BIO } from '../constants';

const About: React.FC = () => {
  return (
    <section id={SectionId.ABOUT} className="w-full px-6 md:px-12 py-24 md:py-32 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-3">
           <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-900">Profile</h2>
        </div>
        
        <div className="md:col-span-9">
          <div className="text-3xl md:text-5xl font-light leading-tight text-neutral-900 mb-16 indent-12 md:indent-24">
            {BIO}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-neutral-200 pt-12">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Core Capabilities</h3>
              <ul className="space-y-3 text-neutral-600">
                <li>Design Systems Architecture</li>
                <li>React & TypeScript Engineering</li>
                <li>WebGL & Creative Coding</li>
                <li>UI/UX Strategy</li>
                <li>Performance Optimization</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Select Clients</h3>
              <ul className="space-y-3 text-neutral-600">
                <li>Google (Contract)</li>
                <li>Credit Suisse</li>
                <li>Vitra</li>
                <li>Monocle Magazine</li>
                <li>Teenage Engineering</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;