import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUpRight, Send, CheckCircle } from 'lucide-react';
import { SERVICES } from '../constants';

const ContactPage: React.FC = () => {
  const location = useLocation();
  const fromPricing = location.state?.fromPricing || new URLSearchParams(location.search).get('from') === 'pricing';
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    companySize: '',
    service: '',
    budget: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (fromPricing) {
      setFormData(prev => ({
        ...prev,
        message: "I'm interested in discussing pricing for my project."
      }));
    }
  }, [fromPricing]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mailtoLink = `mailto:lamine.kaou@gmail.com?subject=Project Inquiry from ${formData.name}${formData.company ? ` - ${formData.company}` : ''}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone || 'N/A'}\nCompany: ${formData.company || 'N/A'}\nCompany Size: ${formData.companySize || 'N/A'}\nService: ${formData.service || 'N/A'}\nBudget: ${formData.budget || 'N/A'}\n\nMessage:\n${formData.message}`
    )}`;
    
    window.location.href = mailtoLink;
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const companySizes = [
    'Solo / Freelancer',
    'Startup (1-10 employees)',
    'Small Business (11-50)',
    'Mid-size (51-200)',
    'Enterprise (200+)'
  ];

  const budgetRanges = [
    'Under $500',
    '$500 - $1,000',
    '$1,000 - $2,500',
    '$2,500 - $5,000',
    '$5,000 - $10,000',
    '$10,000+'
  ];

  if (isSubmitted) {
    return (
      <div className="w-full pt-20 pb-16 px-6 md:px-12 min-h-[60vh] flex items-center justify-center">
        <div className="text-center max-w-md">
          <CheckCircle size={64} className="mx-auto mb-6 text-green-600" />
          <h2 className="text-3xl font-bold tracking-tight mb-4">Message Sent!</h2>
          <p className="text-neutral-600 mb-8">
            Thank you for reaching out. I'll get back to you within 24-48 hours.
          </p>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="px-8 py-4 bg-neutral-900 text-white font-bold uppercase tracking-widest text-xs hover:bg-neutral-800 transition-colors"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full pt-20 pb-16 px-6 md:px-12">
      {fromPricing && (
        <div className="mb-8 p-4 bg-amber-50 border border-amber-200 rounded">
          <p className="text-amber-800 text-sm">
            Looking for a quote? Fill out the form below with your project details and I'll get back to you with pricing information.
          </p>
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        
        <div className="md:col-span-7">
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">
             {fromPricing ? 'GET A QUOTE' : 'CONTACT'}
           </h1>
           <p className="text-lg text-neutral-600 mb-8 max-w-md leading-relaxed">
             {fromPricing 
               ? "Tell me about your project and I'll provide a detailed quote tailored to your needs and budget."
               : "Whether you have a specific project in mind or just want to explore possibilities, I'm always open to a conversation."
             }
           </p>
           <form onSubmit={handleSubmit} className="space-y-6 bg-neutral-50 p-8 border border-neutral-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 text-neutral-500">Name *</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full border border-neutral-200 px-4 py-3 bg-white text-lg focus:border-neutral-900 focus:outline-none transition-colors placeholder:text-neutral-400" 
                    placeholder="Your name" 
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 text-neutral-500">Email *</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full border border-neutral-200 px-4 py-3 bg-white text-lg focus:border-neutral-900 focus:outline-none transition-colors placeholder:text-neutral-400" 
                    placeholder="your@email.com" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 text-neutral-500">Phone Number</label>
                <input 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full border border-neutral-200 px-4 py-3 bg-white text-lg focus:border-neutral-900 focus:outline-none transition-colors placeholder:text-neutral-400" 
                  placeholder="+1 234 567 8900" 
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 text-neutral-500">Company</label>
                  <input 
                    type="text" 
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full border border-neutral-200 px-4 py-3 bg-white text-lg focus:border-neutral-900 focus:outline-none transition-colors placeholder:text-neutral-400" 
                    placeholder="Company name" 
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 text-neutral-500">Company Size</label>
                  <select 
                    name="companySize"
                    value={formData.companySize}
                    onChange={handleChange}
                    className="w-full border border-neutral-200 px-4 py-3 bg-white text-lg focus:border-neutral-900 focus:outline-none transition-colors text-neutral-900"
                  >
                    <option value="">Select size</option>
                    {companySizes.map(size => (
                      <option key={size} value={size}>{size}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 text-neutral-500">Service Needed</label>
                  <select 
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full border border-neutral-200 px-4 py-3 bg-white text-lg focus:border-neutral-900 focus:outline-none transition-colors text-neutral-900"
                  >
                    <option value="">Select service</option>
                    {SERVICES.map(service => (
                      <option key={service.id} value={service.title}>{service.title}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 text-neutral-500">Budget Range</label>
                  <select 
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full border border-neutral-200 px-4 py-3 bg-white text-lg focus:border-neutral-900 focus:outline-none transition-colors text-neutral-900"
                  >
                    <option value="">Select budget</option>
                    {budgetRanges.map(range => (
                      <option key={range} value={range}>{range}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 text-neutral-500">Project Details *</label>
                <textarea 
                  rows={4} 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full border border-neutral-200 px-4 py-3 bg-white text-lg focus:border-neutral-900 focus:outline-none transition-colors placeholder:text-neutral-400 resize-none" 
                  placeholder="Tell me about your project, goals, and timeline..." 
                />
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto px-8 py-4 bg-neutral-900 text-white font-bold uppercase tracking-widest text-xs hover:bg-neutral-800 transition-colors mt-2 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    Sending...
                  </>
                ) : (
                  <>
                    {fromPricing ? 'Request Quote' : 'Send Message'}
                    <Send size={14} />
                  </>
                )}
              </button>
           </form>
        </div>

        <div className="md:col-span-4 md:col-start-9">
          <div className="sticky top-24 space-y-8 p-6 bg-neutral-900 text-white">
            <h3 className="text-lg font-bold tracking-tight mb-6">Get in Touch</h3>
            
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest mb-2 text-neutral-400">Email</p>
              <a href="mailto:lamine.kaou@gmail.com" className="text-base hover:text-neutral-300 transition-colors">
                lamine.kaou@gmail.com
              </a>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest mb-2 text-neutral-400">WhatsApp</p>
              <a href="https://wa.me/213770333726" className="text-base hover:text-neutral-300 transition-colors">
                +213 770 333 726
              </a>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest mb-2 text-neutral-400">LinkedIn</p>
              <a href="https://www.linkedin.com/in/lamiine/" target="_blank" rel="noreferrer" className="group flex items-center gap-2 text-base hover:text-neutral-300 transition-colors">
                @lamiine
                <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>

            <div className="pt-6 border-t border-white/10">
              <p className="text-[10px] font-bold uppercase tracking-widest mb-2 text-neutral-400">Location</p>
              <p className="text-base">Algiers, Algeria</p>
              <p className="text-sm text-neutral-400 mt-1">Available Worldwide</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ContactPage;