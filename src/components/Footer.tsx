import { useState, FormEvent } from "react";
import { CONFIG } from "../config";
import LucideIcon from "./LucideIcon";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const emailTrimmed = email.trim();
    if (!emailTrimmed) {
      setError("Email address is required.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailTrimmed)) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    // Simulate standard Newsletter subscription API endpoint delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    setIsSuccess(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-stone-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950/60 transition-colors duration-300 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start mb-12">
          
          {/* Logo & Store description column */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 text-white p-1.5 rounded-lg bg-gradient-to-tr from-indigo-600 to-violet-500">
                <LucideIcon name="ShoppingBag" className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-bold text-lg tracking-wide text-stone-950 dark:text-white">
                {CONFIG.STORE_NAME}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-stone-500 dark:text-slate-400 max-w-sm">
              We provide Kenya's finest premium products on a 100% stress-free Cash-on-Delivery scheme. Zero deposit required. Delivered on-demand.
            </p>
          </div>

          {/* Quick Info contacts column */}
          <div className="md:col-span-3 space-y-4 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900 dark:text-white">Customer Support</h4>
            <div className="space-y-2.5 text-sm text-stone-500 dark:text-slate-400">
              <div className="flex items-center gap-2 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors">
                <LucideIcon name="Phone" className="w-4 h-4 text-stone-400" />
                <span>+254 700 123 456 <span className="text-3xs text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded ml-1 font-bold font-mono">24/7 CALL</span></span>
              </div>
              <div className="flex items-center gap-2 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors">
                <LucideIcon name="Mail" className="w-4 h-4 text-stone-400" />
                <span>support@villagemart.co.ke</span>
              </div>
              <div className="flex items-center gap-2">
                <LucideIcon name="MapPin" className="w-4 h-4 text-stone-400" />
                <span>CBD Business District, Nairobi, Kenya</span>
              </div>
            </div>
          </div>

          {/* Compliance column */}
          <div className="md:col-span-2 space-y-4 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900 dark:text-white">COD Policies</h4>
            <ul className="space-y-2 text-sm text-stone-500 dark:text-slate-400">
              <li className="flex items-center gap-2">
                <LucideIcon name="Check" className="w-3.5 h-3.5 text-emerald-500" />
                No Prepayment Needed
              </li>
              <li className="flex items-center gap-2">
                <LucideIcon name="Check" className="w-3.5 h-3.5 text-emerald-500" />
                Free Nairobi Delivery
              </li>
              <li className="flex items-center gap-2">
                <LucideIcon name="Check" className="w-3.5 h-3.5 text-emerald-500" />
                Inspect First
              </li>
            </ul>
          </div>

          {/* Newsletter Form Column */}
          <div className="md:col-span-3 space-y-4 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900 dark:text-white">Stay Updated</h4>
            <p className="text-xs text-stone-500 dark:text-slate-400 leading-relaxed">
              Subscribe to get notified about exclusive discount drops & stock updates.
            </p>
            {isSuccess ? (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/15 text-emerald-600 dark:text-emerald-400 rounded-xl text-xs flex items-center gap-2 animate-fade-in">
                <LucideIcon name="CheckCircle" className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>Awesome! You are on the list 🎉</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-1.5">
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    disabled={isSubmitting}
                    className="w-full text-xs bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 disabled:opacity-55 text-stone-800 dark:text-white rounded-xl py-2 px-3 pr-9 outline-none transition"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 text-stone-400 hover:text-indigo-600 dark:hover:text-indigo-400 disabled:opacity-55 transition"
                    title="Subscribe"
                  >
                    {isSubmitting ? (
                      <div className="w-3.5 h-3.5 border-2 border-stone-400 border-t-indigo-600 rounded-full animate-spin" />
                    ) : (
                      <LucideIcon name="Send" className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
                {error && (
                  <p className="text-[11px] text-rose-500 dark:text-rose-400 font-medium">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Bottom copyright alignment divider */}
        <div className="border-t border-stone-100 dark:border-slate-800/40 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400 dark:text-slate-500">
          <div className="flex items-center gap-1">
            <span>&copy; {currentYear} <strong>{CONFIG.STORE_NAME}</strong>. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:underline hover:text-stone-600 dark:hover:text-slate-300">Privacy Policy</a>
            <span>&bull;</span>
            <a href="#" className="hover:underline hover:text-stone-600 dark:hover:text-slate-300">Terms of COD Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
