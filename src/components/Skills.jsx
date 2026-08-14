import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  LayoutTemplate,
  Server,
  Database,
  Wrench,
  Cloud,
  FileSpreadsheet,
  Cpu
} from 'lucide-react';

const skillCategories = [
  {
    title: 'Languages',
    icon: <Code2 size={18} />,
    skills: ['Kotlin', 'JavaScript/TypeScript', 'Python', 'C++', 'SQL']
  },
  {
    title: 'Frontend',
    icon: <LayoutTemplate size={18} />,
    skills: ['React', 'Tailwind CSS', 'Figma']
  },
  {
    title: 'Backend',
    icon: <Server size={18} />,
    skills: ['FastAPI', 'Node.js']
  },
  {
    title: 'Databases',
    icon: <Database size={18} />,
    skills: ['MySQL', 'Supabase (PostgreSQL)']
  },
  {
    title: 'Tools & Platforms',
    icon: <Wrench size={18} />,
    skills: [
      'Docker',
      'Docker Compose',
      'Git/GitHub',
      'GitHub Actions (CI/CD)',
      'Android Studio',
      'n8n'
    ]
  },
  {
    title: 'Cloud & Deployment',
    icon: <Cloud size={18} />,
    skills: ['Render', 'Railway', 'Vercel']
  },
  {
    title: 'Project Management',
    icon: <FileSpreadsheet size={18} />,
    skills: [
      'Requirements gathering',
      'Scope & schedule management',
      'Stakeholder documentation'
    ]
  },
  {
    title: 'Other',
    icon: <Cpu size={18} />,
    skills: [
      'Embedded systems (ESP32-C3, MPU6050)',
      'REST API design',
      'Agile/team collaboration'
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-100 dark:border-slate-900 bg-white dark:bg-slate-950 bg-dot-pattern">
      <div className="relative z-10 max-w-6xl mx-auto space-y-12">
        
        {/* Section Heading */}
        <div className="text-center">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">
            Skills &amp; Expertise
          </h2>
          <div className="w-12 h-1 bg-blue-600 rounded-full mx-auto mt-4"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="glass-card p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 shadow-soft hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Header Icon + Title */}
                <div className="flex items-center gap-3.5 mb-5 border-b border-slate-100 dark:border-slate-850 pb-3">
                  <div className="p-2 rounded-xl bg-blue-50 dark:bg-slate-900 text-blue-600 dark:text-blue-400">
                    {category.icon}
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-xl tracking-wide">
                    {category.title}
                  </h3>
                </div>

                {/* Skills tags list */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {category.skills.map((skill, sIdx) => (
                    <motion.div
                      key={sIdx}
                      whileHover={{ scale: 1.04 }}
                      className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-blue-600 hover:text-white dark:bg-slate-900 dark:hover:bg-blue-600 dark:text-slate-200 dark:hover:text-white text-sm font-semibold cursor-default transition-all duration-200 border border-slate-200/80 dark:border-slate-800/80 hover:border-transparent dark:hover:border-transparent shadow-sm"
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
