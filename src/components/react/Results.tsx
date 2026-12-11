import React from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
const { ArrowUp } = LucideIcons as any;

const studentResults = [
  { name: "Student A", from: "61%", to: "92%", color: "bg-green-500" },
  { name: "Student B", from: "54%", to: "81%", color: "bg-blue-500" },
  { name: "Student C", from: "72%", to: "89%", color: "bg-primary-500" },
  { name: "Student D", from: "63%", to: "90%", color: "bg-indigo-500" }
];

export default function Results() {
  return (
    <section id="results" className="py-24 bg-primary-600 text-white overflow-hidden relative">
      {/* Abstract Background */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary-500/10 skew-x-12 transform origin-top-right -z-0" />

      <div className="container mx-auto px-4 sm:px-8 md:px-12 lg:px-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Beyond the Classroom */}
          <div className="relative">
             <div className="relative z-10">
                <h2 className="mb-6 sm:mb-8 text-white">Beyond the Classroom</h2>
                <div className="space-y-6 text-base sm:text-lg text-primary-50 leading-relaxed font-light">
                  <p>
                    Akshay Sir advocates for a balance between conceptual depth and consistent practice, steering away from rote learning.
                  </p>
                  <p>
                    His methodology transforms hesitant learners into confident achievers by building discipline and analytical prowess. He believes true education is not the learning of facts, but the training of the mind to think.
                  </p>
                </div>
             </div>
          </div>

          {/* Right: Academic Transformations */}
          <div>
            <div className="inline-flex items-center gap-2 text-primary-300 font-bold uppercase tracking-[0.2em] text-xs mb-8 sm:mb-10">
               <ArrowUp size={18} className="shrink-0" /> Academic Transformations
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {studentResults.map((res, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white/10 backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-white/20 flex items-center justify-between group hover:bg-white/20 transition-all"
                >
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 bg-white/20 rounded-xl flex items-center justify-center font-bold">
                      {res.name.split(" ")[1]}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] text-primary-200 uppercase tracking-[0.2em] font-bold mb-1">Score Boost</div>
                      <div className="text-xl sm:text-2xl font-bold tracking-tight whitespace-nowrap">{res.from} → <span className="text-primary-300">{res.to}</span></div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
