import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <div className="w-full pt-20 pb-16 px-6 md:px-12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        
        <div className="md:col-span-5">
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">
             CONTACT
           </h1>
           <p className="text-lg text-neutral-600 mb-8 max-w-md leading-relaxed">
             Whether you have a specific project in mind or just want to explore possibilities, I'm always open to a conversation.
           </p>
           
           <div className="space-y-8">
             <div>
               <h3 className="text-xs font-bold uppercase tracking-widest mb-3">Email</h3>
               <a href="mailto:lamine.kaou@gmail.com" className="text-xl md:text-2xl hover:text-neutral-600 transition-colors border-b border-neutral-200 pb-1 hover:border-neutral-900">
                 lamine.kaou@gmail.com
               </a>
             </div>

             <div>
               <h3 className="text-xs font-bold uppercase tracking-widest mb-3">WhatsApp</h3>
               <a href="https://wa.me/213770333726" className="text-xl md:text-2xl hover:text-neutral-600 transition-colors border-b border-neutral-200 pb-1 hover:border-neutral-900">
                 +213 770 333 726
               </a>
             </div>

             <div>
               <h3 className="text-xs font-bold uppercase tracking-widest mb-3">LinkedIn</h3>
               <a href="https://www.linkedin.com/in/lamiine/" target="_blank" rel="noreferrer" className="group flex items-center gap-3 text-xl md:text-2xl hover:text-neutral-600 transition-colors">
                 @lamiine
                 <ArrowUpRight size={18} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
               </a>
             </div>
           </div>
        </div>

        <div className="md:col-span-6 md:col-start-7 pt-8 md:pt-24">
           <form className="space-y-6">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 text-neutral-500">Name</label>
                <input type="text" className="w-full border-b border-neutral-300 py-3 bg-transparent text-lg focus:border-neutral-900 focus:outline-none transition-colors placeholder:text-neutral-300" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 text-neutral-500">Email</label>
                <input type="email" className="w-full border-b border-neutral-300 py-3 bg-transparent text-lg focus:border-neutral-900 focus:outline-none transition-colors placeholder:text-neutral-300" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 text-neutral-500">Message</label>
                <textarea rows={4} className="w-full border-b border-neutral-300 py-3 bg-transparent text-lg focus:border-neutral-900 focus:outline-none transition-colors placeholder:text-neutral-300 resize-none" placeholder="Tell me about your project..." />
              </div>
              <button className="w-full md:w-auto px-8 py-4 bg-neutral-900 text-white font-bold uppercase tracking-widest text-xs hover:bg-neutral-800 transition-colors mt-2">
                Send Request
              </button>
           </form>
        </div>

      </div>
    </div>
  );
};

export default ContactPage;