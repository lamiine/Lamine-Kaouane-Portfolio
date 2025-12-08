import React from 'react';
import Header from './Header';
import Contact from './Contact'; // Using Contact as Footer
import { Outlet, useLocation } from 'react-router-dom';

const Layout: React.FC = () => {
  const location = useLocation();
  const isContactPage = location.pathname === '/contact';

  return (
    <div className="w-full min-h-screen bg-white selection:bg-black selection:text-white relative">
      <Header />
      
      <main className="w-full">
        <Outlet />
      </main>

      {!isContactPage && (
        <div className="border-t border-neutral-100">
           <Contact simple />
        </div>
      )}

      {/* Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[100] mix-blend-overlay" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>
    </div>
  );
};

export default Layout;