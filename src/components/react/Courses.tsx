import React from 'react';
import * as LucideIcons from 'lucide-react';
const { BookOpen, GraduationCap, Trophy, Ruler, Calculator } = LucideIcons as any;
import { motion } from 'framer-motion';

const courses = [
  {
    title: "Classes 6th – 10th",
    subjects: ["Maths", "Science", "Social Studies", "English"],
    icon: BookOpen,
    color: "bg-blue-100 text-blue-600"
  },
  {
    title: "Classes 11th – 12th",
    subjects: ["Physics", "Chemistry", "Mathematics"],
    icon: GraduationCap,
    color: "bg-purple-100 text-purple-600"
  },
  {
    title: "Olympiad & NTSE",
    subjects: ["Mental Ability", "Advanced Science", "Advanced Maths"],
    icon: Trophy,
    color: "bg-orange-100 text-orange-600"
  },
  {
    title: "Competitive Exams",
    subjects: ["JEE Mains", "NEET", "MHT-CET"],
    icon: Target,
    color: "bg-red-100 text-red-600"
  },
  {
    title: "Civil Engineering",
    subjects: ["Structural Analysis", "Geotech", "Transportation"],
    icon: Ruler,
    color: "bg-green-100 text-green-600"
  },
  {
    title: "Engineering First Year",
    subjects: ["Engineering Drawing", "Applied Maths", "Core Subjects"],
    icon: Calculator,
    color: "bg-indigo-100 text-indigo-600"
  }
];

function Target({ size, className }: { size: number, className: string }) {
  return <GraduationCap size={size} className={className} />;
}

export default function Courses() {
  return (
    <section id="courses" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-8 md:px-12 lg:px-16">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="mb-6">Courses & Programs</h2>
          <p className="text-lg text-slate-600 font-light">
            Specialized coaching for all academic levels, from foundation school years to professional engineering degrees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              className="glass-card p-8 hover:bg-white/60 transition-all group"
            >
              <div className={`w-16 h-16 bg-primary-100 text-primary-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                <course.icon size={32} />
              </div>
              
              <h3 className="text-xl font-bold mb-4 text-slate-900 uppercase tracking-tight">{course.title}</h3>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {course.subjects.map((sub, j) => (
                  <span key={j} className="px-3 py-1 bg-white/50 text-slate-500 rounded-lg text-[10px] font-bold uppercase tracking-wider border border-slate-100">
                    {sub}
                  </span>
                ))}
              </div>

              <a 
                href="#contact" 
                className="inline-flex items-center gap-2 text-primary-500 font-bold hover:gap-3 transition-all text-sm uppercase tracking-widest"
              >
                Inquire Now <BookOpen size={18} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
