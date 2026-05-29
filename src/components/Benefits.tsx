import { CONFIG } from "../config";
import LucideIcon from "./LucideIcon";

export default function Benefits() {
  return (
    <section id="benefits" className="py-20 bg-stone-50/50 dark:bg-slate-900/30 transition-colors duration-300 border-y border-stone-200/40 dark:border-slate-800/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-3xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Engineered For Excellence
          </h2>
          <p className="font-display font-bold text-3xl sm:text-4xl text-stone-900 dark:text-white tracking-tight">
            Designed to elevate your everyday grip, backed by risk-free trial.
          </p>
          <div className="w-12 h-1 bg-indigo-500 rounded-full mx-auto" />
        </div>

        {/* Benefits Grid (3 Bento Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CONFIG.BENEFITS.map((benefit, index) => (
            <div
              key={index}
              className="group relative border border-stone-200/50 dark:border-slate-800/40 bg-white dark:bg-slate-950 p-8 rounded-2xl shadow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-md hover:border-indigo-500/20 dark:hover:border-indigo-500/30"
            >
              <div className="flex flex-col h-full space-y-5 items-start">
                
                {/* Icon Circle */}
                <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white group-hover:rotate-2 shadow-sm">
                  <LucideIcon name={benefit.iconName} className="w-6 h-6" />
                </div>

                {/* Text Block */}
                <div className="space-y-2.5">
                  <h3 className="font-display font-semibold text-lg text-stone-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-stone-600 dark:text-slate-400">
                    {benefit.description}
                  </p>
                </div>

                {/* Small indicator inside bento box */}
                <div className="pt-2 mt-auto text-3xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 inline-flex items-center gap-1 group-hover:opacity-100 opacity-60 transition-opacity">
                  Learn More 
                  <span className="translate-x-0 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
