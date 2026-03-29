import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Cpu, ArrowRight, Database, TrendingDown, Clock } from 'lucide-react';

const KitchenTech = () => {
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
    <div className="w-full bg-gradient-to-b from-white to-stone-50 pt-32 pb-16 min-h-screen font-sans selection:bg-amber-100">
      
      {/* SECTION 1: The Tech Philosophy */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 border border-stone-200 rounded-full bg-white text-stone-500 font-semibold text-xs tracking-widest uppercase shadow-sm">
            <Cpu className="w-3.5 h-3.5" />
            <span>System Architecture</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-stone-900 leading-[1.1] mb-8">
            Moving beyond the cash register.
          </h1>
          
          <p className="text-xl text-stone-600 leading-relaxed font-medium mb-12 max-w-2xl">
            ATHALE VENTURES PRIVATE LIMITED is engineering a system that treats a restaurant like a high-precision manufacturing unit. The upcoming platform is being designed not just to log sales, but to compute the entire operational lifecycle of every ingredient.
          </p>
        </motion.div>

        {/* Feature Hero Image - Relatable Commercial Kitchen Setup */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative aspect-[21/9] w-full rounded-2xl overflow-hidden shadow-2xl bg-stone-900 border border-stone-200"
        >
          <img 
            src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=1600" 
            alt="Busy commercial kitchen operations" 
            className="absolute inset-0 w-full h-full object-cover opacity-85 hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-stone-900/10 to-transparent"></div>
        </motion.div>
      </section>

      {/* SECTION 2: The Numbered Journey Steps */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="mb-16"
        >
          <h2 className="text-3xl font-serif text-stone-900 mb-4">The Data Pipeline</h2>
          <p className="text-stone-600 text-lg">How the system will process kitchen operations once deployed.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
          <div className="hidden lg:block absolute top-12 left-0 w-full h-px bg-stone-200 -z-10"></div>

          {/* Step 01 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="relative"
          >
            <div className="w-24 h-24 bg-white border border-stone-200 rounded-2xl flex items-center justify-center mb-8 shadow-sm">
              <span className="text-3xl font-serif text-stone-300">01</span>
            </div>
            <h3 className="text-xl font-bold text-stone-900 mb-4 flex items-center gap-2">
              <Database className="w-5 h-5 text-amber-500" /> Ingestion
            </h3>
            <p className="text-stone-600 leading-relaxed">
              The architecture will aggregate vendor invoices and digital menus. It is being built to map raw material quantities precisely to the final plated dish, creating a baseline for true costs.
            </p>
          </motion.div>

          {/* Step 02 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="relative"
          >
            <div className="w-24 h-24 bg-white border border-stone-200 rounded-2xl flex items-center justify-center mb-8 shadow-sm">
              <span className="text-3xl font-serif text-stone-300">02</span>
            </div>
            <h3 className="text-xl font-bold text-stone-900 mb-4 flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-amber-500" /> Calculation
            </h3>
            <p className="text-stone-600 leading-relaxed">
              Algorithms are under development to calculate live margins. When a supplier raises the price of cooking oil, the system will immediately flag the affected menu items whose profitability drops.
            </p>
          </motion.div>

          {/* Step 03 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="relative"
          >
            <div className="w-24 h-24 bg-white border border-stone-200 rounded-2xl flex items-center justify-center mb-8 shadow-sm">
              <span className="text-3xl font-serif text-stone-300">03</span>
            </div>
            <h3 className="text-xl font-bold text-stone-900 mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-amber-500" /> Execution
            </h3>
            <p className="text-stone-600 leading-relaxed">
              Managers will receive actionable alerts rather than raw data dumps. The platform aims to identify inventory shrinkage and predict quiet hours to help optimize staff scheduling.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3: Deep Dive Box */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="bg-stone-900 rounded-2xl p-10 md:p-16 text-white shadow-2xl relative overflow-hidden"
        >
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-serif mb-6">Built for the backend, entirely.</h3>
              <p className="text-stone-300 leading-relaxed mb-8 text-lg">
                We are not building a consumer-facing ordering app. Our entire engineering focus is dedicated to the backend-the kitchen, the storeroom, and the manager's desk. The objective is operational clarity.
              </p>
              
              <Link 
                to="/get-in-touch" 
                onClick={handleScrollToTop}
                className="group inline-flex items-center gap-2 bg-white text-stone-900 px-6 py-3.5 rounded-lg text-sm font-bold hover:bg-stone-100 transition-all shadow-lg"
              >
                Register Early Interest
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="hidden md:block relative h-full min-h-[280px] rounded-xl overflow-hidden border border-stone-700 bg-stone-800">
               <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800" 
                alt="Backend data analytics and dashboard on screen" 
                className="absolute inset-0 w-full h-full object-cover opacity-70 mix-blend-luminosity"
              />
            </div>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default KitchenTech;