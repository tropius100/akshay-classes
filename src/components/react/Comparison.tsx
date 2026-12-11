import React from 'react';
import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';

const comparisonData = [
  { 
    others: "Crowded (40-60 students)", 
    ours: "Small Focused Batches"
  },
  { 
    others: "Limited Attention / One-size-fits-all", 
    ours: "Individual Mentorship"
  },
  { 
    others: "Scheduled Doubt Solving", 
    ours: "Real-time Doubt Solving"
  },
  { 
    others: "Fixed & Rapid Teaching Pace", 
    ours: "Adaptive to Student's Need"
  },
  { 
    others: "High Pressure / Corporate", 
    ours: "Supportive & Encouraging"
  }
];

export default function Comparison() {
  return (
    <section id="why-us" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            The Advantage of Personalized Coaching
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            Our personalized approach ensures every student builds foundations and masters subjects based on their individual needs.
          </motion.p>
        </div>

        {/* Mobile Stacked Comparison Cards */}
        <div className="md:hidden space-y-6">
          <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-white">
            <div className="bg-white p-6 border-b border-slate-100 text-center">
              <h3 className="text-lg font-bold text-slate-400 uppercase tracking-wider">Traditional Institutes</h3>
            </div>
            <div className="divide-y divide-slate-100">
              {comparisonData.map((item, i) => (
                <div key={i} className="p-5 flex items-start gap-3.5">
                  <div className="mt-0.5 shrink-0 p-1 bg-slate-50 rounded-full">
                    <X size={14} className="text-slate-300" />
                  </div>
                  <p className="text-slate-500 font-medium text-sm">{item.others}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl border border-primary-500/20 bg-white">
            <div className="bg-primary-500 p-6 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mb-16 blur-3xl" />
              <h3 className="text-lg font-bold text-white uppercase tracking-wider relative z-10">Akshay Classes</h3>
            </div>
            <div className="divide-y divide-slate-100">
              {comparisonData.map((item, i) => (
                <div key={i} className="p-5 flex items-start gap-3.5">
                  <div className="mt-0.5 shrink-0 p-1 bg-primary-100 rounded-full">
                    <Check size={14} className="text-primary-600" />
                  </div>
                  <p className="text-slate-900 font-bold text-sm">{item.ours}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop 2-Column Comparison Layout */}
        <div className="hidden md:grid grid-cols-2 gap-px bg-slate-200 rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
          {/* Header */}
          <div className="bg-white p-8 md:p-12 flex flex-col items-center text-center">
            <h3 className="text-2xl font-bold text-slate-400 uppercase tracking-wider">Traditional Institutes</h3>
          </div>
          
          <div className="bg-primary-500 p-8 md:p-12 flex flex-col items-center text-center relative overflow-hidden">
             {/* Decorative background for the 'Akshay Classes' side */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mb-16 blur-3xl" />
            
            <h3 className="text-2xl font-bold text-white uppercase tracking-wider">Akshay Classes</h3>
          </div>

          {/* Comparison Rows */}
          {comparisonData.map((item, i) => (
            <React.Fragment key={i}>
              <div className="bg-white p-6 md:p-10 flex flex-col justify-center border-b md:border-b-0 md:border-r border-slate-100 group">
                <div className="flex items-start gap-4">
                  <div className="mt-1 shrink-0 p-1 bg-slate-50 rounded-full">
                    <X size={14} className="text-slate-300" />
                  </div>
                  <p className="text-slate-500 font-medium">{item.others}</p>
                </div>
              </div>
              
              <div className="bg-white p-6 md:p-10 flex flex-col justify-center group">
                <div className="flex items-start gap-4">
                  <div className="mt-1 shrink-0 p-1 bg-primary-100 rounded-full">
                    <Check size={14} className="text-primary-600" />
                  </div>
                  <p className="text-slate-900 font-bold">{item.ours}</p>
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>

        {/* Bottom CTA for Comparison */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-slate-500 italic text-sm">
            Join 500+ students who chose quality over quantity.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
