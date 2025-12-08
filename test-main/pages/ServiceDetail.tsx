import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { SERVICES, PROJECTS } from '../constants';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const ServiceDetail: React.FC = () => {
  const { id } = useParams();
  const service = SERVICES.find(s => s.id === id);

  if (!service) return <div className="pt-40 px-12">Service not found</div>;

  const relatedProjects = PROJECTS.slice(0, 2); 

  return (
    <div className="w-full pt-16 pb-12 px-6 md:px-12">
      <Link to="/services" className="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-neutral-900 mb-4">
        <ArrowLeft size={16} /> Back to Services
      </Link>

      <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 mb-4 max-w-4xl">
        {service.title}
      </h1>

      <p className="text-lg md:text-xl leading-relaxed font-light text-neutral-800 max-w-3xl mb-8">
        {service.fullDescription}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest mb-1">Deliverables</h3>
          <p className="text-xs text-neutral-400 mb-3">*depending on the product/package you take</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {service.features.map(feature => (
              <li key={feature} className="flex items-center gap-2 text-neutral-600 border-b border-neutral-100 pb-2 text-sm">
                <span className="w-1.5 h-1.5 bg-neutral-900 rounded-full" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="bg-neutral-50 p-5 h-fit">
          <h3 className="text-sm font-bold uppercase tracking-widest mb-2">Why this matters</h3>
          <p className="text-neutral-600 text-sm leading-relaxed">
            In a saturated digital landscape, {service.title.toLowerCase()} is crucial for distinguishing your brand and ensuring operational efficiency. 
          </p>
          <Link to="/contact" className="mt-4 inline-block w-full py-3 bg-neutral-900 text-white text-center text-sm font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors">
            Inquire Now
          </Link>
        </div>
      </div>

      <div className="border-t border-neutral-200 pt-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-900">Related Projects</h2>
          <Link to="/portfolio" className="text-xs font-bold uppercase tracking-widest text-neutral-500 hover:text-neutral-900 flex items-center gap-2 transition-colors">
            Show More <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {relatedProjects.map(project => (
             <Link to={`/portfolio/${project.slug}`} key={project.id} className="group block">
                <div className="aspect-video bg-neutral-100 overflow-hidden mb-2">
                   <img src={project.image} alt={project.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                </div>
                <h3 className="text-lg font-medium">{project.title}</h3>
                <p className="text-sm text-neutral-500">{project.category}</p>
             </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
