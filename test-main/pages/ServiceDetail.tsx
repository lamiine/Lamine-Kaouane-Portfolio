import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { SERVICES, PROJECTS } from '../constants';
import { ArrowLeft } from 'lucide-react';

const ServiceDetail: React.FC = () => {
  const { id } = useParams();
  const service = SERVICES.find(s => s.id === id);

  if (!service) return <div className="pt-40 px-12">Service not found</div>;

  // Filter projects related to this service (mock logic: just match random ones for now or add category logic)
  const relatedProjects = PROJECTS.slice(0, 2); 

  return (
    <div className="w-full pt-24 pb-24 px-6 md:px-12">
      <Link to="/services" className="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-neutral-900 mb-8">
        <ArrowLeft size={16} /> Back to Services
      </Link>

      <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-neutral-900 mb-8 max-w-4xl">
        {service.title}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-24">
        <div className="md:col-span-8">
          <p className="text-xl md:text-2xl leading-relaxed font-light text-neutral-800">
            {service.fullDescription}
          </p>
          <div className="mt-12">
             <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Deliverables</h3>
             <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {service.features.map(feature => (
                 <li key={feature} className="flex items-center gap-3 text-neutral-600 border-b border-neutral-100 pb-3">
                   <span className="w-1.5 h-1.5 bg-neutral-900 rounded-full" />
                   {feature}
                 </li>
               ))}
             </ul>
          </div>
        </div>
        <div className="md:col-span-4 bg-neutral-50 p-8 h-fit">
          <h3 className="text-sm font-bold uppercase tracking-widest mb-4">Why this matters</h3>
          <p className="text-neutral-600 text-sm leading-relaxed">
            In a saturated digital landscape, {service.title.toLowerCase()} is crucial for distinguishing your brand and ensuring operational efficiency. 
          </p>
          <Link to="/contact" className="mt-8 inline-block w-full py-3 bg-neutral-900 text-white text-center text-sm font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors">
            Inquire Now
          </Link>
        </div>
      </div>

      <div className="border-t border-neutral-200 pt-16">
        <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-900 mb-8">Related Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {relatedProjects.map(project => (
             <Link to={`/portfolio/${project.slug}`} key={project.id} className="group block">
                <div className="aspect-video bg-neutral-100 overflow-hidden mb-4">
                   <img src={project.image} alt={project.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                </div>
                <h3 className="text-xl font-medium">{project.title}</h3>
                <p className="text-sm text-neutral-500">{project.category}</p>
             </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;