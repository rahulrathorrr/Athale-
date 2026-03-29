import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChefHat, LineChart, ShieldAlert, ArrowRight, UtensilsCrossed } from 'lucide-react';

const HomeSections = () => {
  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const capabilities = [
    {
      icon: <LineChart className="w-6 h-6 text-stone-900" />,
      title: "Real-Time Ingredient Costing",
      description: "The system is being built to track price fluctuations daily. When active, managers will be able to see exactly when a menu item stops being profitable."
    },
    {
      icon: <ShieldAlert className="w-6 h-6 text-stone-900" />,
      title: "Waste Mitigation Protocols",
      description: "Designed to identify inventory shrinkage before it impacts the bottom line, matching kitchen output against billing data."
    },
    {
      icon: <ChefHat className="w-6 h-6 text-stone-900" />,
      title: "Predictive Staffing",
      description: "Future modules will analyze footfall patterns to recommend optimal staffing levels, aimed at reducing unnecessary labor costs during quiet hours."
    }
  ];

  return (
    <div className="w-full bg-white text-stone-900 font-sans">
      
      {/* SECTION 1: The Stance / Problem Statement */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          <div>
            <h2 className="text-sm font-bold text-stone-500 tracking-widest uppercase mb-4">The Operational Gap</h2>
            <h3 className="text-3xl md:text-4xl font-serif text-stone-900 leading-snug mb-6">
              Great food does not guarantee survival. Profit visibility does.
            </h3>
            <p className="text-lg text-stone-600 leading-relaxed mb-6">
              The modern commercial kitchen is a complex manufacturing plant, yet most rely on outdated software that only records what was sold, not what was lost. 
            </p>
            <p className="text-lg text-stone-600 leading-relaxed">
              ATHALE VENTURES PRIVATE LIMITED is developing a fundamentally different approach. We are constructing an ecosystem designed to give operators complete visibility over the "invisible leaks"-from the supplier's truck to the dining table.
            </p>
          </div>
          
          <div className="relative h-[400px] rounded-sm overflow-hidden bg-stone-100">
            <img 
              src="https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&q=80&w=800" 
              alt="Commercial kitchen operations" 
              className="absolute inset-0 w-full h-full object-cover grayscale-[30%]"
            />
            <div className="absolute inset-0 bg-stone-900/10"></div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 2: Future Capabilities Grid */}
      <section className="py-24 bg-[#FAFAFA] border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl font-serif text-stone-900 mb-6">What We Are Building</h2>
            <p className="text-stone-600 text-lg">
              Our engineering team in Kota is currently structuring the core modules of the platform. Upon deployment, users will have access to the following operational tools.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {capabilities.map((cap, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                className="bg-white p-8 border border-stone-200 rounded-sm hover:shadow-lg hover:border-stone-300 transition-all group"
              >
                <div className="w-12 h-12 bg-stone-100 flex items-center justify-center rounded-sm mb-6 group-hover:scale-110 transition-transform">
                  {cap.icon}
                </div>
                <h4 className="text-xl font-medium text-stone-900 mb-3">{cap.title}</h4>
                <p className="text-stone-600 leading-relaxed text-sm">
                  {cap.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Sectors Addressed (Target Audience) */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="bg-stone-900 text-white rounded-sm overflow-hidden flex flex-col md:flex-row"
        >
          <div className="md:w-1/2 p-12 lg:p-16 flex flex-col justify-center">
            <UtensilsCrossed className="w-8 h-8 text-stone-400 mb-6" />
            <h2 className="text-3xl font-serif mb-6">Built for scale.</h2>
            <p className="text-stone-300 mb-8 leading-relaxed">
              The architecture is being designed to handle the complexities of multi-location setups. Whether managing a chain of cloud kitchens or a premium fine-dining portfolio, the upcoming system will centralize your data into one clear dashboard.
            </p>
            <div>
              {/* Mandatory Rule: Named CTA Button with Scroll to Top */}
              <Link 
                to="/get-in-touch" 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-2 bg-white text-stone-900 px-6 py-3 rounded text-sm font-medium hover:bg-stone-200 transition-colors"
              >
                Register Early Interest
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="md:w-1/2 min-h-[300px] relative bg-stone-800">
            <img 
              src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=800" 
              alt="Modern dining setup" 
              className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default HomeSections;