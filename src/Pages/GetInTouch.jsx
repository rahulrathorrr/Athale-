import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Mail, Clock, ArrowRight, CheckCircle2, Building2 } from 'lucide-react';

const GetInTouch = () => {
  const [formState, setFormState] = useState({
    name: '',
    businessName: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate network request for 1.5 seconds to show loading state
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Reset form fields
      setFormState({ name: '', businessName: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <div className="w-full bg-[#FAFAFA] pt-32 pb-24 min-h-screen font-sans selection:bg-amber-100">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="max-w-3xl mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 border border-stone-200 rounded-full bg-white text-stone-500 font-semibold text-xs tracking-widest uppercase shadow-sm">
            <Mail className="w-3.5 h-3.5" />
            <span>Direct Channel</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-stone-900 leading-[1.1] mb-6">
            Initiate a dialogue.
          </h1>
          
          <p className="text-lg md:text-xl text-stone-600 leading-relaxed font-medium">
            Whether you run a single cloud kitchen or a multi-city dining network, we are actively engaging with operators to align our upcoming platform with real-world pressure points.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Company Identity & Contact Details (Strict Rules Applied) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 space-y-10"
          >
            {/* The Company Name Rule */}
            <div>
              <h2 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-4">Entity Details</h2>
              <h3 className="text-xl font-bold text-stone-900">ATHALE VENTURES PRIVATE LIMITED</h3>
              <p className="text-sm text-stone-500 mt-1">Incorporated 18 March 2026</p>
            </div>

            {/* The Address Rule */}
            <div className="flex gap-4">
              <MapPin className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-stone-900 mb-2">Registered Office</h4>
                <p className="text-stone-600 leading-relaxed text-sm md:text-base">
                  5-d-27, Talwandi, Talwandi Kota,<br />
                  Kota, Kota, Rajasthan,<br />
                  India, 324005
                </p>
              </div>
            </div>

            {/* The Visible Email Rule */}
            <div className="flex gap-4">
              <Mail className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-stone-900 mb-2">Electronic Mail</h4>
                <p className="text-stone-600 font-medium">
                  Email: contact@athaleventures.in
                </p>
              </div>
            </div>

            {/* The Response Time Rule */}
            <div className="flex gap-4 bg-white p-5 rounded-xl border border-stone-200 shadow-sm">
              <Clock className="w-6 h-6 text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-stone-900 mb-1">Response Protocol</h4>
                <p className="text-stone-600 text-sm">
                  We respond within one working day.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: The Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-7"
          >
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl shadow-stone-200/50 border border-stone-100 relative overflow-hidden">
              
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="space-y-6"
                    onSubmit={handleSubmit}
                  >
                    <h3 className="text-2xl font-serif text-stone-900 mb-8">Register Early Interest</h3>
                    
                    {/* Form Fields as per Developer Notes */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-bold text-stone-700">Full Name</label>
                        <input 
                          type="text" 
                          id="name" 
                          name="name"
                          required
                          value={formState.name}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-lg border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-colors"
                          placeholder="Rahul singh"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="businessName" className="text-sm font-bold text-stone-700">Operation / Business Name</label>
                        <input 
                          type="text" 
                          id="businessName" 
                          name="businessName"
                          required
                          value={formState.businessName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-lg border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-colors"
                          placeholder="e.g. The Downtown Cafe"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-bold text-stone-700">Work Email Address</label>
                      <input 
                        type="email" 
                        id="email" 
                        name="email"
                        required
                        value={formState.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-colors"
                        placeholder="rahul@restaurant.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-bold text-stone-700">Your specific operational challenge</label>
                      <textarea 
                        id="message" 
                        name="message"
                        required
                        rows={4}
                        value={formState.message}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-colors resize-none"
                        placeholder="Tell us what's currently slowing down your kitchen..."
                      />
                    </div>

                    {/* Named CTA Rule */}
                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full group flex justify-center items-center gap-2 bg-stone-900 text-white px-8 py-4 rounded-lg text-sm font-bold hover:bg-stone-800 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? 'Processing...' : 'Send My Question'}
                      {!isSubmitting && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                    </button>
                  </motion.form>
                ) : (
                  // Success State UI
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-16 text-center h-full"
                  >
                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-10 h-10 text-green-500" />
                    </div>
                    <h3 className="text-2xl font-serif text-stone-900 mb-4">Message Received</h3>
                    <p className="text-stone-600 mb-8 max-w-sm">
                      Thank you for your interest. As per our protocol, our team will review your operational challenge and respond within one working day.
                    </p>
                    <button 
                      onClick={() => setIsSuccess(false)}
                      className="text-amber-600 font-bold hover:text-amber-700 transition-colors"
                    >
                      Send another message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default GetInTouch;