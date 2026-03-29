import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Layers, EyeOff, Eye, AlertCircle, ArrowRight, ArrowRightLeft } from 'lucide-react';

const Platform = () => {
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
    <div className="w-full bg-[#FAFAFA] pt-32 pb-16 min-h-screen font-sans selection:bg-amber-100">
      
      {/* SECTION 1: Page Opener */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 border border-amber-200/60 rounded-full bg-amber-50/50 text-amber-700 font-semibold text-xs tracking-widest uppercase shadow-sm">
            <Layers className="w-3.5 h-3.5" />
            <span>The Interface</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-stone-900 leading-[1.1] mb-8">
            A unified dashboard for <br className="hidden md:block" /> fragmented operations.
          </h1>
          
          <p className="text-xl text-stone-600 leading-relaxed font-medium mb-12 max-w-2xl mx-auto">
            At ATHALE VENTURES PRIVATE LIMITED, the development team is structuring a central hub. When launched, the platform will consolidate disjointed kitchen data into one clear, actionable interface.
          </p>
        </motion.div>

        {/* Relatable Software Context Image */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative max-w-5xl mx-auto aspect-[16/7] rounded-2xl overflow-hidden shadow-2xl bg-stone-900 border border-stone-200/50 group"
        >
          <img 
            src="https://images.unsplash.com/photo-1556742031-c6961e8560b0?auto=format&fit=crop&q=80&w=1600" 
            alt="Digital POS tablet at a modern restaurant counter" 
            className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/50 via-stone-900/10 to-transparent"></div>
        </motion.div>
      </section>

      {/* SECTION 2: Contrast Pairs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl font-serif text-stone-900 mb-4">The Operational Shift</h2>
          <p className="text-stone-600 text-lg">How the upcoming platform aims to replace current industry blindspots.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          
          {/* Contrast 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-1">
                <div className="flex items-center gap-2 text-stone-400 mb-3">
                  <EyeOff className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Current Standard</span>
                </div>
                <h3 className="text-lg font-bold text-stone-900 mb-2">Month-End Audits</h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  Operators discover margin loss weeks after the inventory has been consumed, making it impossible to correct pricing in time.
                </p>
              </div>
              <div className="hidden md:flex items-center justify-center px-2">
                <ArrowRightLeft className="w-5 h-5 text-stone-300" />
              </div>
              <div className="flex-1 bg-amber-50/50 p-4 rounded-xl border border-amber-100/50">
                <div className="flex items-center gap-2 text-amber-600 mb-3">
                  <Eye className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">The Platform</span>
                </div>
                <h3 className="text-lg font-bold text-stone-900 mb-2">Live Costing</h3>
                <p className="text-sm text-stone-700 leading-relaxed">
                  The dashboard will calculate plate costs in real-time, alerting managers the moment a dish drops below the target profit threshold.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contrast 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-1">
                <div className="flex items-center gap-2 text-stone-400 mb-3">
                  <EyeOff className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Current Standard</span>
                </div>
                <h3 className="text-lg font-bold text-stone-900 mb-2">Static Ordering</h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  Kitchens place raw material orders based on gut feeling or flat historical data, leading to either spoilage or stockouts.
                </p>
              </div>
              <div className="hidden md:flex items-center justify-center px-2">
                <ArrowRightLeft className="w-5 h-5 text-stone-300" />
              </div>
              <div className="flex-1 bg-amber-50/50 p-4 rounded-xl border border-amber-100/50">
                <div className="flex items-center gap-2 text-amber-600 mb-3">
                  <Eye className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">The Platform</span>
                </div>
                <h3 className="text-lg font-bold text-stone-900 mb-2">Predictive Logic</h3>
                <p className="text-sm text-stone-700 leading-relaxed">
                  Algorithms are being designed to forecast inventory needs based on upcoming events, weather patterns, and recent consumption velocity.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* SECTION 3: Notification Module Preview */}
      <section className="bg-white border-y border-stone-200 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          >
            <div className="order-2 lg:order-1 relative h-[450px] rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 shadow-inner group">
               <img 
                src="https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&q=80&w=800" 
                alt="Data analytics tracking" 
                className="absolute inset-0 w-full h-full object-cover grayscale-[30%] opacity-80 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-stone-900/10"></div>
              
              <div className="absolute top-10 left-6 right-6 sm:left-10 sm:right-10 bg-white/95 backdrop-blur-md p-5 rounded-xl shadow-2xl border border-red-100 flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-stone-900 text-sm tracking-wide">FUTURE ALERT CONCEPT</h4>
                  <p className="text-sm text-stone-600 mt-2 leading-relaxed">
                    Tomato prices spiked by 18% today. Margin on Signature Pasta has fallen below 60%. Suggested action required to maintain profitability.
                  </p>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <h3 className="text-3xl lg:text-4xl font-serif text-stone-900 mb-6">Actionable logic, <br className="hidden lg:block"/>not just data.</h3>
              <p className="text-lg text-stone-600 leading-relaxed mb-6 font-medium">
                Data without context creates noise. The platform is being engineered to function as a digital operational partner.
              </p>
              <p className="text-stone-600 leading-relaxed mb-8">
                Instead of requiring managers to dig through spreadsheets to find discrepancies, the system will push targeted alerts to the dashboard. If a vendor invoice doesn't match the agreed contract price, the platform will catch it before the payment is processed.
              </p>
              
              <Link 
                to="/get-in-touch" 
                onClick={handleScrollToTop}
                className="inline-flex items-center gap-2 text-amber-600 font-bold hover:text-amber-700 transition-colors group"
              >
                Register Early Interest
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Platform;