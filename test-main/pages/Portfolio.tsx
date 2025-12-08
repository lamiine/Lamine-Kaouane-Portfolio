import React from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../constants';

const Portfolio: React.FC = () => {
  return (
    <div className="w-full pt-20 pb-20 px-6 md:px-12">
      <h1 className="text-[9vw] leading-[0.85] font-bold tracking-tighter text-neutral-900 mb-6">PORTFOLIO</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {PROJECTS.map((project) => (
          <Link to={`/portfolio/${project.slug}`} key={project.id} className="group">
            <div className="overflow-hidden aspect-[4/3] bg-neutral-100 mb-3">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="flex justify-between items-baseline border-t border-neutral-200 pt-2">
              <div>
                <h3 className="text-sm font-medium group-hover:text-neutral-500 transition-colors">{project.title}</h3>
                <p className="text-[9px] text-neutral-400 uppercase tracking-wider">{project.category}</p>
              </div>
              <span className="text-[9px] font-mono text-neutral-400">{project.year}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
