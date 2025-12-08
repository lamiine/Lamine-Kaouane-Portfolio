import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Services' },
    { path: '/portfolio', label: 'Portfolio' },
    { path: '/pricing', label: 'Pricing' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <header className="sticky top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-sm text-neutral-900 px-6 py-4 md:px-12 md:py-5 flex justify-between items-center border-b border-neutral-100/0 transition-colors duration-300">
        {/* Left: Logo / Name */}
        <Link 
          to="/" 
          className="text-xs font-bold tracking-[0.2em] uppercase z-50 hover:opacity-60 transition-opacity"
        >
          Lamine Kaouane
        </Link>

        {/* Right: Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          {navItems.filter(item => item.path !== '/contact').map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`group relative text-xs font-medium tracking-widest uppercase transition-colors ${
                isActive(item.path) ? 'text-neutral-900' : 'text-neutral-900 hover:text-neutral-600'
              }`}
            >
              {item.label}
              <span className={`absolute -bottom-1 left-0 w-full h-[1px] bg-neutral-900 origin-left transition-transform duration-300 ease-out ${
                isActive(item.path) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
              }`} />
            </Link>
          ))}
          <Link
            to="/contact"
            className="px-5 py-2 bg-neutral-900 text-white text-xs font-medium tracking-widest uppercase hover:bg-neutral-800 transition-colors"
          >
            Contact
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden z-50 w-8 h-8 flex items-center justify-center hover:bg-neutral-100 rounded-full transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-white z-40 flex flex-col justify-center px-6 transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isMenuOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-4'
        }`}
      >
        <nav className="flex flex-col gap-6">
          {navItems.map((item, idx) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-3xl md:text-5xl font-light tracking-tighter transition-transform duration-500 ${
                 isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              } hover:translate-x-4`}
              style={{ transitionDelay: `${idx * 50}ms` }}
            >
              <span className={`block ${isActive(item.path) ? 'text-neutral-900 font-normal' : 'text-neutral-400'}`}>
                {item.label}
              </span>
            </Link>
          ))}
        </nav>
        
        <div className={`mt-12 pt-12 border-t border-neutral-100 transition-all duration-700 delay-300 ${
             isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
           <p className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-4">Get in touch</p>
           <a href="mailto:lamine.kaou@gmail.com" className="text-lg text-neutral-900">lamine.kaou@gmail.com</a>
        </div>
      </div>
    </>
  );
};

export default Header;