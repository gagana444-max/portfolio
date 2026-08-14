import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Target, Heart, Code } from 'lucide-react';

const technicalAreas = [
  "Full-stack web development",
  "Mobile app development (Android/Kotlin)",
  "Workflow automation (n8n)",
  "Applied AI/agentic workflows"
];

export default function About() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Section Heading */}
        <div className="text-center">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">
            About Me
          </h2>
          <div className="w-12 h-1 bg-blue-600 rounded-full mx-auto mt-4"></div>
        </div>

        {/* 2-Column Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Block: Bio narrative */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div className="glass-card p-8 rounded-2xl shadow-soft hover:-translate-y-0.5 transition-transform duration-300 border border-slate-200/80 dark:border-slate-800/80 flex-grow flex flex-col justify-center">
              <div className="flex flex-col md:flex-row gap-6 items-center">
                <div className="flex-grow">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-xl bg-blue-50 dark:bg-slate-900 text-blue-600 dark:text-blue-400">
                      <BookOpen size={20} />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                      Background
                    </h3>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-base md:text-lg">
                    I'm currently a Level 2 Information Management undergraduate at the University of Kelaniya, with hands-on experience across the full stack — React and Tailwind on the frontend, FastAPI and MySQL on the backend, and Kotlin for native Android development. I also have experience in C++ and project management, and I've worked on both team projects and solo client work, staying involved in every layer of a product rather than just one part of the stack.
                  </p>
                </div>
                <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 flex-shrink-0 relative group">
                  {/* Subtle Background Glow */}
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-blue-600 to-indigo-500 opacity-15 blur-md group-hover:opacity-25 transition duration-500 pointer-events-none"></div>
                  <div className="relative w-full h-full rounded-full overflow-hidden shadow-md border-2 border-slate-200 dark:border-slate-800/60 bg-white dark:bg-slate-900">
                    <img
                      src="/images/profile.png"
                      alt="Gagana Kaveshwara Small Profile Photo"
                      className="w-full h-full object-cover object-top select-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Block: Goals & Interests */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6 flex flex-col justify-between"
          >
            {/* Goals */}
            <div className="glass-card p-6 rounded-2xl shadow-soft hover:-translate-y-0.5 transition-transform duration-300 border border-slate-200/80 dark:border-slate-800/80 flex-grow flex flex-col justify-center">
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="p-1.5 rounded-lg bg-blue-50 dark:bg-slate-900 text-blue-600 dark:text-blue-400">
                  <Target size={18} />
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                  Career Goals
                </h4>
              </div>
              <p className="text-slate-700 dark:text-slate-350 text-base leading-relaxed">
                Looking to grow into a Business Analyst or full-stack developer role where I can bridge technical execution with business problem-solving.
              </p>
            </div>

            {/* Interests */}
            <div className="glass-card p-6 rounded-2xl shadow-soft hover:-translate-y-0.5 transition-transform duration-300 border border-slate-200/80 dark:border-slate-800/80 flex-grow flex flex-col justify-center">
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="p-1.5 rounded-lg bg-blue-50 dark:bg-slate-900 text-blue-600 dark:text-blue-400">
                  <Heart size={18} />
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                  Interests
                </h4>
              </div>
              <p className="text-slate-700 dark:text-slate-350 text-base leading-relaxed">
                Crypto trading, hackathon organizing, and exploring how AI and automation can streamline everyday workflows.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Technical Focus Area Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-3 justify-center">
            <Code size={20} className="text-blue-650 dark:text-blue-400" />
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Technical Focus Areas
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            {technicalAreas.map((area, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/65 shadow-soft hover:-translate-y-0.5 transition-all duration-300 text-center flex items-center justify-center font-sans text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-200"
              >
                {area}
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
