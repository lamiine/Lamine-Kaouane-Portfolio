import React from 'react';
import Hero from '../components/Hero';
import { Link } from 'react-router-dom';
import { PROJECTS, SERVICES } from '../constants';
import { ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  // Show 3 projects to fit the 3-column grid perfectly
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <div className="w-full">
      <Hero />
      
      {/* Services Preview - Dark Theme */}
      <section className="px-6 md:px-12 py-24 bg-neutral-900 text-white">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
             <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-500 mb-4">What I Do</h2>
          </div>
          <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
             {SERVICES.map(service => (
               <div key={service.id} className="group flex flex-col items-start">
                 <h3 className="text-xl md:text-2xl font-medium mb-3 text-white">{service.title}</h3>
                 <p className="text-neutral-400 leading-relaxed mb-6 text-sm">{service.shortDescription}</p>
                 <Link to={`/services/${service.id}`} className="text-xs font-bold uppercase tracking-widest border-b border-neutral-700 pb-1 hover:border-white transition-colors text-neutral-300 hover:text-white">
                   View Service
                 </Link>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Work Preview (Selected Work) */}
      <section className="px-6 md:px-12 py-20 bg-neutral-50">
         <div className="flex justify-between items-end mb-10">
            <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-900">Selected Work</h2>
            <Link to="/portfolio" className="text-sm font-medium flex items-center gap-2 hover:gap-4 transition-all">
              View All <ArrowRight size={16} />
            </Link>
         </div>
         
         {/* 3 Columns Layout */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {featuredProjects.map(project => (
              <Link to={`/portfolio/${project.slug}`} key={project.id} className="group block">
                 <div className="aspect-[4/3] overflow-hidden bg-neutral-200 mb-4">
                   <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                 </div>
                 <h3 className="text-lg font-medium">{project.title}</h3>
                 <p className="text-xs text-neutral-500 uppercase tracking-wider mt-1">{project.category}</p>
              </Link>
            ))}
         </div>
      </section>

      {/* About Preview */}
      <section className="px-6 md:px-12 py-24 flex flex-col items-center text-center">
         <p className="text-2xl md:text-4xl font-light leading-tight max-w-3xl mb-8">
           "Design is not just what it looks like and feels like. Design is how it works."
         </p>
         <Link to="/about" className="px-8 py-3 border border-neutral-200 hover:bg-neutral-900 hover:text-white transition-colors uppercase tracking-widest text-xs font-bold">
            About Me
         </Link>
      </section>
    </div>
  );
};

export default Home;