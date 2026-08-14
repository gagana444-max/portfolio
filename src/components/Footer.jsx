import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="py-12 border-t border-slate-100 dark:border-slate-900 bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-450 text-sm font-medium">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Student metadata details */}
        <div className="text-center sm:text-left">
          <p className="text-slate-900 dark:text-slate-100 font-bold mb-1 tracking-tight">
            Gagana Kaveshwara Kemawansha
          </p>
          <p className="text-xs text-slate-450 dark:text-slate-500">
            Student ID: IM/2023/048 &bull; University of Kelaniya
          </p>
        </div>

        {/* Copyright notice details */}
        <div className="text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Gagana Kaveshwara. All rights reserved.</p>
          <p className="text-[10px] text-slate-400 dark:text-slate-650 mt-1">Built with React, Tailwind CSS &amp; Vite</p>
        </div>

        {/* Back to top scroll button details */}
        <div>
          <button
            onClick={handleScrollToTop}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors shadow-sm"
            title="Scroll to Top"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
