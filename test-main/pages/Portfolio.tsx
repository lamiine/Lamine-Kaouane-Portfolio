import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS, SERVICES } from '../constants';
import { X, SlidersHorizontal, ChevronDown, ChevronUp, Search } from 'lucide-react';

const Portfolio: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const years = useMemo(() => {
    const unique = Array.from(new Set(PROJECTS.map(p => p.year))).filter(Boolean);
    return unique.sort((a, b) => Number(b) - Number(a));
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(PROJECTS.map(p => p.category))).filter(Boolean);
    return unique.sort();
  }, []);

  const industries = useMemo(() => {
    const unique = Array.from(new Set(PROJECTS.map(p => p.industry).filter(Boolean)));
    return unique.sort() as string[];
  }, []);

  const statuses = ['Finished', 'Coming Soon'];

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter(project => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = project.title.toLowerCase().includes(query);
        const matchesDesc = project.description.toLowerCase().includes(query);
        if (!matchesTitle && !matchesDesc) return false;
      }
      
      if (selectedYear && project.year !== selectedYear) return false;
      if (selectedCategory && project.category !== selectedCategory) return false;
      if (selectedIndustry && project.industry !== selectedIndustry) return false;
      if (selectedStatus && project.status !== selectedStatus) return false;
      if (selectedService && !project.services?.includes(selectedService)) return false;
      
      return true;
    });
  }, [selectedYear, selectedCategory, selectedIndustry, selectedStatus, selectedService, searchQuery]);

  const clearFilters = () => {
    setSelectedYear(null);
    setSelectedCategory(null);
    setSelectedIndustry(null);
    setSelectedStatus(null);
    setSelectedService(null);
    setSearchQuery('');
  };

  const hasActiveFilters = selectedYear || selectedCategory || selectedIndustry || selectedStatus || selectedService || searchQuery;

  return (
    <div className="w-full pt-20 pb-24 px-6 md:px-12">
      <div className="flex items-end justify-between mb-6">
        <h1 className="text-[10vw] leading-[0.85] font-bold tracking-tighter text-neutral-900">
          PORTFOLIO
        </h1>
        <span className="text-xs font-mono text-neutral-400 pb-2">
          {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
        </span>
      </div>
      
      <div className="border-y border-neutral-200 py-3 mb-6 flex flex-col md:flex-row md:items-center justify-end gap-4 md:gap-6">
        <div className="relative w-full md:w-56">
          <input 
            type="text" 
            placeholder="Search..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent border-b border-neutral-200 focus:border-neutral-400 p-0 pb-2 text-sm focus:outline-none placeholder:text-neutral-400 placeholder:uppercase placeholder:text-[10px] placeholder:tracking-widest text-left pr-6 transition-colors"
          />
          <Search size={14} className="absolute right-0 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none -mt-1" />
        </div>

        <button 
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-neutral-500 hover:text-neutral-900 transition-colors"
        >
          <SlidersHorizontal size={12} />
          {showFilters ? 'Hide Filters' : 'Filters'}
          {showFilters ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
        </button>

        {hasActiveFilters && (
          <button 
            onClick={clearFilters}
            className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-red-500 hover:text-red-700 transition-colors"
          >
            <X size={10} /> Clear All
          </button>
        )}
      </div>

      <div className={`transition-all duration-500 ease-in-out overflow-hidden ${showFilters ? 'max-h-[600px] opacity-100 mb-12' : 'max-h-0 opacity-0 mb-0'}`}>
        <div className="py-6 border-b border-neutral-100">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 md:gap-8">
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Year</span>
              <div className="flex flex-col items-start gap-1.5">
                {years.map(year => (
                  <button
                    key={year}
                    onClick={() => setSelectedYear(selectedYear === year ? null : year)}
                    className={`text-[11px] font-medium uppercase tracking-wider transition-all text-left ${
                      selectedYear === year 
                        ? 'text-neutral-900 underline decoration-1 underline-offset-4' 
                        : 'text-neutral-500 hover:text-neutral-900'
                    }`}
                  >
                    {year}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Category</span>
              <div className="flex flex-col items-start gap-1.5">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                    className={`text-[11px] font-medium uppercase tracking-wider transition-all text-left ${
                      selectedCategory === cat
                        ? 'text-neutral-900 underline decoration-1 underline-offset-4' 
                        : 'text-neutral-500 hover:text-neutral-900'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Industry</span>
              <div className="flex flex-col items-start gap-1.5">
                {industries.map(ind => (
                  <button
                    key={ind}
                    onClick={() => setSelectedIndustry(selectedIndustry === ind ? null : ind)}
                    className={`text-[11px] font-medium uppercase tracking-wider transition-all text-left ${
                      selectedIndustry === ind
                        ? 'text-neutral-900 underline decoration-1 underline-offset-4' 
                        : 'text-neutral-500 hover:text-neutral-900'
                    }`}
                  >
                    {ind}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Status</span>
              <div className="flex flex-col items-start gap-1.5">
                {statuses.map(status => (
                  <button
                    key={status}
                    onClick={() => setSelectedStatus(selectedStatus === status ? null : status)}
                    className={`text-[11px] font-medium uppercase tracking-wider transition-all text-left ${
                      selectedStatus === status
                        ? 'text-neutral-900 underline decoration-1 underline-offset-4' 
                        : 'text-neutral-500 hover:text-neutral-900'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Service</span>
              <div className="flex flex-col items-start gap-1.5">
                {SERVICES.map(service => (
                  <button
                    key={service.id}
                    onClick={() => setSelectedService(selectedService === service.title ? null : service.title)}
                    className={`text-[11px] font-medium uppercase tracking-wider transition-all text-left ${
                      selectedService === service.title
                        ? 'text-neutral-900 underline decoration-1 underline-offset-4' 
                        : 'text-neutral-500 hover:text-neutral-900'
                    }`}
                  >
                    {service.title}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-5 gap-y-10 min-h-[40vh]">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <Link to={`/portfolio/${project.slug}`} key={project.id} className="group block">
              <div className="overflow-hidden aspect-[4/3] bg-neutral-100 mb-4 relative">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {project.status === 'Coming Soon' && (
                  <div className="absolute inset-0 bg-neutral-900/10 flex items-center justify-center backdrop-blur-[1px]">
                    <span className="bg-white/90 text-neutral-900 px-3 py-1 text-[10px] font-bold uppercase tracking-widest">Coming Soon</span>
                  </div>
                )}
              </div>
              <div className="flex justify-between items-baseline border-t border-neutral-200 pt-2.5">
                <div>
                  <h3 className="text-base md:text-lg font-medium group-hover:text-neutral-500 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[10px] text-neutral-400 uppercase tracking-wider mt-0.5">
                    {project.category}
                  </p>
                </div>
                <span className="text-[10px] font-mono text-neutral-400">{project.year}</span>
              </div>
            </Link>
          ))
        ) : (
          <div className="col-span-full py-16 text-center text-neutral-400 text-sm">
            No projects found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
};

export default Portfolio;
