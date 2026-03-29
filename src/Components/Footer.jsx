import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, Mail, MapPin, Building2, MoveRight } from 'lucide-react';
import logo from "../assets/logo.png";

const Footer = () => {
  const location = useLocation();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Our Story', path: '/our-story' },
    { name: 'Kitchen Tech', path: '/kitchen-tech' },
    { name: 'The Platform', path: '/platform' }
  ];

  return (
    <footer className="w-full bg-white border-t border-stone-200 pt-20 pb-10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          
          <div className="max-w-md">
            <Link 
              to="/" 
              onClick={scrollToTop} 
              className="flex items-center gap-3 mb-6 group"
            >
              {/* Logo */}
              <img 
                src={logo} 
                alt="logo" 
                className="h-10 w-auto object-contain"
              />

              {/* Company Name */}
              <div className="flex flex-col leading-tight">
                <span className="text-lg font-extrabold text-stone-900 tracking-wider uppercase">
                  ATHALE VENTURES
                </span>
                <span className="text-amber-600 text-sm font-bold group-hover:text-amber-700 transition-colors">
                  PRIVATE LIMITED
                </span>
              </div>
            </Link>

            <p className="text-stone-600 font-medium leading-relaxed">
              Engineering the next-generation operational brain for the food and beverage sector. Built from the ground up in Kota.
            </p>
          </div>

          {/* Scroll to Top */}
          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-3 bg-stone-50 hover:bg-amber-50 px-6 py-3 rounded-full border border-stone-200 hover:border-amber-200 transition-all duration-300"
          >
            <span className="text-xs font-bold text-stone-600 group-hover:text-amber-700 uppercase tracking-widest">
              Back to Top
            </span>
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:-translate-y-1 transition-transform duration-300">
              <ArrowUp className="w-4 h-4 text-stone-900" />
            </div>
          </button>
        </div>

        {/* Middle Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 py-12 border-y border-stone-100 mb-8">
          
          {/* Navigation */}
          <div className="md:col-span-4 lg:col-span-3">
            <h4 className="text-sm font-bold text-stone-900 uppercase tracking-widest mb-6 flex items-center gap-2">
              <MoveRight className="w-4 h-4 text-amber-500" /> Main Directory
            </h4>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path}
                    onClick={scrollToTop}
                    className={`text-sm font-bold transition-colors ${
                      location.pathname === link.path 
                        ? 'text-amber-600' 
                        : 'text-stone-500 hover:text-stone-900'
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Compliance */}
          <div className="md:col-span-4 lg:col-span-3">
            <h4 className="text-sm font-bold text-stone-900 uppercase tracking-widest mb-6 flex items-center gap-2">
              <MoveRight className="w-4 h-4 text-amber-500" /> Compliance
            </h4>
            <ul className="space-y-4">
              <li>
                <Link 
                  to="/data-practices" 
                  onClick={scrollToTop}
                  className="text-sm font-bold text-stone-500 hover:text-stone-900 transition-colors"
                >
                  Data Practices
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 lg:col-span-6">
            <h4 className="text-sm font-bold text-stone-900 uppercase tracking-widest mb-6 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-amber-500" /> Registered Office
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-stone-400 mt-0.5" />
                <p className="text-sm text-stone-600 leading-relaxed font-medium">
                  5-d-27, Talwandi,<br />
                  Talwandi Kota,<br />
                  Kota, Rajasthan,<br />
                  India, 324005
                </p>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-stone-400 mt-0.5" />
                <p className="text-sm text-stone-600 font-medium break-all">
                  Email: <br className="hidden sm:block"/>
                  <a href="mailto:contact@athaleventures.in" className="text-stone-900 hover:text-amber-600 transition-colors">
                    contact@athaleventures.in
                  </a>
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-xs font-bold text-stone-400 tracking-wider">
            © 2026 ATHALE VENTURES PRIVATE LIMITED. ALL RIGHTS RESERVED.
          </p>
          <p className="text-xs font-bold text-stone-300 tracking-wider">
            SYSTEM IN DEVELOPMENT
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;