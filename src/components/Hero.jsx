import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

export default function Hero() {
  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[85svh] flex flex-col items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-white dark:bg-slate-950"
    >
      {/* Background Graphic Shape */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute -top-[10%] left-[50%] -translate-x-[50%] w-[50rem] h-[25rem] rounded-full bg-gradient-to-b from-blue-550/10 to-transparent dark:from-blue-900/10 blur-[90px]"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center w-full">
        
        {/* Left Column: Text & CTAs */}
        <div className="col-span-1 md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left space-y-6 order-2 md:order-1">
          {/* Subheadline Tag */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-755 dark:bg-blue-900/20 dark:text-blue-450 text-sm font-bold tracking-wide"
          >
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
            IM Student @ University of Kelaniya
          </motion.div>

          {/* Headline Hierarchy */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.1] max-w-3xl">
              Gagana{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
                Kaveshwara
              </span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl font-medium text-slate-500 dark:text-slate-400">
              (Full-Stack &amp; Mobile Developer)
            </p>
          </div>

          {/* Intro Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-slate-650 dark:text-slate-355 leading-relaxed max-w-2xl"
          >
            I'm an Information Management undergraduate who builds full-stack web and mobile applications — from database design to UI. I enjoy turning real-world problems into working products, whether that's a task management system, a wearable posture tracker, or a booking system for a local business.
          </motion.p>

          {/* Action buttons (three pill buttons now, including Download CV) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="flex flex-col sm:flex-row items-center gap-3.5 pt-4 w-full sm:w-auto"
          >
            <button
              onClick={() => handleScrollTo('projects')}
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 hover:-translate-y-0.5 transition-all duration-200 text-sm tracking-wide cursor-pointer"
            >
              View Projects
              <ArrowRight size={16} />
            </button>
            
            <a
              href="/Gagana_Kaveshwara_CV.pdf"
              download="Gagana_Kaveshwara_CV.pdf"
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold flex items-center justify-center gap-2 shadow-lg hover:-translate-y-0.5 transition-all duration-200 text-sm tracking-wide border border-transparent dark:border-slate-200/10"
            >
              <Download size={15} />
              Download CV
            </a>

            <button
              onClick={() => handleScrollTo('contact')}
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-850 text-slate-800 dark:text-slate-100 font-semibold flex items-center justify-center gap-2 border border-slate-200 dark:border-slate-800 hover:-translate-y-0.5 transition-all duration-200 text-sm tracking-wide cursor-pointer"
            >
              Contact Me
            </button>
          </motion.div>
        </div>

        {/* Right Column: Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="col-span-1 md:col-span-5 flex justify-center order-1 md:order-2 w-full"
        >
          <div className="relative group flex items-center justify-center">
            {/* Ambient Background Glow */}
            <div className="absolute -inset-2.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-500 opacity-20 blur-2xl group-hover:opacity-30 transition duration-1000 group-hover:duration-200 pointer-events-none"></div>
            
            {/* The Image Container */}
            <div className="relative w-56 h-56 sm:w-68 sm:h-68 md:w-76 md:h-76 lg:w-88 lg:h-88 rounded-full overflow-hidden shadow-2xl border-4 border-white dark:border-slate-900 bg-white dark:bg-slate-900 flex-shrink-0 transition-transform duration-300 group-hover:scale-[1.01]">
              <img
                src="/images/profile.png"
                alt="Gagana Kaveshwara Profile Photo"
                className="w-full h-full object-cover object-top select-none"
                loading="eager"
              />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
