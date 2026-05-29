import { CONFIG } from "../config";
import LucideIcon from "./LucideIcon";

interface HeaderProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Header({ darkMode, toggleDarkMode }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 transition-colors duration-300 border-b glass-panel border-stone-200/50 dark:border-slate-800/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand Logo/Name */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="bg-indigo-600 dark:bg-indigo-500 text-white p-2 rounded-xl transition-all duration-300 shadow-md group-hover:scale-105 group-hover:rotate-1 bg-gradient-to-tr from-indigo-600 to-violet-500">
            <LucideIcon name="ShoppingBag" className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl tracking-wide bg-gradient-to-r from-stone-900 to-stone-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
            {CONFIG.STORE_NAME}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a 
            href="#benefits" 
            className="text-sm font-medium text-stone-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400 transition-colors"
          >
            Key Benefits
          </a>
          <a 
            href="#how-it-works" 
            className="text-sm font-medium text-stone-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400 transition-colors"
          >
            How COD Works
          </a>
          <a 
            href="#faq" 
            className="text-sm font-medium text-stone-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400 transition-colors"
          >
            FAQ
          </a>
          <a 
            href="#order-form" 
            className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-3 py-1 rounded-full animate-pulse border border-emerald-500/20"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Pay on Delivery
          </a>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          {/* Light/Dark Toggle */}
          <button
            onClick={toggleDarkMode}
            id="theme-toggle"
            aria-label="Toggle Dark Mode"
            className="p-2.5 rounded-xl border border-stone-200 dark:border-slate-800 text-stone-600 dark:text-slate-300 bg-stone-50 hover:bg-stone-100 dark:bg-slate-900 dark:hover:bg-slate-800 transition-all duration-300 hover:scale-105"
          >
            {darkMode ? (
              <LucideIcon name="Sun" className="w-4 h-4 text-amber-500" />
            ) : (
              <LucideIcon name="Moon" className="w-4 h-4 text-indigo-600" />
            )}
          </button>

          {/* Checkout CTA Button */}
          <a
            href="#order-form"
            className="bg-stone-900 hover:bg-stone-800 text-white dark:bg-white dark:hover:bg-slate-100 dark:text-slate-950 font-medium text-sm px-4.5 py-2.5 rounded-xl transition-all duration-300 shadow-sm hover:scale-[1.02] active:scale-[0.98] hidden sm:inline-flex items-center gap-2"
          >
            Order Now
            <LucideIcon name="ArrowUpRight" className="w-4 h-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
