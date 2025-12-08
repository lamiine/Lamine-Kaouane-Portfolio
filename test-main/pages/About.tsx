import React, { useState } from 'react';
import { BIO, EXPERIENCE, EDUCATION, CERTIFICATIONS, EXPERTISE, LANGUAGES } from '../constants';

type TabId = 'profile' | 'experience' | 'education' | 'skills';

const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('profile');

  const tabs: { id: TabId; label: string }[] = [
    { id: 'profile', label: 'Profile' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' }
  ];

  return (
    <div className="w-full pt-20 pb-16 px-6 md:px-12 min-h-screen flex flex-col">
      {/* Header & Tabs */}
      <div className="mb-12 md:mb-16">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-10">
          ABOUT
        </h1>
        
        <div className="flex flex-wrap gap-8 md:gap-12 border-b border-neutral-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-4 text-xs font-bold uppercase tracking-widest transition-all duration-300 relative ${
                activeTab === tab.id 
                  ? 'text-neutral-900' 
                  : 'text-neutral-400 hover:text-neutral-600'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-neutral-900" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-grow animate-fade-in">
        
        {/* PROFILE TAB */}
        {activeTab === 'profile' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            <div className="md:col-span-4">
               <div className="aspect-[3/4] bg-neutral-200 w-full grayscale relative overflow-hidden">
                  <img src="https://picsum.photos/600/800?random=99" alt="Profile" className="w-full h-full object-cover" />
               </div>
            </div>
            
            <div className="md:col-span-8 flex flex-col">
              <div className="text-xl md:text-2xl font-light leading-tight text-neutral-900 mb-12 max-w-2xl">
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
        )}

        {/* EXPERIENCE TAB */}
        {activeTab === 'experience' && (
          <div className="max-w-4xl">
            <div className="space-y-0">
              {EXPERIENCE.map((job, index) => (
                <div key={index} className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 border-b border-neutral-100 py-6 md:py-8 first:pt-0 last:border-0 hover:bg-neutral-50 transition-colors -mx-4 px-4 rounded-sm">
                  <div className="md:col-span-4">
                    <span className="text-neutral-400 text-xs font-mono uppercase tracking-wider">{job.company}</span>
                  </div>
                  <div className="md:col-span-8">
                    <h3 className="text-xl md:text-2xl font-medium group-hover:text-neutral-700 transition-colors">{job.role}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EDUCATION TAB */}
        {activeTab === 'education' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
            {/* Education Column */}
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-8">Academic</h3>
              <ul className="space-y-8">
                {EDUCATION.map((edu, index) => (
                  <li key={index} className="border-l-2 border-neutral-900 pl-6 py-1">
                    <div className="text-lg md:text-xl font-bold leading-snug mb-1">{edu.degree}</div>
                    <div className="text-neutral-500 text-sm font-medium">{edu.institution}</div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Certifications Column */}
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-8">Certifications</h3>
              <ul className="space-y-4">
                {CERTIFICATIONS.map((cert, index) => (
                  <li key={index} className="bg-neutral-50 p-4 border border-neutral-100 text-sm font-medium text-neutral-800">
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* SKILLS TAB */}
        {activeTab === 'skills' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {EXPERTISE.map((area, index) => (
              <div key={index} className="border-t border-neutral-900 pt-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-neutral-900 mb-6">{area.category}</h3>
                <ul className="space-y-3">
                  {area.items.map((skill, i) => (
                    <li key={i} className="flex items-center gap-3 text-neutral-600 text-sm">
                      <span className="w-1.5 h-1.5 border border-neutral-300 bg-neutral-300 rounded-full" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default About;