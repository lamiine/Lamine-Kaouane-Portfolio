import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Sparkles } from 'lucide-react';

const Pricing: React.FC = () => {
  const pricingTiers = [
    {
      name: 'Starter',
      subtitle: 'For small projects & individuals',
      price: 'From $500',
      description: 'Perfect for freelancers and small businesses needing focused, single-deliverable projects.',
      features: [
        'Single deliverable focus',
        'Up to 2 revision rounds',
        '7-14 day turnaround',
        'Source files included',
        'Email support'
      ],
      highlight: false
    },
    {
      name: 'Professional',
      subtitle: 'For growing businesses',
      price: 'From $2,000',
      description: 'Comprehensive solutions for established businesses looking to elevate their brand presence.',
      features: [
        'Multi-deliverable projects',
        'Up to 4 revision rounds',
        'Priority scheduling',
        'Brand guidelines document',
        'All source files & assets',
        'Video call consultations',
        '30-day post-delivery support'
      ],
      highlight: true
    },
    {
      name: 'Enterprise',
      subtitle: 'For large organizations',
      price: 'Custom',
      description: 'Tailored partnerships for enterprises requiring ongoing design support and strategic collaboration.',
      features: [
        'Dedicated project manager',
        'Unlimited revisions',
        'Rush delivery available',
        'Full brand ecosystem',
        'Training & documentation',
        'Quarterly strategy reviews',
        'Priority 24/7 support'
      ],
      highlight: false
    }
  ];

  const projectTypes = [
    { type: 'Logo Design', starter: '$500 - $1,000', professional: '$1,500 - $3,000', enterprise: 'Custom' },
    { type: 'Visual Identity', starter: '$1,000 - $2,000', professional: '$3,000 - $6,000', enterprise: 'Custom' },
    { type: 'Packaging Design', starter: '$800 - $1,500', professional: '$2,000 - $5,000', enterprise: 'Custom' },
    { type: 'Brand Strategy', starter: '-', professional: '$2,500 - $5,000', enterprise: 'Custom' },
    { type: 'AI Image Prompting', starter: '$300 - $600', professional: '$800 - $2,000', enterprise: 'Custom' },
  ];

  return (
    <div className="w-full pt-20 pb-16 px-6 md:px-12">
      <div className="mb-16">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">PRICING</h1>
        <p className="text-lg text-neutral-600 max-w-2xl leading-relaxed">
          Transparent pricing tailored to your project scope and business size. 
          Every project is unique, so these are starting points for our conversation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
        {pricingTiers.map((tier) => (
          <div 
            key={tier.name}
            className={`p-8 border ${tier.highlight ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'} flex flex-col`}
          >
            <div className="mb-6">
              <h3 className={`text-2xl font-bold tracking-tight mb-1`}>{tier.name}</h3>
              <p className={`text-sm ${tier.highlight ? 'text-neutral-400' : 'text-neutral-500'}`}>{tier.subtitle}</p>
            </div>
            
            <div className="mb-6">
              <span className="text-3xl font-bold">{tier.price}</span>
            </div>
            
            <p className={`text-sm mb-8 ${tier.highlight ? 'text-neutral-300' : 'text-neutral-600'}`}>
              {tier.description}
            </p>
            
            <ul className="space-y-3 mb-8 flex-grow">
              {tier.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <Check size={16} className={`mt-0.5 flex-shrink-0 ${tier.highlight ? 'text-white' : 'text-neutral-900'}`} />
                  <span className={`text-sm ${tier.highlight ? 'text-neutral-300' : 'text-neutral-600'}`}>{feature}</span>
                </li>
              ))}
            </ul>
            
            <Link 
              to="/contact?from=pricing"
              className={`flex items-center justify-center gap-2 py-4 text-xs font-bold uppercase tracking-widest transition-colors ${
                tier.highlight 
                  ? 'bg-white text-neutral-900 hover:bg-neutral-100' 
                  : 'bg-neutral-900 text-white hover:bg-neutral-800'
              }`}
            >
              Get Started
              <ArrowRight size={14} />
            </Link>
          </div>
        ))}
      </div>

      <div className="mb-24 p-8 md:p-12 bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200">
        <div className="flex items-start gap-4 mb-6">
          <Sparkles className="text-amber-600 flex-shrink-0 mt-1" size={24} />
          <div>
            <h2 className="text-2xl font-bold tracking-tight mb-2">Startup Special</h2>
            <p className="text-neutral-600">
              Are you a startup or early-stage company? I offer special pricing to help new ventures establish their brand identity.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white/80 p-6 border border-amber-200">
            <span className="text-3xl font-bold text-amber-700">20%</span>
            <p className="text-sm text-neutral-600 mt-2">Discount for pre-seed startups</p>
          </div>
          <div className="bg-white/80 p-6 border border-amber-200">
            <span className="text-3xl font-bold text-amber-700">15%</span>
            <p className="text-sm text-neutral-600 mt-2">Discount for seed-stage startups</p>
          </div>
          <div className="bg-white/80 p-6 border border-amber-200">
            <span className="text-3xl font-bold text-amber-700">Flexible</span>
            <p className="text-sm text-neutral-600 mt-2">Payment plans available</p>
          </div>
        </div>
        <p className="text-sm text-neutral-500 mt-6">
          * Startup discounts require verification. Contact me with details about your company stage and funding status.
        </p>
      </div>

      <div className="mb-24">
        <h2 className="text-3xl font-bold tracking-tight mb-8">Project Pricing Guide</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-neutral-900">
                <th className="text-left py-4 pr-4 text-xs font-bold uppercase tracking-widest">Project Type</th>
                <th className="text-left py-4 px-4 text-xs font-bold uppercase tracking-widest">Starter</th>
                <th className="text-left py-4 px-4 text-xs font-bold uppercase tracking-widest">Professional</th>
                <th className="text-left py-4 pl-4 text-xs font-bold uppercase tracking-widest">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {projectTypes.map((project, idx) => (
                <tr key={idx} className="border-b border-neutral-200">
                  <td className="py-4 pr-4 font-medium">{project.type}</td>
                  <td className="py-4 px-4 text-neutral-600">{project.starter}</td>
                  <td className="py-4 px-4 text-neutral-600">{project.professional}</td>
                  <td className="py-4 pl-4 text-neutral-600">{project.enterprise}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-neutral-500 mt-6">
          * Prices vary based on complexity, timeline, and specific requirements. Contact for a detailed quote.
        </p>
      </div>

      <div className="mb-16">
        <h2 className="text-3xl font-bold tracking-tight mb-8">Pricing Factors</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="border border-neutral-200 p-8">
            <h3 className="text-xl font-bold mb-4">Project Scope</h3>
            <ul className="space-y-3 text-neutral-600">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-2 flex-shrink-0"></span>
                <span>Number of deliverables and variations</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-2 flex-shrink-0"></span>
                <span>Research and strategy requirements</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-2 flex-shrink-0"></span>
                <span>Timeline and deadline urgency</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-2 flex-shrink-0"></span>
                <span>File formats and usage rights needed</span>
              </li>
            </ul>
          </div>
          <div className="border border-neutral-200 p-8">
            <h3 className="text-xl font-bold mb-4">Company Size</h3>
            <ul className="space-y-3 text-neutral-600">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-2 flex-shrink-0"></span>
                <span>Solo founders & freelancers: Most affordable</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-2 flex-shrink-0"></span>
                <span>Small businesses (1-10 employees): Starter rates</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-2 flex-shrink-0"></span>
                <span>Mid-size companies (11-100): Professional rates</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-2 flex-shrink-0"></span>
                <span>Enterprise (100+): Custom enterprise solutions</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="text-center py-16 border-t border-neutral-200">
        <h2 className="text-3xl font-bold tracking-tight mb-4">Ready to discuss your project?</h2>
        <p className="text-neutral-600 mb-8 max-w-lg mx-auto">
          Every project starts with a conversation. Let's talk about your goals and find the right solution for your budget.
        </p>
        <Link 
          to="/contact?from=pricing"
          className="inline-flex items-center gap-2 px-8 py-4 bg-neutral-900 text-white text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors"
        >
          Get a Quote
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
};

export default Pricing;