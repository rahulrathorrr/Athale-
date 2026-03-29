import React from 'react';
import { motion } from 'framer-motion';

const Legal = () => {
  return (
    <div className="w-full bg-white pt-32 pb-24 min-h-screen font-sans selection:bg-stone-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-serif text-stone-900 mb-4">DATA PRACTICES</h1>
          <p className="text-stone-400 font-medium mb-12 uppercase tracking-widest text-sm">
            
          </p>

          <div className="prose prose-stone prose-lg max-w-none text-stone-600 space-y-10">
            
            <section>
              <h2 className="text-xl font-bold text-stone-900 mb-4 uppercase tracking-wide">Nature of the Document</h2>
              <p>
                These terms govern your use of the ATHALE VENTURES PRIVATE LIMITED website and any associated pre-launch communications. By accessing this site, you acknowledge the terms set forth regarding data handling and site usage.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-stone-900 mb-4 uppercase tracking-wide">Operational Status</h2>
              <p>
                As of March 2026, the ATHALE VENTURES platform is in its development phase. No active restaurant management services are being rendered at this time. All descriptive content regarding software capabilities refers to the intended functionality of the system upon launch.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-stone-900 mb-4 uppercase tracking-wide">Information Gathering</h2>
              <p>
                We only collect information that you voluntarily provide through our interest forms, such as your name, business name, and email address. This data is being gathered solely to understand market requirements and to notify interested parties when the platform launches.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-stone-900 mb-4 uppercase tracking-wide">Security Commitment</h2>
              <p>
                While the full production environment is under construction, ATHALE VENTURES PRIVATE LIMITED is committed to applying appropriate administrative and technical security measures upon the official release of the platform. We intend to protect your information against unauthorized access or disclosure once the system is live.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-stone-900 mb-4 uppercase tracking-wide">Data Deletion Rights</h2>
              <p>
                You retain the right to see, correct, or request the deletion of any personal data you have shared with us. If you wish to have your information removed from our pre-launch database, please contact us at <strong>contact@athaleventures.in</strong>. We will fulfill such requests within 30 days.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-stone-900 mb-4 uppercase tracking-wide">Governing Law</h2>
              <p>
                Any matters arising from the use of this website or these practices will be governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in <strong>Kota, Rajasthan</strong>.
              </p>
            </section>

            <section className="pt-10 border-t border-stone-100">
              <p className="text-sm font-bold text-stone-900 uppercase">Registered Entity</p>
              <p className="text-sm">
                ATHALE VENTURES PRIVATE LIMITED<br />
                5-d-27, Talwandi, Talwandi Kota,<br />
                Kota, Rajasthan, 324005
              </p>
            </section>

          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Legal;