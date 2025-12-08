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
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-[10px] uppercase tracking-widest mb-8">
          <div><span className="text-neutral-400">Client</span><br/><span className="font-bold text-neutral-900">{project.client || 'N/A'}</span></div>
          <div><span className="text-neutral-400">Industry</span><br/><span className="font-bold text-neutral-900">{project.industry}</span></div>
          <div><span className="text-neutral-400">Category</span><br/><span className="font-bold text-neutral-900">{project.category}</span></div>
          <div><span className="text-neutral-400">Status</span><br/><span className="font-bold text-neutral-900">{project.status}</span></div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-neutral-900 leading-[0.9] mb-12">
          {project.title.toUpperCase()}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-12">
            {images.length > 0 && (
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

            {(project.challenge || project.solution) && (
              <div className="space-y-8">
                {project.challenge && (
                  <div>
                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-3">Challenge</h3>
                    <p className="text-base md:text-lg text-neutral-700 leading-relaxed">{project.challenge}</p>
                  </div>
                )}
                {project.solution && (
                  <div>
                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-3">Solution</h3>
                    <p className="text-base md:text-lg text-neutral-700 leading-relaxed">{project.solution}</p>
                  </div>
                )}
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
                </div>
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
                    <p className="text-sm text-neutral-600 leading-relaxed">{process[activeStep]?.description}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-4 space-y-8">
            {project.services && project.services.length > 0 && (
              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-3">Services</h3>
                <div className="flex flex-wrap gap-2">
                  {project.services.map((s, i) => (
                    <span key={i} className="px-2 py-1 bg-neutral-100 text-[11px] font-medium">{s}</span>
                  ))}
                </div>
              </div>
            )}

            {project.technologies && project.technologies.length > 0 && (
              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-3">Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((t, i) => (
                    <span key={i} className="px-2 py-1 border border-neutral-200 text-[11px] font-mono">{t}</span>
                  ))}
                </div>
              </div>
            )}

            {project.methodologies && project.methodologies.length > 0 && (
              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-3">Approach</h3>
                <div className="flex flex-wrap gap-2">
                  {project.methodologies.map((m, i) => (
                    <span key={i} className="px-2 py-1 bg-neutral-900 text-white text-[11px] font-bold uppercase">{m}</span>
                  ))}
                </div>
              </div>
            )}

            {project.metrics && project.metrics.length > 0 && (
              <div className="bg-neutral-50 p-6 border border-neutral-200">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-4">Results</h3>
                <div className="space-y-4">
                  {project.metrics.map((metric, i) => (
                    <div key={i}>
                      <div className="text-2xl font-bold">{metric.value}</div>
                      <div className="text-[10px] text-neutral-500 uppercase">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {project.link && (
              <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest hover:gap-4 transition-all">
                View Live <ArrowRight size={12} />
              </a>
            )}
          </div>
        </div>
      </div>

      <Link 
        to={`/portfolio/${nextProject.slug}`}
        className="block w-full bg-neutral-900 text-white py-16 px-6 text-center group hover:bg-black transition-colors"
      >
        <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block mb-2">Next</span>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tighter">{nextProject.title.toUpperCase()}</h2>
      </Link>
    </div>
  );
};

export default ProjectDetail;
