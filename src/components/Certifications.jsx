import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2 } from 'lucide-react';

const certificationsData = [
  {
    title: 'Project Scope and Schedule Management',
    issuer: 'Centre for Open & Distance Learning (CODL), University of Moratuwa, Dept. of Civil Engineering',
    date: 'Verified Credentials'
  },
  {
    title: 'Python for Beginners',
    issuer: 'CODL, University of Moratuwa, Dept. of Computer Science & Engineering',
    date: 'Feb 2026'
  },
  {
    title: 'Web Design for Beginners',
    issuer: 'CODL, University of Moratuwa, Dept. of Information Technology',
    date: 'Verified Credentials'
  },
  {
    title: 'Learning Data Analytics: 1 Foundations',
    issuer: 'LinkedIn Learning',
    date: 'Jul 2026'
  },
  {
    title: 'Learning Docker',
    issuer: 'LinkedIn Learning',
    date: 'Jul 2026'
  },
  {
    title: 'Introduction to Career Skills in Data Analytics',
    issuer: 'LinkedIn Learning',
    date: 'Verified Credentials'
  },
  {
    title: 'hackX Jr. 9.0 — Hackathon Organizer',
    issuer: 'University of Kelaniya',
    date: 'Organizer Milestone'
  }
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Section Heading */}
        <div className="text-center">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">
            Certifications
          </h2>
          <div className="w-12 h-1 bg-blue-600 rounded-full mx-auto mt-4"></div>
        </div>

        {/* Grid List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              className="glass-card p-6 rounded-2xl border border-slate-200/80 dark:border-slate-850/80 shadow-soft hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between text-left"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="p-2.5 rounded-xl bg-blue-50 dark:bg-slate-900 text-blue-600 dark:text-blue-400">
                    <Award size={18} />
                  </span>
                  <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-500 uppercase tracking-wide">
                    <CheckCircle2 size={12} />
                    Verified
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 dark:text-white text-xl sm:text-2xl leading-snug mb-2">
                  {cert.title}
                </h3>
                
                <p className="text-base font-semibold text-slate-500 dark:text-slate-400">
                  {cert.issuer}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/60 text-sm font-semibold text-slate-450 dark:text-slate-450 tracking-wide">
                Issued: {cert.date}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
