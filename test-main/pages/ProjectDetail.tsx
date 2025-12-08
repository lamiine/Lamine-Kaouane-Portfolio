import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PROJECTS } from '../constants';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { Project } from '../types';

type Tab = 'specs' | 'case' | 'process' | 'gallery';

// --- Sub-Components ---

const SpecificationsView: React.FC<{ project: Project }> = ({ project }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 animate-fade-in">
    {/* Left: Empty/Structural */}
    <div className="hidden md:block border-r border-neutral-200/50 min-h-[200px]">
      <div className="sticky top-32">
        <span className="text-[10px] font-mono text-neutral-300 uppercase tracking-widest">
          // SYSTEM_SPECS
        </span>
      </div>
    </div>

    {/* Right: Tag Clouds */}
    <div className="space-y-12">
      {/* Services - Soft Blue */}
      <div>
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-4">Services</h3>
        <div className="flex flex-wrap gap-2">
          {project.services?.map((s, i) => (
            <span key={i} className="px-3 py-1.5 bg-[#4C6BFF]/10 text-[#4C6BFF] text-xs font-medium tracking-wide">
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Technologies - White w/ Border */}
      <div>
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-4">Technologies</h3>
        <div className="flex flex-wrap gap-2">
          {project.technologies?.map((t, i) => (
            <span key={i} className="px-3 py-1.5 bg-white border border-neutral-200 text-neutral-700 text-xs font-mono">
              {t}
            </span>
          )) || <span className="text-neutral-400 text-xs">Proprietary Stack</span>}
        </div>
      </div>

      {/* Methodologies - Solid Black */}
      <div>
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-4">Methodologies</h3>
        <div className="flex flex-wrap gap-2">
          {project.methodologies?.map((m, i) => (
            <span key={i} className="px-3 py-1.5 bg-neutral-900 text-white text-xs font-bold tracking-wide uppercase">
              {m}
            </span>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const CaseStudyView: React.FC<{ project: Project }> = ({ project }) => (
  <div className="grid grid-cols-1 md:grid-cols-12 gap-12 animate-fade-in">
    {/* Narrative Column (7 cols) */}
    <div className="md:col-span-7 space-y-16">
      <div className="group">
        <h3 className="text-sm font-bold uppercase tracking-widest text-neutral-900 mb-6 group-hover:text-[#4C6BFF] transition-colors">01. The Challenge</h3>
        <p className="text-lg md:text-xl font-light leading-relaxed text-neutral-700">
          {project.challenge || "Confidential project brief. Focus was on operational efficiency and system scalability."}
        </p>
      </div>
      
      <div className="group">
        <h3 className="text-sm font-bold uppercase tracking-widest text-neutral-900 mb-6 group-hover:text-[#4C6BFF] transition-colors">02. The Solution</h3>
        <p className="text-lg md:text-xl font-light leading-relaxed text-neutral-700">
          {project.solution || "Implemented a modular architecture pattern ensuring long-term maintainability and performance."}
        </p>
      </div>

      {project.link && (
        <div className="pt-8 border-t border-neutral-200">
          <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-widest hover:gap-6 transition-all text-neutral-900">
            View Live Project <ArrowRight size={14} />
          </a>
        </div>
      )}
    </div>

    {/* Key Metrics Sidebar (5 cols) */}
    <div className="md:col-span-5 relative">
      <div className="sticky top-32 bg-neutral-100 p-8 border border-neutral-200">
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-8">Key Metrics</h3>
        <div className="space-y-8">
          {project.metrics?.map((metric, i) => (
            <div key={i} className="border-b border-neutral-300 pb-4 last:border-0">
              <div className="text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 mb-1">
                {metric.value}
              </div>
              <div className="text-xs font-mono text-neutral-500 uppercase tracking-wider">
                {metric.label}
              </div>
            </div>
          )) || <div className="text-sm text-neutral-400">Data compilation in progress.</div>}
        </div>
      </div>
    </div>
  </div>
);

const ProcessView: React.FC<{ project: Project }> = ({ project }) => (
  <div className="w-full py-12 animate-fade-in">
    <div className="relative">
      {/* Connection Line (Desktop) */}
      <div className="hidden md:block absolute top-6 left-0 w-full h-[1px] bg-neutral-200 -z-10" />
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
        {project.process?.map((step, idx) => (
          <div key={idx} className="group relative bg-white md:bg-transparent pt-0 md:pt-0 p-6 md:p-0 border md:border-0 border-neutral-100">
            {/* Node Point */}
            <div className="hidden md:flex w-12 h-12 bg-white border border-neutral-200 items-center justify-center text-xs font-mono text-neutral-400 mb-8 group-hover:bg-neutral-900 group-hover:text-white group-hover:border-neutral-900 transition-colors duration-300">
              {step.step}
            </div>
            
            {/* Mobile Label */}
            <div className="md:hidden text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-2">
              Step {step.step}
            </div>

            <h3 className="text-lg font-bold mb-3 group-hover:text-[#4C6BFF] transition-colors">
              {step.description}
            </h3>
            <p className="text-sm text-neutral-500 leading-relaxed">
              Phase {idx + 1} execution and validation.
            </p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const GalleryView: React.FC<{ images: string[] }> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const handleTouchStart = (e: React.TouchEvent) => setTouchStart(e.targetTouches[0].clientX);
  const handleTouchMove = (e: React.TouchEvent) => setTouchEnd(e.targetTouches[0].clientX);
  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > 75) nextSlide();
    if (distance < -75) prevSlide();
    setTouchStart(0);
    setTouchEnd(0);
  };

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  if (!images || images.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 border border-dashed border-neutral-300 bg-neutral-50">
        <span className="text-xs font-mono text-neutral-400">NO_VISUAL_DATA</span>
      </div>
    );
  }

  return (
    <div className="w-full animate-fade-in">
      <div className="relative overflow-hidden aspect-video bg-neutral-100 border border-neutral-200 group">
        {/* Carousel Track */}
        <div 
          className="flex transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] h-full"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {images.map((img, idx) => (
            <div key={idx} className="min-w-full h-full relative">
              <img 
                src={img} 
                alt={`Figure ${idx + 1}`} 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          ))}
        </div>

        {/* Controls */}
        <button 
          onClick={prevSlide} 
          className="absolute left-0 top-0 h-full px-4 hover:bg-black/5 transition-colors opacity-0 group-hover:opacity-100 md:flex items-center hidden"
        >
          <ArrowLeft className="text-white drop-shadow-md" />
        </button>
        <button 
          onClick={nextSlide} 
          className="absolute right-0 top-0 h-full px-4 hover:bg-black/5 transition-colors opacity-0 group-hover:opacity-100 md:flex items-center hidden"
        >
          <ArrowRight className="text-white drop-shadow-md" />
        </button>
        
        {/* Figure Label */}
        <div className="absolute bottom-0 left-0 bg-white px-4 py-2 border-t border-r border-neutral-200 text-[10px] font-mono font-medium text-neutral-600">
          FIG. {String(currentIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
        </div>
      </div>

      <div className="mt-4 flex justify-between items-center border-t border-neutral-200 pt-4">
        <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Visual Documentation</span>
        <div className="flex gap-2">
          {images.map((_, idx) => (
            <button 
              key={idx} 
              onClick={() => setCurrentIndex(idx)}
              className={`w-1.5 h-1.5 rounded-full transition-colors ${idx === currentIndex ? 'bg-neutral-900' : 'bg-neutral-300'}`} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};

// --- Main Page Component ---

const ProjectDetail: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('specs');
  
  const projectIndex = PROJECTS.findIndex(p => p.slug === slug);
  const project = PROJECTS[projectIndex];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveTab('specs');
  }, [slug]);

  if (!project) return <div className="pt-40 px-12 text-center font-mono">ERR_PROJECT_NOT_FOUND</div>;

  return (
    <div className="w-full min-h-screen flex flex-col bg-white">
      
      {/* 1. Context Bar */}
      <div className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-neutral-100 px-6 md:px-12 py-3 flex justify-between items-center">
        <Link to="/portfolio" className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 hover:text-neutral-900 flex items-center gap-2">
          <ArrowLeft size={12} /> Back to Index
        </Link>
        <span className="text-[10px] font-mono text-neutral-400">ID: {project.id}</span>
      </div>

      {/* 2. Hero Section */}
      <div className="w-full px-6 md:px-12 pt-16 pb-16">
        {/* Metadata Grid (Above Title) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 border-b border-neutral-100 pb-8 mb-12">
          <div>
            <span className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-1">Client</span>
            <span className="block text-sm font-bold text-neutral-900 uppercase tracking-wide">{project.client || 'N/A'}</span>
          </div>
          <div>
            <span className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-1">Year</span>
            <span className="block text-sm font-bold text-neutral-900 uppercase tracking-wide">{project.year}</span>
          </div>
          <div>
            <span className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-1">Industry</span>
            <span className="block text-sm font-bold text-neutral-900 uppercase tracking-wide">{project.industry}</span>
          </div>
          <div>
            <span className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-1">Status</span>
            <span className={`inline-flex items-center px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider border ${
              project.status === 'Finished' ? 'bg-neutral-50 border-neutral-200 text-neutral-900' : 'bg-neutral-50 border-neutral-200 text-neutral-400'
            }`}>
              {project.status}
            </span>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-neutral-900 leading-[0.9] md:-ml-1">
          {project.title.toUpperCase()}
        </h1>
      </div>

      {/* 3. Sticky Tab Navigation */}
      <div className="sticky top-[50px] z-30 bg-white border-b border-neutral-200 px-6 md:px-12 transition-all duration-300">
        <div className="flex overflow-x-auto no-scrollbar gap-8 md:gap-12">
          {[
            { id: 'specs', label: 'Specifications' },
            { id: 'case', label: 'Case Study' },
            { id: 'process', label: 'Process' },
            { id: 'gallery', label: 'Gallery' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={`py-4 text-xs font-bold uppercase tracking-widest whitespace-nowrap relative transition-colors ${
                activeTab === tab.id ? 'text-[#4C6BFF]' : 'text-neutral-400 hover:text-neutral-900'
              }`}
            >
              {tab.label}
              <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#4C6BFF] transform transition-transform duration-300 ${
                activeTab === tab.id ? 'scale-x-100' : 'scale-x-0'
              }`} />
            </button>
          ))}
        </div>
      </div>

      {/* 4. Dynamic Content Panel */}
      <div className="w-full flex-grow px-6 md:px-12 py-16 md:py-24 bg-neutral-50 min-h-[60vh]">
        <div className="max-w-[1240px] mx-auto">
          {activeTab === 'specs' && <SpecificationsView project={project} />}
          {activeTab === 'case' && <CaseStudyView project={project} />}
          {activeTab === 'process' && <ProcessView project={project} />}
          {activeTab === 'gallery' && <GalleryView images={project.images || []} />}
        </div>
      </div>

      {/* 5. Footer Navigation */}
      <Link 
        to={`/portfolio/${nextProject.slug}`}
        className="w-full bg-neutral-900 text-white py-24 px-6 flex flex-col items-center justify-center text-center group hover:bg-black transition-colors cursor-pointer"
      >
        <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 mb-4">Next Project_0{nextProject.id}</span>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter group-hover:scale-105 transition-transform duration-500">
          {nextProject.title.toUpperCase()}
        </h2>
      </Link>

    </div>
  );
};

export default ProjectDetail;