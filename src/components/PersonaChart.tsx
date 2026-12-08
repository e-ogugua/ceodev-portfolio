'use client'

import { motion } from 'framer-motion'

export function PersonaChart() {
  return (
    <section className="py-12 bg-slate-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Left Panel - IT Support */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="bg-slate-800/95 backdrop-blur-sm border border-slate-700/70 rounded-lg p-5 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-slate-100">IT Support & Websites</h3>
              </div>

              <div className="space-y-1.5 mb-3">
                <div className="flex items-center text-slate-300">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2 flex-shrink-0"></div>
                  <span className="text-xs">Computer setup, software, and Wi-Fi</span>
                </div>
                <div className="flex items-center text-slate-300">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2 flex-shrink-0"></div>
                  <span className="text-xs">Remote support for business users</span>
                </div>
                <div className="flex items-center text-slate-300">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2 flex-shrink-0"></div>
                  <span className="text-xs">Websites for small businesses</span>
                </div>
              </div>

              <div className="p-2 bg-slate-700/60 rounded border border-slate-600/50">
                <p className="text-slate-200 text-xs italic">
                  &quot;Practical support that gets a computer, a connection, or a page working.&quot;
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Panel - Operations */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="bg-slate-800/95 backdrop-blur-sm border border-slate-700/70 rounded-lg p-5 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-slate-100">Coordination & Operations</h3>
              </div>

              <div className="space-y-1.5 mb-3">
                <div className="flex items-center text-slate-300">
                  <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-2 flex-shrink-0"></div>
                  <span className="text-xs">Project planning and follow-through</span>
                </div>
                <div className="flex items-center text-slate-300">
                  <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-2 flex-shrink-0"></div>
                  <span className="text-xs">Budgets, procurement, and records</span>
                </div>
                <div className="flex items-center text-slate-300">
                  <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-2 flex-shrink-0"></div>
                  <span className="text-xs">Client communication</span>
                </div>
              </div>

              <div className="p-2 bg-slate-700/60 rounded border border-slate-600/50">
                <p className="text-slate-200 text-xs italic">
                  &quot;Co-Founder of CEOTR Limited and Founder of PoshPOULE Farms Ltd.&quot;
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
