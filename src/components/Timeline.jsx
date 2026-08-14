import React from 'react';
import { GraduationCap, Briefcase, Calendar, BookOpen } from 'lucide-react';

const educationData = [
  {
    title: 'BSc (Hons) in Management and Information Technology',
    institution: 'University of Kelaniya',
    period: 'Expected Graduation: 2029',
    details: 'Currently reading as a Level 2 undergraduate student.',
    coursework: [
      'Mobile Application Development',
      'Artificial Intelligence',
      'Logistics & Supply Chain Management',
      'Event Driven Programming',
      'Web Application Development',
      'HR Management'
    ]
  },
  {
    title: 'Secondary Education',
    institution: 'Royal Central College, Polonnaruwa',
    period: '2016 – 2024',
    details: 'Completed Advanced Level examinations.'
  }
];

const experienceData = [
  {
    role: 'Batch Representative',
    organization: 'Level 2, Second Semester, University of Kelaniya',
    period: 'Present',
    details: 'Actively coordinate scheduling parameters and voice batch student feedback directly to university faculty.'
  },
  {
    role: 'Hackathon Organizing Team Member',
    organization: "IMSSA (Industrial Management Science Students' Association), University of Kelaniya",
    period: 'Level 2',
    details: 'Coordinated event logistics and operations for flagship student hackathon hackX Jr. 9.0.'
  }
];

export default function Timeline() {
  return (
    <section id="timeline" className="py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-100 dark:border-slate-900 bg-white dark:bg-slate-950">
      <div className="max-w-4xl mx-auto space-y-16">
        
        {/* Section Heading */}
        <div className="text-center">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">
            Education &amp; Experience
          </h2>
          <div className="w-12 h-1 bg-blue-600 rounded-full mx-auto mt-4"></div>
        </div>

        <div className="space-y-12">
          {/* Track 1: Education */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 pl-2">
              <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-slate-900 text-blue-600 dark:text-blue-400">
                <GraduationCap size={20} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                Education
              </h3>
            </div>

            {/* Vertical Line */}
            <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-5 pl-8 space-y-8">
              {educationData.map((item, idx) => (
                <div key={idx} className="relative group text-left">
                  {/* Indicator */}
                  <div className="absolute -left-[39px] top-1.5 w-4 h-4 rounded-full bg-white dark:bg-slate-950 border-4 border-blue-500 group-hover:scale-110 transition-transform duration-200"></div>

                  <div className="glass-card p-6 rounded-2xl border border-slate-200/80 dark:border-slate-850/80 shadow-soft hover:shadow-md transition-all duration-300">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-650 dark:text-blue-400 mb-2">
                      <Calendar size={14} />
                      {item.period}
                    </span>
                    <h4 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h4>
                    <p className="text-base font-semibold text-slate-500 dark:text-slate-400 mb-3">
                      {item.institution}
                    </p>
                    <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                      {item.details}
                    </p>

                    {item.coursework && (
                      <div>
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                          <BookOpen size={12} />
                          Coursework
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {item.coursework.map((course, cIdx) => (
                            <span
                              key={cIdx}
                              className="px-3.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 text-slate-700 dark:text-slate-300 text-sm font-semibold"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Track 2: Experience */}
          <div className="space-y-8 pt-6">
            <div className="flex items-center gap-3 pl-2">
              <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-slate-900 text-blue-600 dark:text-blue-400">
                <Briefcase size={20} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                Experience
              </h3>
            </div>

            {/* Vertical Line */}
            <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-5 pl-8 space-y-8">
              {experienceData.map((item, idx) => (
                <div key={idx} className="relative group text-left">
                  {/* Indicator */}
                  <div className="absolute -left-[39px] top-1.5 w-4 h-4 rounded-full bg-white dark:bg-slate-950 border-4 border-blue-500 group-hover:scale-110 transition-transform duration-200"></div>

                  <div className="glass-card p-6 rounded-2xl border border-slate-200/80 dark:border-slate-850/80 shadow-soft hover:shadow-md transition-all duration-300">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-650 dark:text-blue-400 mb-2">
                      <Calendar size={14} />
                      {item.period}
                    </span>
                    <h4 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                      {item.role}
                    </h4>
                    <p className="text-base font-semibold text-slate-500 dark:text-slate-400 mb-3">
                      {item.organization}
                    </p>
                    <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                      {item.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
