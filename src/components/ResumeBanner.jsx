import React from 'react';
import { FileText } from 'lucide-react';

export default function ResumeBanner() {
  return (
    <section className="bg-slate-900 dark:bg-slate-950 border-y border-slate-800/80 py-16 px-4">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Want the Full Picture?
        </h2>
        <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto font-medium">
          Get a comprehensive overview of my academic credentials, coursework modules, technology stack proficiency, and professional accomplishments.
        </p>
        <div className="pt-2">
          <a
            href="/Gagana_Kaveshwara_CV.pdf"
            download="Gagana_Kaveshwara_CV.pdf"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm tracking-wide shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 hover:-translate-y-0.5 transition-all duration-200"
          >
            <FileText size={16} />
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
