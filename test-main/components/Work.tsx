import React from 'react';
import { SectionId, Project } from '../types';
import { PROJECTS } from '../constants';

const ProjectCard: React.FC<{ project: Project, index: number }> = ({ project, index }) => {
  return (
    <div className="group border-t border-neutral-200 py-10 md:py-12 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 transition-colors hover:bg-neutral-50">
      <div className="md:col-span-1 text-xs font-mono text-neutral-400 pt-1">
        {project.id}
      </div>
      
      <div className="md:col-span-5">
        <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-2 group-hover:translate-x-2 transition-transform duration-500">
          {project.title}
        </h3>
        <p className="text-xs text-neutral-500 uppercase tracking-wider mb-4">{project.industry}</p>
        <p className="text-neutral-600 text-sm leading-relaxed max-w-sm">
          {project.description}
        </p>
      </div>

      <div className="md:col-span-6 relative overflow-hidden bg-neutral-100 aspect-[4/3] md:aspect-[16/9]">
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out transform group-hover:scale-105"
        />
      </div>
    </div>
  );
};

const Work: React.FC = () => {
  return (
    <section id={SectionId.WORK} className="w-full px-6 md:px-12 py-16 md:py-24 bg-white">
      <div className="flex justify-between items-baseline mb-10 md:mb-12">
        <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-900">Selected Works</h2>
        <span className="text-xs text-neutral-400">(2022 — 2024)</span>
      </div>

      <div className="flex flex-col">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
      
      <div className="border-t border-neutral-200" />
    </section>
  );
};

export default Work;