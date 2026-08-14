import React, { useState } from 'react';
import { ExternalLink, FolderGit2, X, AlertTriangle, ArrowRight, Layers, Cpu, Globe } from 'lucide-react';
import { GithubIcon } from './Icons';

const projectsData = [
  {
    id: 'tms',
    title: 'Task Management System (TMS)',
    shortDesc: 'A team task creation, assignment, and status tracking workspace.',
    longDesc: 'A full-stack task management platform built as a 5-person group project. Supports task creation, assignment, and status tracking across a team, boosting overall development cycle transparency.',
    tech: ['React', 'Vite', 'Tailwind', 'FastAPI', 'MySQL', 'Docker'],
    contribution: [
      'Fixed a critical production database connection bug by resolving hardcoded cloud DB URLs.',
      'Added SQLAlchemy auto-table creation schema scripts.',
      'Built the full Projects module end-to-end (backend models, controllers, API routes, and the frontend workspace page).',
      'Patched a core task status ENUM validation bug.',
      'Coordinated cloud deployment strategies on Render and Railway.'
    ],
    github: 'https://github.com/gagana444-max/task-management-system.git',
    live: null,
    gradient: 'from-blue-600 to-indigo-650 text-blue-500',
    icon: <Globe className="w-12 h-12 text-white/90" />,
    tags: ['Web', 'Group Project'],
    status: null
  },
  {
    id: 'alino',
    title: 'Alino — PostureGuard',
    shortDesc: 'Smart wearable posture-correction device and companion mobile app.',
    longDesc: 'A smart wearable posture-correction device (ESP32-C3, MPU6050 motion sensor, vibration motor) paired with a companion mobile app that alerts users in real-time when their posture slips.',
    tech: ['ESP32-C3', 'MPU6050', 'Firmware', 'Android Kotlin'],
    contribution: [
      'Led client survey research capturing 115 comprehensive data responses.',
      'Conducted competitive product analyses and designed the retail pricing structure.',
      'Constructed detailed investor decks for supply chain operations, logistics management, and exhibition day presentations.'
    ],
    github: null,
    live: null,
    gradient: 'from-emerald-600 to-teal-650 text-emerald-500',
    icon: <Cpu className="w-12 h-12 text-white/90" />,
    tags: ['IoT', 'Hardware'],
    status: null
  },
  {
    id: 'driving',
    title: 'Driving School Management System',
    shortDesc: 'Client portal digitizing instructor scheduling and learner records.',
    longDesc: 'A solo digitizing project built for Susantha Learners to streamline and audit schedules, instructors, payments, and learner accounts. Currently in the discovery and requirement engineering phase.',
    tech: ['React', 'Tailwind CSS', 'Supabase', 'Vercel'],
    contribution: [
      'Identified critical bottlenecks in current administrative workflows through on-site interviews.',
      'Designed a secure role matrix split across 4 personas: Admin, Staff, Instructor, and Learner.',
      'Formulated high-fidelity system flowcharts and stakeholder software requirement specs.'
    ],
    github: null,
    live: null,
    status: 'In Progress',
    gradient: 'from-violet-600 to-fuchsia-650 text-violet-500',
    icon: <Layers className="w-12 h-12 text-white/90" />,
    tags: ['Web', 'Solo Client Project']
  }
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Section Heading */}
        <div className="text-center">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">
            Projects
          </h2>
          <div className="w-12 h-1 bg-blue-600 rounded-full mx-auto mt-4"></div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project) => (
            <div
              key={project.id}
              className="glass-card rounded-2xl border border-slate-200/80 dark:border-slate-850/80 shadow-soft hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* CSS Gradient Visual Header */}
                <div className={`h-44 relative overflow-hidden bg-gradient-to-tr ${project.gradient} flex flex-col items-center justify-center p-4 text-center border-b border-slate-100 dark:border-slate-800/85`}>
                  
                  {/* Decorative mesh shapes inside header */}
                  <div className="absolute inset-0 bg-white/5 backdrop-blur-[1px]"></div>
                  
                  <div className="relative z-10 p-3.5 rounded-2xl bg-white/10 border border-white/20 shadow-inner">
                    {project.icon}
                  </div>
                  
                  {project.status && (
                    <div className="absolute top-4 right-4 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                      {project.status}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 text-left">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-sm font-semibold text-slate-700 dark:text-slate-350">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-2">
                    {project.title}
                  </h3>
                  
                  <p className="text-slate-700 dark:text-slate-300 text-base sm:text-lg leading-relaxed mb-5">
                    {project.shortDesc}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t, idx) => (
                      <span key={idx} className="px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-semibold border border-blue-100/40">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card CTA Actions */}
              <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3 border-t border-slate-100/50 dark:border-slate-850/50">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold flex items-center gap-1.5 shadow-sm transition-colors"
                >
                  View Details
                  <ArrowRight size={14} />
                </button>

                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-full border border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all flex items-center gap-2 text-sm font-semibold"
                    title="View GitHub Repository"
                  >
                    <GithubIcon size={16} />
                    Repo
                  </a>
                ) : (
                  <span className="px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-450 text-xs font-bold uppercase tracking-wider">
                    Coming Soon
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Modal Overlay */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="relative bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
            >
              <X size={18} />
            </button>

            <div className="mb-6 border-b border-slate-100 dark:border-slate-850 pb-4 text-left">
              <span className="text-sm font-bold tracking-widest text-blue-600 dark:text-blue-450 uppercase">
                {selectedProject.tags.join(' / ')}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                {selectedProject.title}
              </h3>
            </div>

            <div className="space-y-6 text-sm text-slate-650 dark:text-slate-305 text-left">
              <div>
                <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">
                  Project Overview
                </h4>
                <p className="leading-relaxed bg-slate-50 dark:bg-slate-950/40 p-4 rounded-xl border border-slate-200/50 dark:border-slate-800/50 text-base sm:text-lg">
                  {selectedProject.longDesc}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 text-sm font-semibold border border-blue-100/50 dark:border-blue-800/30"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">
                  My Contribution
                </h4>
                <ul className="space-y-2.5 bg-slate-50 dark:bg-slate-950/40 p-4 rounded-xl border border-slate-200/50 dark:border-slate-800/50 text-base sm:text-lg">
                  {selectedProject.contribution.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2.5 shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-slate-100 dark:border-slate-800 pt-6 flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  {selectedProject.github ? (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-colors shadow-md shadow-blue-500/10"
                    >
                      <GithubIcon size={16} />
                      View Code
                    </a>
                  ) : (
                    <div className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider">
                      <AlertTriangle size={14} />
                      Coming Soon
                    </div>
                  )}
                </div>

                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-slate-450 hover:text-slate-900 dark:hover:text-white text-sm font-bold transition-colors py-2"
                >
                  Close case
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
