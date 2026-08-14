import React, { useState } from 'react';
import { Mail, Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-100 dark:border-slate-900 bg-white dark:bg-slate-950">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Section Heading */}
        <div className="text-center">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">
            Get In Touch
          </h2>
          <div className="w-12 h-1 bg-blue-600 rounded-full mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Block: Info Channels */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                Let's discuss a project
              </h3>
              <p className="text-slate-700 dark:text-slate-350 leading-relaxed text-base sm:text-lg">
                I'm always open to discussing new opportunities, full-stack or mobile development work, or how workflow automation can help streamline operations. Drop me a line!
              </p>
            </div>

            <div className="space-y-4">
              {/* Email Connection */}
              <a
                href="mailto:kaweshwaragagana@gmail.com"
                className="flex items-center gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800/80 hover:border-blue-500/30 dark:hover:border-blue-500/20 hover:shadow-soft transition-all duration-300 group"
              >
                <div className="p-3.5 rounded-xl bg-red-500/10 text-red-550">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Email Account
                  </span>
                  <span className="text-slate-800 dark:text-slate-200 font-semibold text-sm sm:text-base break-all">
                    kaweshwaragagana@gmail.com
                  </span>
                </div>
              </a>

              {/* LinkedIn Connection */}
              <a
                href="https://www.linkedin.com/in/gagana-kaveshwara-5b346734a"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800/80 hover:border-blue-500/30 dark:hover:border-blue-500/20 hover:shadow-soft transition-all duration-300 group"
              >
                <div className="p-3.5 rounded-xl bg-blue-500/10 text-blue-550">
                  <LinkedinIcon size={20} />
                </div>
                <div>
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                    LinkedIn Profile
                  </span>
                  <span className="text-slate-800 dark:text-slate-200 font-semibold text-sm sm:text-base break-all">
                    linkedin.com/in/gagana-kaveshwara
                  </span>
                </div>
              </a>

              {/* GitHub Connection */}
              <a
                href="https://github.com/gagana444-max"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800/80 hover:border-blue-500/30 dark:hover:border-blue-500/20 hover:shadow-soft transition-all duration-300 group"
              >
                <div className="p-3.5 rounded-xl bg-slate-900/10 dark:bg-white/10 text-slate-800 dark:text-slate-250">
                  <GithubIcon size={20} />
                </div>
                <div>
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                    GitHub Profile
                  </span>
                  <span className="text-slate-800 dark:text-slate-200 font-semibold text-sm sm:text-base break-all">
                    github.com/gagana444-max
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Block: Input Form */}
          <div className="lg:col-span-7 w-full">
            <div className="glass-card p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 shadow-soft text-left">
              
              {submitted && (
                <div className="flex items-start gap-3 p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 rounded-2xl mb-6">
                  <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-sm block">Message sent successfully</span>
                    <span className="text-xs">Thanks for reaching out, I'll respond as soon as possible.</span>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-slate-450 dark:text-slate-400 uppercase tracking-wider mb-2 pl-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-950 border text-slate-900 dark:text-white text-base focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all ${
                      errors.name ? 'border-red-500' : 'border-slate-200 dark:border-slate-800'
                    }`}
                    placeholder="John Doe"
                  />
                  {errors.name && (
                    <span className="flex items-center gap-1 text-xs text-red-500 mt-1.5 pl-1 font-semibold">
                      <AlertCircle size={12} />
                      {errors.name}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-slate-450 dark:text-slate-400 uppercase tracking-wider mb-2 pl-1">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-950 border text-slate-900 dark:text-white text-base focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all ${
                      errors.email ? 'border-red-500' : 'border-slate-200 dark:border-slate-800'
                    }`}
                    placeholder="john@example.com"
                  />
                  {errors.email && (
                    <span className="flex items-center gap-1 text-xs text-red-500 mt-1.5 pl-1 font-semibold">
                      <AlertCircle size={12} />
                      {errors.email}
                    </span>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-slate-450 dark:text-slate-400 uppercase tracking-wider mb-2 pl-1">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-950 border text-slate-900 dark:text-white text-base focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all ${
                      errors.message ? 'border-red-500' : 'border-slate-200 dark:border-slate-800'
                    }`}
                    placeholder="Write details of your message..."
                  />
                  {errors.message && (
                    <span className="flex items-center gap-1 text-xs text-red-500 mt-1.5 pl-1 font-semibold">
                      <AlertCircle size={12} />
                      {errors.message}
                    </span>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 hover:-translate-y-0.5 transition-all duration-200 text-base tracking-wide"
                >
                  Send Message
                  <Send size={16} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
