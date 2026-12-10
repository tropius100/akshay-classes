import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Star, GraduationCap, ArrowRight, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

const reviews = [
  { name: "Rahul Sharma", rating: 5, text: "Akshay Sir's teaching method is unique. My son's score in Maths improved from 65% to 92% within a year." },
  { name: "Priya Patil", rating: 5, text: "Personal attention is really what sets them apart. Best coaching classes in Kharghar for engineering subjects." },
  { name: "Sandeep Gupta", rating: 5, text: "Small batches help in clearing doubts instantly. Highly recommended for 10th and 12th boards." },
  { name: "Anita Desai", rating: 5, text: "Conceptual clarity is prioritized here. My daughter is now much more confident in Science." },
  { name: "Vikram Singh", rating: 5, text: "Excellent faculty and structured learning path. The progress tracking is very helpful for parents." }
];

export default function Hero() {
  return (
    <section className="pt-32 pb-12 px-6 overflow-hidden mesh-gradient min-h-[90vh] flex flex-col justify-center">
      <div className="container mx-auto max-w-5xl">
        {/* Trust Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center justify-center gap-4 mb-8 text-sm text-slate-500 font-medium"
        >
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-400" />
            {"Akshay Classes"}
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-400" />
            {"Kharghar, Sector 4"}
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-center leading-[1.1] mb-6 text-balance text-slate-900"
        >
          {" "}
          <span className="inline-flex items-center gap-3">
            Preparing
            <span className="inline-flex items-center justify-center w-10 h-10 md:w-14 md:h-14 rounded-full bg-primary-100/50 border border-primary-200">
              <GraduationCap className="w-5 h-5 md:w-7 md:h-7 text-primary-500" />
            </span>
            Students
          </span>{" "}
          for Academic Excellence
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center text-lg md:text-xl text-slate-600 max-w-3xl mx-auto mb-8 leading-relaxed font-light"
        >
        Akshay Sir ensures every student can reach their maximum potential through personalized coaching with an emphasis on individual growth
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row justify-center gap-4 mb-16"
        >
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 bg-primary-500 text-white px-8 py-4 rounded-full text-base font-bold hover:bg-primary-600 transition-all shadow-xl shadow-primary-500/20 hover:shadow-2xl hover:-translate-y-1"
          >
            Start Your Journey <ArrowRight size={18} />
          </a>
          <a
            href="tel:+917733081208"
            className="inline-flex items-center justify-center gap-2 glass-card text-slate-900 px-8 py-4 rounded-full text-base font-bold hover:bg-white/50 transition-all border border-slate-200"
          >
            <Phone size={18} /> Book a Call
          </a>
        </motion.div>
      </div>

      {/* Reviews Ticker Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="relative w-full mt-12"
      >
        <div className="flex overflow-hidden group">
          <div className="flex animate-scroll-seamless whitespace-nowrap">
            <div className="flex gap-6 shrink-0 pr-6">
              {reviews.map((review, index) => (
                <ReviewCard key={`set1-${index}`} review={review} />
              ))}
            </div>
            <div className="flex gap-6 shrink-0 pr-6">
              {reviews.map((review, index) => (
                <ReviewCard key={`set2-${index}`} review={review} />
              ))}
            </div>
          </div>
        </div>
        
        {/* Gradient overlays for the ticker */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#f8fafc] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#f8fafc] to-transparent z-10 pointer-events-none" />
      </motion.div>

      {/* Trust Footer Section */}
      <div className="container mx-auto max-w-5xl mt-12 px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-8 pt-8 border-t border-slate-200"
        >
          <div className="text-center md:text-left">
            <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">
              Trusted by Hundreds of Families
            </h3>
            <p className="text-slate-500 text-sm md:text-base font-light">
              Real feedback from students who transformed their academic journey with us.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6 md:gap-10">
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-2xl font-bold text-slate-900 flex items-center justify-end gap-1">
                  5.0 <Star size={20} fill="#EAB308" className="text-yellow-500" />
                </div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Google Rating</div>
              </div>
              <div className="w-px h-10 bg-slate-200 hidden sm:block" />
              <div className="text-left">
                <div className="text-2xl font-bold text-slate-900">150+</div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Verified Reviews</div>
              </div>
            </div>
            
            <a 
              href="https://www.google.com/search?q=Akshay+Classes+Kharghar#lrd=0x3be7c1e55d677d27:0x5d46101d24c08e50,1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary-500 font-bold hover:text-primary-600 transition-colors group"
            >
              View All Reviews <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ReviewCard({ review }: { review: typeof reviews[0] }) {
  return (
    <div className="inline-block w-[350px] p-6 glass-card border border-white/50 bg-white/30 backdrop-blur-md shrink-0">
      <div className="flex items-center gap-1 mb-3 text-yellow-500">
        {[...Array(review.rating)].map((_, i) => (
          <Star key={i} size={14} fill="currentColor" />
        ))}
        <span className="ml-2 text-xs font-bold text-slate-400 uppercase tracking-tighter">Google Review</span>
      </div>
      <p className="text-slate-700 text-sm whitespace-normal leading-relaxed mb-4 font-light italic">
        "{review.text}"
      </p>
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-xs border border-primary-200">
          {review.name.charAt(0)}
        </div>
        <div className="text-xs font-bold text-slate-900">{review.name}</div>
      </div>
    </div>
  );
}
