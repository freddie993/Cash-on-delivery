import { CONFIG } from "../config";
import LucideIcon from "./LucideIcon";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28 transition-colors duration-300">
      {/* Soft Decorative Ambient Globs */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 bg-indigo-400/10 dark:bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/10 w-96 h-96 bg-emerald-400/10 dark:bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-400 text-xs font-semibold tracking-wide border border-indigo-500/20">
              <LucideIcon name="ShieldCheck" className="w-4 h-4" />
              100% Secure Cash on Delivery (COD) Store
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-stone-900 dark:text-white tracking-tight leading-[1.1]">
              Meet the <br />
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-500 dark:from-indigo-400 dark:via-violet-400 dark:to-indigo-300 bg-clip-text text-transparent">
                {CONFIG.PRODUCT_NAME}
              </span>
            </h1>

            <p className="text-stone-600 dark:text-slate-300 text-lg leading-relaxed max-w-xl">
              {CONFIG.PRODUCT_DESCRIPTION}
            </p>

            {/* Micro Highlights */}
            <div className="grid grid-cols-2 gap-4 w-full py-2">
              <div className="flex items-center gap-2.5">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <LucideIcon name="Check" className="w-3.5 h-3.5" />
                </div>
                <span className="text-sm font-medium text-stone-700 dark:text-slate-200">Free 24h Delivery</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <LucideIcon name="Check" className="w-3.5 h-3.5" />
                </div>
                <span className="text-sm font-medium text-stone-700 dark:text-slate-200">No Prepayment Required</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <LucideIcon name="Check" className="w-3.5 h-3.5" />
                </div>
                <span className="text-sm font-medium text-stone-700 dark:text-slate-200">Full 30-Day Guarantee</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <LucideIcon name="Check" className="w-3.5 h-3.5" />
                </div>
                <span className="text-sm font-medium text-stone-700 dark:text-slate-200">M-Pesa or Cash Payable</span>
              </div>
            </div>

            {/* Hero CTA Block */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4">
              <a
                href="#order-form"
                className="inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold text-base px-8 py-4 rounded-2xl transition-all duration-300 shadow-lg shadow-indigo-600/20 hover:scale-[1.01] hover:shadow-indigo-600/30 active:scale-[0.99] text-center"
              >
                Buy Now — Pay on Delivery
                <LucideIcon name="ShoppingBag" className="w-5 h-5" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 border border-stone-200 dark:border-slate-800 text-stone-700 dark:text-slate-200 hover:bg-stone-50 dark:hover:bg-slate-900 font-medium px-8 py-4 rounded-2xl transition-all duration-300 text-center"
              >
                How COD Works
                <LucideIcon name="ChevronDown" className="w-4 h-4 animate-bounce" />
              </a>
            </div>

            {/* Social Proof Badges */}
            <div className="flex items-center gap-3 pt-6 text-xs text-stone-500 dark:text-slate-400">
              <div className="flex -space-x-2">
                <div className="w-7 h-7 rounded-full border-2 border-white dark:border-slate-950 bg-indigo-100 flex items-center justify-center font-bold text-[9px] text-indigo-700">KM</div>
                <div className="w-7 h-7 rounded-full border-2 border-white dark:border-slate-950 bg-emerald-100 flex items-center justify-center font-bold text-[9px] text-emerald-700">JW</div>
                <div className="w-7 h-7 rounded-full border-2 border-white dark:border-slate-950 bg-indigo-600 text-white flex items-center justify-center text-[8px] font-bold">+9k</div>
              </div>
              <span>Trusted by <strong>9,200+ customers</strong> in Kenya</span>
            </div>
          </div>

          {/* Right Visual Image Column */}
          <div className="lg:col-span-5 relative w-full flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[420px]">
              
              {/* Main Decorative Background Glowing Card */}
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-violet-500/10 rounded-3xl -rotate-2 scale-102 pointer-events-none" />
              
              {/* Product Card Container */}
              <div className="relative border border-stone-200/60 dark:border-slate-800/60 bg-white/70 dark:bg-slate-950/70 backdrop-blur-md rounded-3xl p-5 shadow-2xl transition-transform duration-500 hover:scale-[1.01]">
                <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-gradient-to-b from-stone-50 to-stone-100 dark:from-slate-900 dark:to-slate-950/40 flex items-center justify-center border border-stone-100 dark:border-slate-800/30">
                  <img
                    src={CONFIG.PRODUCT_IMAGE_URL}
                    alt={CONFIG.PRODUCT_NAME}
                    className="object-contain max-h-[92%] w-auto transition-transform duration-700 hover:scale-105"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      // Fallback placeholder if image load encounters localized sandbox asset errors
                      e.currentTarget.src = "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=600&auto=format&fit=crop";
                    }}
                  />
                  
                  {/* Floating Price Tag */}
                  <div className="absolute top-4 right-4 bg-stone-900/90 dark:bg-white/95 text-white dark:text-stone-950 px-4 py-2 rounded-2xl font-display font-bold shadow-md flex items-baseline gap-1 backdrop-blur-sm pointer-events-none">
                    <span className="text-xs font-semibold text-stone-300 dark:text-stone-600">{CONFIG.CURRENCY}</span>
                    <span className="text-lg">{CONFIG.PRICE_PER_UNIT}</span>
                  </div>

                  {/* Free Delivery Banner badge */}
                  <div className="absolute bottom-4 left-4 bg-emerald-500/95 text-white text-3xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-xl shadow-sm flex items-center gap-1.5 pointer-events-none">
                    <LucideIcon name="Truck" className="w-3.5 h-3.5" />
                    Free Delivery
                  </div>
                </div>

                {/* Micro product card footer spec sheet */}
                <div className="mt-4 flex items-center justify-between border-t border-stone-100 dark:border-slate-800/40 pt-4">
                  <div className="space-y-0.5">
                    <div className="text-2xs uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-bold">Limited Launch Stock</div>
                    <div className="text-xs font-semibold text-stone-700 dark:text-slate-300">Only 14 units left this week</div>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-0.5 text-xs font-bold text-amber-500">
                      ★ 4.9 <span className="text-3xs text-stone-400 font-normal">(184 reviews)</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
