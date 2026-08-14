import React from 'react';
import {
  ReactIcon,
  TailwindIcon,
  FastapiIcon,
  MysqlIcon,
  DockerIcon,
  KotlinIcon,
  FigmaIcon,
  GithubIcon,
  SupabaseIcon,
  VercelIcon,
  N8nIcon
} from './Icons';

const tools = [
  { name: 'React', icon: <ReactIcon size={24} /> },
  { name: 'Tailwind CSS', icon: <TailwindIcon size={24} /> },
  { name: 'FastAPI', icon: <FastapiIcon size={24} /> },
  { name: 'MySQL', icon: <MysqlIcon size={24} /> },
  { name: 'Docker', icon: <DockerIcon size={24} /> },
  { name: 'Kotlin', icon: <KotlinIcon size={24} /> },
  { name: 'Figma', icon: <FigmaIcon size={24} /> },
  { name: 'GitHub', icon: <GithubIcon size={24} /> },
  { name: 'Supabase', icon: <SupabaseIcon size={24} /> },
  { name: 'Vercel', icon: <VercelIcon size={24} /> },
  { name: 'n8n', icon: <N8nIcon size={24} /> },
];

export default function TechStrip() {
  return (
    <section className="bg-slate-900 dark:bg-slate-950 border-y border-slate-800/80 py-10 px-4 overflow-hidden select-none">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-5">
        <span className="text-[10px] font-bold text-slate-400 tracking-[0.25em] uppercase">
          Connect to the Tools I Already Use
        </span>
        
        <div className="w-full overflow-x-auto scrollbar-hide py-2">
          <div className="flex items-center justify-start md:justify-center gap-10 min-w-max px-4">
            {tools.map((tool, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors duration-200"
                title={tool.name}
              >
                <div className="opacity-60 hover:opacity-100 transition-opacity">
                  {tool.icon}
                </div>
                <span className="text-xs font-semibold tracking-wide">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
