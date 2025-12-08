import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS, SERVICES } from '../constants';
import { X, SlidersHorizontal, Search } from 'lucide-react';

const Portfolio: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const years = useMemo(() => Array.from(new Set(PROJECTS.map(p => p.year))).filter(Boolean).sort((a, b) => Number(b) - Number(a)), []);
  const categories = useMemo(() => Array.from(new Set(PROJECTS.map(p => p.category))).filter(Boolean).sort(), []);
  const industries = useMemo(() => Array.from(new Set(PROJECTS.map(p => p.industry).filter(Boolean))).sort() as string[], []);
  const statuses = ['Finished', 'Coming Soon'];

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter(project => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (!project.title.toLowerCase().includes(q) && !project.description.toLowerCase().includes(q)) return false;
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

  const FilterBtn = ({ label, options, selected, onSelect }: { label: string; options: string[]; selected: string | null; onSelect: (v: string | null) => void }) => (
    <div className="flex flex-col gap-2">
      <span className="text-[9px] font-bold uppercase tracking-widest text-neutral-400">{label}</span>
      <div className="flex flex-col gap-1">
        {options.map(opt => (
          <button
            key={opt}
            onClick={() => onSelect(selected === opt ? null : opt)}
            className={`text-[10px] uppercase tracking-wider text-left transition-colors ${selected === opt ? 'text-neutral-900 font-medium' : 'text-neutral-500 hover:text-neutral-800'}`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="w-full pt-20 pb-20 px-6 md:px-12">
      <div className="flex items-end justify-between mb-4">
        <h1 className="text-[9vw] leading-[0.85] font-bold tracking-tighter text-neutral-900">PORTFOLIO</h1>
        <span className="text-[10px] font-mono text-neutral-400">{filteredProjects.length}</span>
      </div>
      
      <div className="border-y border-neutral-200 py-2.5 mb-4 flex items-center justify-end gap-4">
        <div className="relative w-48">
          <input 
            type="text" 
            placeholder="Search..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent border-b border-neutral-200 focus:border-neutral-400 pb-1.5 text-xs focus:outline-none placeholder:text-neutral-400 placeholder:uppercase placeholder:text-[9px] placeholder:tracking-widest pr-5 transition-colors"
          />
          <Search size={12} className="absolute right-0 top-1/2 -translate-y-1/2 text-neutral-400 -mt-0.5" />
        </div>

        <button 
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest transition-colors ${showFilters ? 'text-neutral-900' : 'text-neutral-500 hover:text-neutral-900'}`}
        >
          <SlidersHorizontal size={10} />
          Filter
        </button>

        {hasActiveFilters && (
          <button onClick={clearFilters} className="text-[9px] font-bold uppercase tracking-widest text-red-500 hover:text-red-700 transition-colors">
            <X size={10} />
          </button>
        )}
      </div>

      <div className={`overflow-hidden transition-all duration-300 ${showFilters ? 'max-h-[400px] opacity-100 mb-8' : 'max-h-0 opacity-0'}`}>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 py-4 border-b border-neutral-100">
          <FilterBtn label="Year" options={years} selected={selectedYear} onSelect={setSelectedYear} />
          <FilterBtn label="Category" options={categories} selected={selectedCategory} onSelect={setSelectedCategory} />
          <FilterBtn label="Industry" options={industries} selected={selectedIndustry} onSelect={setSelectedIndustry} />
          <FilterBtn label="Status" options={statuses} selected={selectedStatus} onSelect={setSelectedStatus} />
          <FilterBtn label="Service" options={SERVICES.map(s => s.title)} selected={selectedService} onSelect={setSelectedService} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 min-h-[40vh]">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <Link to={`/portfolio/${project.slug}`} key={project.id} className="group">
              <div className="overflow-hidden aspect-[4/3] bg-neutral-100 mb-3 relative">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                {project.status === 'Coming Soon' && (
                  <div className="absolute inset-0 bg-neutral-900/10 flex items-center justify-center backdrop-blur-[1px]">
                    <span className="bg-white/90 text-neutral-900 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest">Coming Soon</span>
                  </div>
                )}
              </div>
              <div className="flex justify-between items-baseline border-t border-neutral-200 pt-2">
                <div>
                  <h3 className="text-sm font-medium group-hover:text-neutral-500 transition-colors">{project.title}</h3>
                  <p className="text-[9px] text-neutral-400 uppercase tracking-wider">{project.category}</p>
                </div>
                <span className="text-[9px] font-mono text-neutral-400">{project.year}</span>
              </div>
            </Link>
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-neutral-400 text-xs">No projects found.</div>
        )}
      </div>
    </div>
  );
};

export default Portfolio;
