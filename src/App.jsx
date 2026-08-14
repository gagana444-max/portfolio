import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Timeline from './components/Timeline';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Reusable viewport fade-in wrapper
const FadeInSection = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
};

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme) {
      return storedTheme === 'dark';
    }
    return true;
  });

  // Toggle dark mode class on html tag
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen text-slate-650 bg-white dark:text-slate-350 dark:bg-slate-950 transition-colors duration-300 font-sans antialiased overflow-x-hidden">
      {/* Sticky Glass Navbar */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Main Sections */}
      <main className="w-full">
        
        {/* Centered Hero Section */}
        <Hero />

        {/* 3-Column Features Section */}
        <FadeInSection>
          <About />
        </FadeInSection>

        {/* Grouped Skills grid */}
        <FadeInSection>
          <Skills />
        </FadeInSection>

        {/* SaaS-style product projects list */}
        <FadeInSection>
          <Projects />
        </FadeInSection>

        {/* Academic Coursework & Milestones Timeline */}
        <FadeInSection>
          <Timeline />
        </FadeInSection>

        {/* Certificate licenses grid */}
        <FadeInSection>
          <Certifications />
        </FadeInSection>

        {/* Bordered Contact Form inputs */}
        <FadeInSection>
          <Contact />
        </FadeInSection>
        
      </main>

      {/* Structured Footer */}
      <Footer />
    </div>
  );
}
