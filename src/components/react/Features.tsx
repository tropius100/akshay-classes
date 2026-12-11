import React from 'react';
import { motion } from 'framer-motion';

const features = [
  {
    title: "Personal Attention",
    description: "Every student's progress is tracked individually.",
    illustration: (
      <svg viewBox="0 0 600 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <rect width="600" height="240" fill="#F0F7FF" />
        <defs>
          <pattern id="attention-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#DCEBFF" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="600" height="240" fill="url(#attention-grid)" />

        {/* Individual Student Progress Cards */}
        {[
          { x: 100, color: "#3F6BD1", bg: "#E0E9FE", barWidth: 68 },
          { x: 242, color: "#10B981", bg: "#D1FAE5", barWidth: 76 },
          { x: 384, color: "#6366F1", bg: "#E0E7FF", barWidth: 62 },
        ].map((student, i) => (
          <g key={i}>
            <rect
              x={student.x}
              y="54"
              width="116"
              height="132"
              rx="14"
              fill="white"
              stroke="#D1E5FF"
              strokeWidth="1.5"
            />
            {/* Student Avatar */}
            <circle cx={student.x + 58} cy="96" r="18" fill={student.bg} />
            <circle cx={student.x + 58} cy="91" r="6" fill={student.color} />
            <path
              d={`M ${student.x + 46} 107 C ${student.x + 46} 100, ${student.x + 70} 100, ${student.x + 70} 107`}
              fill={student.color}
            />
            {/* Student Name Placeholder */}
            <rect x={student.x + 30} y="126" width="56" height="6" rx="3" fill="#CBD5E1" />
            {/* Progress Bar Track */}
            <rect x={student.x + 18} y="148" width="80" height="8" rx="4" fill="#E2E8F0" />
            {/* Animated Individual Progress Bar */}
            <motion.rect
              x={student.x + 18}
              y="148"
              height="8"
              rx="4"
              fill={student.color}
              initial={{ width: 24 }}
              animate={{ width: [24, student.barWidth, student.barWidth, 24] }}
              transition={{
                duration: 4.5,
                times: [0, 0.45, 0.85, 1],
                delay: i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            {/* Status Indicator */}
            <circle cx={student.x + 98} cy="72" r="5" fill={student.bg} />
            <circle cx={student.x + 98} cy="72" r="2.5" fill={student.color} />
          </g>
        ))}

        {/* Sliding Mentor Focus Ring */}
        <motion.g
          animate={{ x: [0, 0, 142, 142, 284, 284, 0] }}
          transition={{
            duration: 6,
            times: [0, 0.24, 0.34, 0.58, 0.68, 0.92, 1],
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <rect
            x="96"
            y="50"
            width="124"
            height="140"
            rx="17"
            stroke="#3F6BD1"
            strokeWidth="2.5"
            fill="#3F6BD1"
            fillOpacity="0.05"
          />
          <circle cx="158" cy="36" r="5" fill="#3F6BD1" />
          <motion.circle
            cx="158"
            cy="36"
            r="9"
            stroke="#3F6BD1"
            strokeWidth="1.5"
            fill="none"
            animate={{ scale: [0.8, 1.4, 0.8], opacity: [0.8, 0, 0.8] }}
            style={{ originX: "158px", originY: "36px" }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.g>
      </svg>
    )
  },
  {
    title: "Concept-Based Teaching",
    description: "Focus on understanding rather than rote learning.",
    illustration: (
      <svg viewBox="0 0 600 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <rect width="600" height="240" fill="#F8F5FF" />
        {/* Puzzle Grid */}
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E9E2FF" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="600" height="240" fill="url(#grid)" />
        
        {/* Puzzle Pieces - Centered by setting x-coordinates relative to 300 */}
        <motion.g
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          transform="translate(100, 0)"
        >
          {/* Main Piece Cluster centered at 300 */}
          {/* (Relative coords: 160-240 cluster + translate(100) = 260-340. Center is 300.) */}
          <path d="M160 80H200V120H160V105C155 105 155 95 160 95V80Z" fill="#8B5CF6" opacity="0.8" />
          <path d="M200 80H240V95C245 95 245 105 240 105V120H200V80Z" fill="#C4B5FD" opacity="0.6" />
          <path d="M160 120H175C175 125 185 125 185 120H200V160H160V120Z" fill="#A78BFA" opacity="0.9" />
          <path d="M200 120H240V160H225C225 155 215 155 215 160H200V120Z" fill="#DDD6FE" opacity="0.7" />
          
          {/* Scattered pieces adjusted for balance */}
          <motion.path 
            animate={{ y: [0, -8, 0], rotate: [0, 8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            d="M60 60H90V90H60V60Z" fill="#8B5CF6" opacity="0.3" 
          />
          <motion.path 
            animate={{ y: [0, 8, 0], rotate: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            d="M310 140H340V170H310V140Z" fill="#A78BFA" opacity="0.3" 
          />
          <motion.path 
            animate={{ x: [0, 10, 0], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            d="M360 50H380V70H360V50Z" fill="#C4B5FD" opacity="0.4" 
          />
        </motion.g>
      </svg>
    )
  },
  {
    title: "Regular Tests",
    description: "Weekly assessments to monitor and improve performance.",
    illustration: (
      <svg viewBox="0 0 600 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <rect width="600" height="240" fill="#F0FDF4" />
        <defs>
          <pattern id="test-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#DCFCE7" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="600" height="240" fill="url(#test-grid)" />
        
        <g transform="translate(100, 20)">
          {[60, 100, 140, 180, 150, 190, 220].map((height, i) => (
            <motion.rect
              key={i}
              x={60 + i * 45}
              y={180 - height * 0.6}
              width="25"
              height={height * 0.6}
              rx="4"
              fill={i % 2 === 0 ? "#22C55E" : "#86EFAC"}
              opacity={0.4 + (i * 0.1)}
              initial={{ height: 0, y: 180 }}
              whileInView={{ height: height * 0.6, y: 180 - height * 0.6 }}
              animate={{ 
                opacity: [0.4 + (i * 0.1), 0.8, 0.4 + (i * 0.1)],
              }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
              viewport={{ once: true }}
            />
          ))}
        </g>
        
        {/* Trend line - Drawing itself upward */}
        <motion.path
          d="M160 180 L205 160 L250 140 L295 110 L340 120 L385 90 L430 70"
          stroke="#10B981"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: [0, 1, 1, 0] }}
          transition={{ 
            duration: 4,
            times: [0, 0.6, 0.9, 1],
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Glowing point at the end of the line */}
        <motion.circle
          r="4"
          fill="#10B981"
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: [0, 1, 1, 0],
            cx: [160, 430, 430, 160],
            cy: [180, 70, 70, 180]
          }}
          transition={{ 
            duration: 4,
            times: [0, 0.6, 0.9, 1],
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <animate attributeName="r" values="4;6;4" dur="1s" repeatCount="indefinite" />
        </motion.circle>
      </svg>
    )
  },
  {
    title: "Strong Foundations",
    description: "Building core concepts for long-term academic success.",
    illustration: (
      <svg viewBox="0 0 600 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <rect width="600" height="240" fill="#FFFBEB" />
        <defs>
          <pattern id="found-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#FEF3C7" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="600" height="240" fill="url(#found-grid)" />

        <g transform="translate(300, 180)">
          {/* Base */}
          <motion.rect
            x="-80" y="-30" width="160" height="30" rx="4" fill="#F59E0B"
            initial={{ scale: 0 }} whileInView={{ scale: 1 }}
            animate={{ 
              y: [0, -3, 0],
              scale: [1, 1.02, 1]
            }}
            transition={{ 
              scale: { duration: 0.5 },
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
            }}
          />
          {/* Middle */}
          <motion.rect
            x="-50" y="-70" width="100" height="30" rx="4" fill="#FBBF24"
            initial={{ scale: 0 }} whileInView={{ scale: 1 }}
            animate={{ 
              y: [0, -6, 0],
              scale: [1, 1.03, 1]
            }}
            transition={{ 
              scale: { duration: 0.5, delay: 0.2 },
              y: { duration: 5, repeat: Infinity, ease: "easeInOut" }
            }}
          />
          {/* Top */}
          <motion.rect
            x="-25" y="-110" width="50" height="30" rx="4" fill="#FCD34D"
            initial={{ scale: 0 }} whileInView={{ scale: 1 }}
            animate={{ 
              y: [0, -9, 0],
              scale: [1, 1.05, 1]
            }}
            transition={{ 
              scale: { duration: 0.5, delay: 0.4 },
              y: { duration: 6, repeat: Infinity, ease: "easeInOut" }
            }}
          />
          
          {/* Floating elements */}
          <motion.circle 
            animate={{ 
              y: [-80, -95, -80],
              opacity: [0.3, 0.7, 0.3],
              scale: [1, 1.2, 1]
            }} 
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            cx="-120" cy="-80" r="8" fill="#F59E0B" 
          />
          <motion.circle 
            animate={{ 
              y: [-120, -100, -120],
              opacity: [0.3, 0.7, 0.3],
              scale: [1, 1.3, 1]
            }} 
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            cx="120" cy="-120" r="12" fill="#FBBF24" 
          />
        </g>
      </svg>
    )
  }
];

export default function Features() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Why Choose Akshay Classes?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-lg max-w-2xl mx-auto"
          >
            We combine traditional teaching values with modern methodologies to ensure every student reaches their full potential.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group overflow-hidden rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500"
            >
              {/* Illustration Top Part */}
              <div className="aspect-[16/7] overflow-hidden bg-slate-50 relative">
                {feature.illustration}
              </div>

              {/* Content Bottom Part */}
              <div className="p-6 bg-[#1C1D1F] text-white">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary-300 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
