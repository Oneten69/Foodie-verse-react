import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        
        {/* лого сайта */}
        <Link to="/" className="group flex items-center gap-2">
          <div className="text-orange-500 group-hover:rotate-12 transition-transform duration-300">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth={2} 
              stroke="currentColor" 
              className="w-8 h-8 md:w-12 md:h-12" 
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
            </svg>
          </div>

          <span className="text-2xl md:text-4xl font-black tracking-tight text-gray-800 group-hover:text-orange-500 transition-colors">
            Foodie<span className="text-orange-500 group-hover:text-gray-800 transition-colors">Verse</span>
          </span>
        </Link>

        {/* меню для пк */}
        <div className="hidden md:flex gap-8 font-bold text-lg text-gray-600">
          <NavLink to="/">Recipes</NavLink>
          <NavLink to="/favorites">Favorites</NavLink>
          <NavLink to="/tools">Tools</NavLink>
        </div>

        {/* меню для мобилок */}
        <div className="md:hidden flex items-center gap-4 text-sm font-bold text-gray-600">
          
            <Link to="/favorites" className="flex flex-col items-center hover:text-orange-500 transition-colors">
                <span className="text-xl">❤️</span>
            </Link>

            <Link to="/tools" className="flex flex-col items-center hover:text-orange-500 transition-colors">
                <span className="text-xl">🧮</span>
            </Link>
        </div>

      </div>
    </nav>
  );
};
const NavLink = ({ to, children }) => (
  <Link to={to} className="relative group hover:text-orange-500 transition-colors py-1">
    {children}
    <motion.span 
      className="absolute bottom-0 left-0 w-0 h-1 bg-orange-500 rounded-full group-hover:w-full transition-all duration-300"
    />
  </Link>
);

export default Navbar;