import { useState } from "react";
import { CONFIG } from "../config";
import LucideIcon from "./LucideIcon";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // Default to open the first FAQ

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-stone-50/50 dark:bg-slate-900/30 transition-colors duration-300 border-t border-stone-200/40 dark:border-slate-800/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-14">
          <span className="text-3xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Got Questions?
          </span>
          <h2 className="font-display font-bold text-3xl text-stone-900 dark:text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-stone-500 dark:text-slate-400">
            Learn more about shipment protocols, return guarantees, and coverage locations.
          </p>
        </div>

        {/* Dynamic Accordion Box */}
        <div className="space-y-4">
          {CONFIG.FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="group border border-stone-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 rounded-2xl overflow-hidden transition-all duration-300"
              >
                {/* Accordion Trigger Header */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  aria-expanded={isOpen}
                >
                  <span className="font-display font-semibold text-stone-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors pr-4">
                    {faq.question}
                  </span>
                  
                  {/* Chevron Toggle */}
                  <div className={`flex-shrink-0 w-8 h-8 rounded-lg bg-stone-50 dark:bg-slate-900/40 text-stone-500 dark:text-slate-400 flex items-center justify-center transition-all duration-300 ${isOpen ? "rotate-180 bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400" : ""}`}>
                    <LucideIcon name="ChevronDown" className="w-4 h-4" />
                  </div>
                </button>

                {/* Accordion Content Box with Smooth CSS transition */}
                <div
                  className={`transition-all duration-300 overflow-hidden ${
                    isOpen ? "max-h-60 border-t border-stone-100 dark:border-slate-800/40" : "max-h-0"
                  }`}
                >
                  <div className="p-6 text-sm leading-relaxed text-stone-600 dark:text-slate-400 bg-stone-50/20 dark:bg-slate-950/20">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
