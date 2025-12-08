import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';
import { ArrowUpRight } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <div className="w-full pt-20 pb-16 px-6 md:px-12">
      <div className="mb-12">
        <h1 className="text-[8vw] leading-[0.85] font-bold tracking-tighter text-neutral-900 mb-6">
          SERVICES
        </h1>
        <p className="text-lg md:text-xl font-light max-w-2xl text-neutral-600">
          Specialized technical and creative services tailored for ambitious brands and scalable products.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12 border-t border-neutral-900 pt-12">
        {SERVICES.map((service, index) => (
          <Link 
            to={`/services/${service.id}`} 
            key={service.id} 
            className="group flex flex-col justify-between h-full hover:bg-neutral-50 p-4 -ml-4 rounded-sm transition-colors"
          >
            <div className="w-full">
              <div className="text-xs font-mono text-neutral-400 mb-4 border-b border-neutral-100 pb-2">
                0{index + 1}
              </div>
              <h2 className="text-xl md:text-2xl font-semibold mb-3 group-hover:translate-x-1 transition-transform duration-300">
                {service.title}
              </h2>
              <p className="text-neutral-600 text-sm leading-relaxed mb-6">
                {service.fullDescription}
              </p>
            </div>
            
            <div className="pt-4 border-t border-neutral-100 mt-auto w-full">
              <div className="flex flex-wrap gap-2 mb-4">
                {service.features.slice(0,3).map(feature => (
                  <span key={feature} className="px-2 py-0.5 bg-neutral-100 text-[9px] uppercase tracking-wider text-neutral-600">
                    {feature}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-end">
                <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 group-hover:text-neutral-900 transition-colors">View Details</span>
                <ArrowUpRight className="w-4 h-4 text-neutral-300 group-hover:text-neutral-900 transition-colors" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Services;