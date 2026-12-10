import React from 'react';
import * as LucideIcons from 'lucide-react';
const { Star, Quote } = LucideIcons as any;
import { motion } from 'framer-motion';

const reviews = [
  { name: "Rahul Sharma", rating: 5, text: "Akshay Sir's teaching method is unique. My son's score in Maths improved from 65% to 92% within a year." },
  { name: "Priya Patil", rating: 5, text: "Personal attention is really what sets them apart. Best coaching classes in Kharghar for engineering subjects." },
  { name: "Sandeep Gupta", rating: 5, text: "Small batches help in clearing doubts instantly. Highly recommended for 10th and 12th boards." },
  { name: "Anita Desai", rating: 5, text: "Conceptual clarity is prioritized here. My daughter is now much more confident in Science." },
  { name: "Vikram Singh", rating: 5, text: "Excellent faculty and structured learning path. The progress tracking is very helpful for parents." }
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-8 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          {/* Left: Rating Display */}
          <div className="lg:col-span-1">
            <h2 className="mb-6 text-slate-900">
              Trusted by Hundreds of Families
            </h2>
            <p className="text-lg text-slate-600 mb-8 font-light">
              Real feedback from students who transformed their academic journey with us.
            </p>
            
            <div className="glass-card p-10 flex flex-col items-center text-center border-primary-100">
              <div className="text-6xl font-bold text-primary-600 mb-2 tracking-tighter">5.0</div>
              <div className="flex gap-1 mb-6 text-primary-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} fill="currentColor" size={24} />
                ))}
              </div>
              <div className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-1">Google Rating</div>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">150+ Verified Reviews</p>
              <a 
                href="https://share.google/OXtmDSZHcMWUjXkMM" 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-8 bg-slate-900 text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-slate-800 transition-all"
              >
                View All Reviews
              </a>
            </div>
          </div>

          {/* Right: Review Cards (Infinite Scroll feel) */}
          <div className="lg:col-span-2 relative">
             <div className="flex gap-6 overflow-x-auto pb-10 no-scrollbar snap-x snap-mandatory">
                {reviews.map((review, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ y: -5 }}
                    className="min-w-[300px] md:min-w-[420px] snap-center glass-card p-10 relative bg-white/40"
                  >
                    <Quote className="absolute top-8 right-10 text-primary-100 h-10 w-10 opacity-50" />
                    <div className="flex gap-0.5 mb-6 text-primary-500">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} fill="currentColor" size={14} />
                      ))}
                    </div>
                    <p className="text-slate-700 text-lg mb-8 relative z-10 font-light leading-relaxed">
                      "{review.text}"
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary-500 text-white rounded-full flex items-center justify-center font-bold shadow-lg shadow-primary-500/20">
                        {review.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">{review.name}</div>
                        <div className="text-[10px] text-primary-500 font-bold uppercase tracking-widest">Verified Student</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
             </div>
             
             {/* Gradient fade for scroll */}
             <div className="absolute top-0 right-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent pointer-events-none hidden md:block" />
          </div>
        </div>
      </div>
    </section>
  );
}
