import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Star, GraduationCap, ArrowRight, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

const reviews = [
  {
    name: "Nikhil Gupta",
    rating: 5,
    text: "I completed my 10th from Akshay Classes and got good grades. Akshay sir is very friendly and supportive, and creates a positive and joyful environment for his students. His guidance and motivation played an important role in improving my grades and boosting my confidence. Highly recommended."
  },
  {
    name: "Shubhangi Nakhawa",
    rating: 5,
    text: "As a parent, I am very happy with Akshay Classes. My child's confidence, discipline, and academic performance improved greatly. Akshay Sir is friendly, supportive, and teaches very well. Highly recommended!"
  },
  {
    name: "Tanish Nakhawa",
    rating: 5,
    text: "I completed my 10th standard at Akshay Classes and scored good marks. Akshay Sir is very friendly, teaches excellently, and always supports students. Highly recommended!"
  },
  {
    name: "Aayush Jadhav",
    rating: 5,
    text: "I have been studying from past 4 years at Akshay classes, it has been a very memorable moment in my life. Akshay sir taught how to study with various strategies. Even I cleared my 10th grade with good marks. Sir always teaches from the basics."
  },
  {
    name: "Kapilkumar T",
    rating: 5,
    text: "Akshay classes has the right batch size and mentoring for students. Akshay Sir has excellent teaching skills and immense knowledge, Sir has the ability to boost confidence and instill self belief in the students. As a parent we are happy to see our son's progress."
  },
  {
    name: "Sumedh Sonavane",
    rating: 5,
    text: "Amazing teaching and a friendly environment. The concepts are explained clearly. I have been attending these classes for many years and my academic scores have improved. Whenever I have doubts, they are explained patiently. Highly recommended!!"
  },
  {
    name: "Sujata Sonavane",
    rating: 5,
    text: "A wonderful learning environment. My child's confidence and academic performance have improved. Excellent guidance, teaching is clear, engaging and supportive."
  }
];

export default function Hero() {
  return (
    <section className="pt-40 sm:pt-44 pb-12 px-6 overflow-hidden mesh-gradient min-h-[90vh] flex flex-col justify-center">
      <div className="container mx-auto max-w-5xl">
        {/* Trust Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 mb-6 sm:mb-8 text-xs sm:text-sm text-slate-500 font-medium"
        >
          <span className="inline-flex items-center gap-2 whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-400 shrink-0" />
            {"Akshay Classes"}
          </span>
          <span className="inline-flex items-center gap-2 whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-400 shrink-0" />
            {"Kharghar, Sector 4"}
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-center leading-[1.15] md:leading-[1.1] mb-6 text-balance text-slate-900"
        >
          Preparing{" "}
          <span className="inline-flex items-center justify-center align-middle mx-1 md:mx-2 w-9 h-9 sm:w-11 sm:h-11 md:w-14 md:h-14 rounded-full bg-primary-100/50 border border-primary-200 -translate-y-0.5">
            <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 md:w-7 md:h-7 text-primary-500" />
          </span>{" "}
          Students for Academic Excellence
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
            Enroll Now <ArrowRight size={18} />
          </a>
          <a
            href="tel:+917733081208"
            className="inline-flex items-center justify-center gap-2 glass-card text-slate-900 px-8 py-4 rounded-full text-base font-bold bg-white/70 hover:bg-white transition-all border border-slate-200 shadow-lg shadow-slate-900/5 hover:-translate-y-1"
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
        <div className="absolute inset-y-0 left-0 w-6 sm:w-16 md:w-32 bg-gradient-to-r from-[#f8fafc] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-6 sm:w-16 md:w-32 bg-gradient-to-l from-[#f8fafc] to-transparent z-10 pointer-events-none" />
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
              <div className="w-px h-10 bg-slate-200" />
              <div className="text-left">
                <div className="text-2xl font-bold text-slate-900">150+</div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Satisfied Parents</div>
              </div>
            </div>
            
            <a 
              href="https://www.google.com/search?q=Akshay+Classes+Kharghar&oq=akshay&ie=UTF-8#lrd=0x3be7c396705e5fe1:0x9c7d54507ddc20e,1,,,,"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary-500 font-bold hover:text-primary-600 transition-colors group whitespace-nowrap shrink-0"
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
    <div className="flex flex-col justify-between w-[272px] min-[360px]:w-[310px] sm:w-[370px] p-5 sm:p-6 glass-card border border-white/50 bg-white/30 backdrop-blur-md shrink-0">
      <div>
        <div className="flex items-center gap-1 mb-3 text-yellow-500">
          {[...Array(review.rating)].map((_, i) => (
            <Star key={i} size={14} fill="currentColor" />
          ))}
          <span className="ml-2 text-xs font-bold text-slate-400 uppercase tracking-tighter">Google Review</span>
        </div>
        <p className="text-slate-700 text-sm whitespace-normal leading-relaxed mb-4 font-light italic">
          "{review.text}"
        </p>
      </div>
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-xs border border-primary-200">
          {review.name.charAt(0)}
        </div>
        <div className="text-xs font-bold text-slate-900">{review.name}</div>
      </div>
    </div>
  );
}
