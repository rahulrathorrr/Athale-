import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const Hero = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <section className="relative w-full min-h-[90vh] bg-[#FAFAFA] pt-28 pb-16 flex items-center overflow-hidden">
      
      {/* Aesthetic Background Elements (Light Theme) */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-orange-100/40 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-stone-300/30 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            {/* Startup Honest Language - Full Date & Location */}
            <div className="inline-block px-3 py-1 mb-6 border border-stone-200 rounded-full bg-white text-xs font-medium text-stone-500 tracking-wide uppercase">
              Incorporated 18 March 2026 • Kota, Rajasthan
            </div>
            
            {/* Industry Critique Opener */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-stone-900 leading-[1.1] mb-6">
              Kitchens run on fire. <br className="hidden md:block"/>
              Margins will run on precision.
            </h1>
            
            {/* Forward-looking Tense for unbuilt product */}
            <p className="text-lg text-stone-600 mb-8 leading-relaxed max-w-lg">
              ATHALE VENTURES PRIVATE LIMITED is engineering a new operational brain for the food and beverage sector. When the platform launches, restaurant owners will be able to track ingredient-level costs in real-time, predict quiet hours, and plug the invisible leaks in their daily operations.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/get-in-touch" 
                onClick={scrollToTop}
                className="group inline-flex justify-center items-center gap-2 bg-stone-900 text-white px-6 py-3.5 rounded text-sm font-medium hover:bg-stone-800 transition-all"
              >
                Watch A Demo
                <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link 
                to="/kitchen-tech" 
                onClick={scrollToTop}
                className="inline-flex justify-center items-center px-6 py-3.5 rounded text-sm font-medium text-stone-900 border border-stone-200 hover:border-stone-900 hover:bg-stone-50 transition-all"
              >
                Explore The Tech
              </Link>
            </div>
          </motion.div>

          {/* Aesthetic Image Grid - Restaurant Tech Focus */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-[500px] w-full hidden lg:block"
          >
            {/* Main Image - Modern Cafe/Restaurant POS context */}
            <img 
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800" 
              alt="Modern restaurant management" 
              className="absolute right-0 top-1/2 -translate-y-1/2 w-[85%] h-[80%] object-cover rounded-sm shadow-2xl z-10 grayscale-[20%]"
            />
            {/* Secondary Image - Restaurant Interior/Atmosphere */}
            <img 
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600" 
              alt="Premium dining experience" 
              className="absolute left-0 bottom-0 w-[50%] h-[50%] object-cover rounded-sm border-4 border-white shadow-xl z-20"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;