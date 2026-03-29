import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from "../assets/logo.png";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Our Story', path: '/our-story' },
    { name: 'Kitchen Tech', path: '/kitchen-tech' },
    { name: 'The Platform', path: '/platform' }
  ];

  const handleNavClick = () => {
    scrollToTop();
    setIsOpen(false);
  };

  return (
    <header className="w-full bg-white/90 backdrop-blur-md fixed top-0 left-0 z-50 border-b border-stone-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">

          {/* Logo + Company Name */}
          <div className="flex-shrink-0 flex items-center">
            <Link 
              to="/" 
              onClick={scrollToTop}
              className="flex items-center gap-2 group"
            >
              {/* Logo */}
              <img 
                src={logo} 
                alt="logo" 
                className="h-8 w-auto object-contain"
              />

              {/* Company Name */}
              <div className="flex flex-col leading-tight">
                <span className="text-sm md:text-base font-bold text-stone-900 tracking-wide uppercase">
                  ATHALE VENTURES
                </span>
                <span className="text-amber-600 font-bold text-xs group-hover:text-amber-700 transition-colors">
                  PRIVATE LIMITED
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navItems.map((item, index) => (
              <React.Fragment key={item.name}>
                <Link 
                  to={item.path} 
                  onClick={scrollToTop}
                  className={`text-sm font-bold transition-colors ${
                    location.pathname === item.path 
                      ? 'text-amber-600' 
                      : 'text-stone-600 hover:text-amber-600'
                  }`}
                >
                  {item.name}
                </Link>

                {index < navItems.length - 1 && (
                  <span className="text-stone-300 text-xs font-bold">::</span>
                )}
              </React.Fragment>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center">
            <Link 
              to="/get-in-touch" 
              onClick={scrollToTop}
              className="group flex items-center gap-2 bg-stone-900 text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-stone-800 shadow-md shadow-stone-900/10 hover:-translate-y-0.5 transition-all"
            >
              Watch A Demo
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-stone-600 hover:text-amber-600 focus:outline-none p-2 transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-stone-200 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3 flex flex-col gap-4 mt-2">
              
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={handleNavClick}
                  className={`block px-4 py-3 text-base font-bold rounded-lg transition-colors ${
                    location.pathname === item.path
                      ? 'text-amber-600 bg-amber-50'
                      : 'text-stone-600 hover:text-amber-600 hover:bg-amber-50'
                  }`}
                >
                  {item.name}
                </Link>
              ))}

              <Link 
                to="/get-in-touch" 
                onClick={handleNavClick}
                className="mt-4 flex justify-center items-center w-full bg-stone-900 text-white px-5 py-4 rounded-lg text-sm font-bold shadow-md"
              >
                Watch A Demo
              </Link>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;