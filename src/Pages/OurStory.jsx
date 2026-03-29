import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Target, ArrowRight, Activity } from 'lucide-react';

const OurStory = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  // Scroll to top handler
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="w-full bg-gradient-to-b from-[#FAFAFA] to-white pt-32 pb-16 min-h-screen font-sans selection:bg-stone-200">
      
      {/* SECTION 1: The Opener (City Gap & River Geography) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          <div className="lg:col-span-5 order-2 lg:order-1">
            <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-serif text-stone-900 leading-[1.1] mb-8">
              Born from the pressure of the student city.
            </h1>
            
            <div className="text-lg text-stone-600 leading-relaxed space-y-6">
              <p>
                Kota is built on the banks of the Chambal River, a city engineered for education. Every year, it processes hundreds of thousands of students. This intense density creates an invisible but massive culinary engine-thousands of cloud kitchens, mess halls, and independent cafes operating at absolute maximum capacity to feed the city.
              </p>
              <p>
                Watching this ecosystem operate revealed a critical gap. The volume of food moving through these kitchens is staggering, yet the software running them belongs in the past. Operators are managing high-velocity inventory with tools that only record the final sale, completely missing the financial bleed happening before the food ever hits the plate.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)] bg-stone-100 border border-stone-200/50">
              <img 
                src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=1200" 
                alt="City landscape" 
                className="absolute inset-0 w-full h-full object-cover grayscale-[15%] hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 2: The Incorporation & Honest Reality */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="bg-white border border-stone-200 p-10 md:p-16 rounded-2xl relative overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-stone-50 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>

          <div className="relative z-10 max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 border border-stone-200 rounded-full bg-stone-50 text-stone-500 font-semibold text-xs tracking-widest uppercase">
              <MapPin className="w-3.5 h-3.5" />
              <span>Kota, Rajasthan</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-serif text-stone-900 mb-8">
              The Foundation
            </h2>
            
            <p className="text-xl text-stone-700 leading-relaxed mb-12">
              To address this structural deficit in the food and beverage industry, <strong className="font-bold text-stone-900">ATHALE VENTURES PRIVATE LIMITED</strong> was formally incorporated on <strong className="font-bold text-stone-900">18 March 2026</strong>. We are a young engineering team building from the ground up. There is no legacy code, no inherited technical debt, and no pre-existing assumptions about how restaurant software "should" look.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-10 border-t border-stone-200">
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <Activity className="w-6 h-6 text-stone-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-stone-900 mb-2">Current State</h3>
                  <p className="text-stone-600 leading-relaxed">
                    The core platform is currently in active development. Our algorithms for real-time ingredient tracking are being structured.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <Target className="w-6 h-6 text-stone-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-stone-900 mb-2">The Objective</h3>
                  <p className="text-stone-600 leading-relaxed">
                    When deployed, the system will allow operators to accurately identify and eliminate the invisible leaks draining their margins.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 3: Bottom CTA */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-32 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2 className="text-3xl md:text-4xl font-serif text-stone-900 mb-6">
            Follow the build process.
          </h2>
          <p className="text-stone-600 mb-10 text-lg md:text-xl leading-relaxed">
            We are engineering a platform for those who view their kitchens as precision operations. If you want to know when the system goes live, reach out.
          </p>
          
          <Link 
            to="/get-in-touch" 
            onClick={handleScrollToTop}
            className="group inline-flex items-center gap-2 bg-stone-900 text-white px-8 py-4 rounded-lg text-sm font-medium hover:bg-stone-800 shadow-lg shadow-stone-900/10 hover:shadow-stone-900/20 hover:-translate-y-0.5 transition-all duration-200"
          >
            Start the Conversation
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </section>

    </div>
  );
};

export default OurStory;