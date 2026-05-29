import { CONFIG } from "../config";
import LucideIcon from "./LucideIcon";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-white dark:bg-slate-950/10 transition-colors duration-300 relative border-t border-stone-200/20 dark:border-slate-800/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-3xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Frictionless Checkout Process
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-stone-900 dark:text-white tracking-tight">
            How Cash-on-Delivery Works
          </h2>
          <p className="text-sm text-stone-500 dark:text-slate-400">
            Shopping with us is completely secure. We will never ask you for online payments or pre-commitments.
          </p>
        </div>

        {/* Steps Grid (3 Columns with Connector Lines) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative px-4 sm:px-0">
          
          {/* Decorative Dashed Connecting Line for Desktop */}
          <div className="hidden lg:block absolute top-[44px] left-[15%] right-[15%] h-0.5 border-t border-dashed border-stone-200 dark:border-slate-800 z-0" />

          {CONFIG.COD_STEPS.map((step, index) => (
            <div key={index} className="relative z-10 flex flex-col items-center text-center space-y-6 group">
              
              {/* Step Round Number Bubble */}
              <div className="w-16 h-16 rounded-2xl bg-indigo-600 dark:bg-indigo-500 text-white font-display font-bold text-xl flex items-center justify-center shadow-lg shadow-indigo-600/10 transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3 group-hover:shadow-indigo-600/20 bg-gradient-to-tr from-indigo-700 to-indigo-500">
                {step.step}
              </div>

              {/* Step Text Card */}
              <div className="space-y-3 max-w-sm">
                <h3 className="font-display font-semibold text-lg text-stone-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-stone-600 dark:text-slate-400">
                  {step.description}
                </p>
              </div>

              {/* Step Icon Badge Footer indicator */}
              <div className="p-2 rounded-xl border border-stone-200 dark:border-slate-800/40 bg-stone-50/50 dark:bg-slate-900/40 text-[10px] uppercase font-bold tracking-wider text-stone-500 dark:text-slate-400 flex items-center gap-1">
                {index === 0 && (
                  <>
                    <LucideIcon name="Calendar" className="w-3.5 h-3.5 text-indigo-500" />
                    Takes 30 seconds
                  </>
                )}
                {index === 1 && (
                  <>
                    <LucideIcon name="Phone" className="w-3.5 h-3.5 text-indigo-500" />
                    Friendly follow-up
                  </>
                )}
                {index === 2 && (
                  <>
                    <LucideIcon name="CheckCircle2" className="w-3.5 h-3.5 text-emerald-500" />
                    Zero safety worry
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Short Bottom Call-out Banner */}
        <div className="mt-16 bg-emerald-500/5 dark:bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
              <LucideIcon name="Clock" className="w-5 h-5" />
            </div>
            <div className="text-left space-y-0.5">
              <h4 className="font-semibold text-sm text-stone-900 dark:text-white">Same-Day Processing Active</h4>
              <p className="text-xs text-stone-500 dark:text-slate-400">Orders placed within the next 3 hours ship by 6:00 PM today.</p>
            </div>
          </div>
          <a
            href="#order-form"
            className="w-full sm:w-auto text-xs font-semibold tracking-wide uppercase bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-xl transition-all duration-300 text-center cursor-pointer shadow-sm active:scale-98"
          >
            Claim Free Express Shipping
          </a>
        </div>

      </div>
    </section>
  );
}
