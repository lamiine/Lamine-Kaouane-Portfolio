import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PROJECTS } from '../constants';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const ProjectDetail: React.FC = () => {
  const { slug } = useParams();
  const [currentImage, setCurrentImage] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  
  const projectIndex = PROJECTS.findIndex(p => p.slug === slug);
  const project = PROJECTS[projectIndex];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];
  const nextProject2 = PROJECTS[(projectIndex + 2) % PROJECTS.length];

  useEffect(() => {
    window.scrollTo(0, 0);
    setCurrentImage(0);
    setActiveStep(0);
  }, [slug]);

  if (!project) return <div className="pt-40 px-12 text-center font-mono">Project not found</div>;

  const images = project.images || [];
  const process = project.process || [];

  return (
    <div className="w-full min-h-screen bg-white">
      <div className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-neutral-100 px-6 md:px-12 py-3 flex justify-between items-center">
        <Link to="/portfolio" className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 hover:text-neutral-900 flex items-center gap-2">
          <ArrowLeft size={12} /> Back
        </Link>
        <span className="text-[10px] font-mono text-neutral-400">{project.year}</span>
      </div>

      <div className="px-6 md:px-12 pt-12 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-[10px] uppercase tracking-widest mb-8">
          {project.services && project.services.length > 0 && (
            <div><span className="text-neutral-400">Related Service</span><br/><span className="font-bold text-neutral-900">{project.services[0]}</span></div>
          )}
          <div><span className="text-neutral-400">Client</span><br/><span className="font-bold text-neutral-900">{project.client || 'N/A'}</span></div>
          <div><span className="text-neutral-400">Industry</span><br/><span className="font-bold text-neutral-900">{project.industry}</span></div>
          <div><span className="text-neutral-400">Category</span><br/><span className="font-bold text-neutral-900">{project.category}</span></div>
          <div><span className="text-neutral-400">Status</span><br/><span className="font-bold text-neutral-900">{project.status}</span></div>
        </div>

        <h1 className="text-3xl md:text-5xl font-bold tracking-tighter text-neutral-900 leading-[0.9] mb-8">
          {project.title.toUpperCase()}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-12">
            {project.description && (
              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-3">Mission</h3>
                <p className="text-base md:text-lg text-neutral-700 leading-relaxed">{project.description}</p>
              </div>
            )}

            {process.length > 0 && (
              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-4">Process</h3>
                <div className="flex gap-1 mb-6 border-b border-neutral-200">
                  {process.map((step, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveStep(idx)}
                      className={`px-4 py-3 text-[11px] font-bold uppercase tracking-wider transition-colors relative ${
                        activeStep === idx ? 'text-neutral-900' : 'text-neutral-400 hover:text-neutral-600'
                      }`}
                    >
                      <span className="font-mono mr-1">{step.step}</span> {step.title}
                      {activeStep === idx && (
                        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-neutral-900" />
                      )}
                    </button>
                  ))}
                  <button
                    onClick={() => setActiveStep(process.length)}
                    className={`px-4 py-3 text-[11px] font-bold uppercase tracking-wider transition-colors relative ${
                      activeStep === process.length ? 'text-neutral-900' : 'text-neutral-400 hover:text-neutral-600'
                    }`}
                  >
                    <span className="font-mono mr-1">{String(process.length + 1).padStart(2, '0')}</span> Gallery
                    {activeStep === process.length && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-neutral-900" />
                    )}
                  </button>
                </div>
                {activeStep < process.length ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {process[activeStep]?.image && (
                      <div className="aspect-[16/10] bg-neutral-100 overflow-hidden">
                        <img 
                          src={process[activeStep].image} 
                          alt={process[activeStep].title} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex flex-col justify-center">
                      <span className="text-[10px] font-mono text-neutral-400 mb-2">Step {process[activeStep]?.step}</span>
                      <h4 className="text-xl font-bold mb-3">{process[activeStep]?.title}</h4>
                      <p className="text-sm text-neutral-600 leading-relaxed mb-4">{process[activeStep]?.description}</p>
                      {process[activeStep]?.keywords && process[activeStep].keywords!.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {process[activeStep].keywords!.map((keyword, i) => (
                            <span key={i} className="px-2 py-1 bg-neutral-100 text-[10px] font-medium uppercase tracking-wide">{keyword}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="relative aspect-[16/10] bg-neutral-100 overflow-hidden group">
                    <div 
                      className="flex transition-transform duration-500 h-full"
                      style={{ transform: `translateX(-${currentImage * 100}%)` }}
                    >
                      {images.map((img, idx) => (
                        <img key={idx} src={img} alt={`${project.title} ${idx + 1}`} className="min-w-full h-full object-cover" />
                      ))}
                    </div>
                    {images.length > 1 && (
                      <>
                        <button onClick={() => setCurrentImage((currentImage - 1 + images.length) % images.length)} className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <ArrowLeft size={14} />
                        </button>
                        <button onClick={() => setCurrentImage((currentImage + 1) % images.length)} className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <ArrowRight size={14} />
                        </button>
                        <div className="absolute bottom-3 left-3 bg-white px-2 py-1 text-[10px] font-mono">{currentImage + 1} / {images.length}</div>
                      </>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-4 space-y-8">
            {project.metrics && project.metrics.length > 0 && (
              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-4">Results</h3>
                <div className="space-y-3">
                  {project.metrics.map((metric, idx) => (
                    <div key={idx} className="flex justify-between items-center border-b border-neutral-100 pb-2">
                      <span className="text-sm text-neutral-600">{metric.label}</span>
                      <span className="text-lg font-bold">{metric.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-neutral-900 py-8 px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          <Link 
            to={`/portfolio/${nextProject.slug}`}
            className="flex items-center gap-4 p-4 bg-neutral-800 hover:bg-neutral-700 transition-colors group"
          >
            <div className="w-20 h-14 bg-neutral-700 overflow-hidden flex-shrink-0">
              <img src={nextProject.image} alt={nextProject.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="text-left">
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block mb-1">Next</span>
              <h2 className="text-base md:text-lg font-bold tracking-tighter text-white">{nextProject.title.toUpperCase()}</h2>
            </div>
          </Link>
          <Link 
            to={`/portfolio/${nextProject2.slug}`}
            className="flex items-center gap-4 p-4 bg-neutral-800 hover:bg-neutral-700 transition-colors group"
          >
            <div className="w-20 h-14 bg-neutral-700 overflow-hidden flex-shrink-0">
              <img src={nextProject2.image} alt={nextProject2.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="text-left">
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block mb-1">Up Next</span>
              <h2 className="text-base md:text-lg font-bold tracking-tighter text-white">{nextProject2.title.toUpperCase()}</h2>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
