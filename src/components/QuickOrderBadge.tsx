import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CONFIG } from "../config";
import LucideIcon from "./LucideIcon";

export default function QuickOrderBadge() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Standard Tailwind md width threshold is 768px
    const checkVisibility = () => {
      const isMobile = window.innerWidth < 768;
      const orderForm = document.getElementById("order-form");
      
      if (!orderForm) {
        setIsVisible(false);
        return;
      }

      const rect = orderForm.getBoundingClientRect();
      const scrollY = window.scrollY;

      // Define whether the Order Form is currently visible inside the interactive viewport
      const isFormVisible = rect.top < window.innerHeight && rect.bottom >= 0;

      // Show the floating quick order badge on mobile ONLY when scrolled past 300px and form is not in viewport
      if (isMobile && scrollY > 300 && !isFormVisible) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", checkVisibility, { passive: true });
    window.addEventListener("resize", checkVisibility, { passive: true });

    // Dry run on component activation
    checkVisibility();

    return () => {
      window.removeEventListener("scroll", checkVisibility);
      window.removeEventListener("resize", checkVisibility);
    };
  }, []);

  const handleScrollToForm = () => {
    const orderForm = document.getElementById("order-form");
    if (orderForm) {
      orderForm.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="quick-order-floating-badge"
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="fixed bottom-4 inset-x-4 md:hidden z-50"
        >
          <div className="bg-white/90 dark:bg-slate-900/95 backdrop-blur-xl border border-stone-200/80 dark:border-slate-800/80 shadow-2xl rounded-2xl p-3 flex items-center justify-between gap-3 transition-colors duration-300">
            {/* Product description and price left details */}
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 bg-stone-100 dark:bg-slate-800/80 rounded-xl overflow-hidden flex-shrink-0 border border-stone-200/50 dark:border-slate-800/50 flex items-center justify-center p-1">
                <img
                  src={CONFIG.PRODUCT_IMAGE_URL}
                  alt={CONFIG.PRODUCT_NAME}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="text-left min-w-0">
                <h4 className="text-xs font-bold text-stone-900 dark:text-white truncate max-w-[130px] sm:max-w-[200px]">
                  {CONFIG.PRODUCT_NAME}
                </h4>
                <p className="text-[10px] font-medium text-stone-500 dark:text-slate-400 flex items-center gap-1">
                  <span className="font-bold text-indigo-600 dark:text-indigo-400 font-mono">
                    {CONFIG.CURRENCY} {CONFIG.PRICE_PER_UNIT}
                  </span>
                  <span className="text-stone-300 dark:text-slate-700">•</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-0.5">
                    Free Delivery
                  </span>
                </p>
              </div>
            </div>

            {/* Quick action button scrolling up/down to form */}
            <button
              id="quick-order-scroll-btn"
              onClick={handleScrollToForm}
              className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 active:scale-95 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-lg shadow-indigo-500/10 dark:shadow-indigo-500/25 transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Order Now</span>
              <LucideIcon name="ShoppingBag" className="w-3.5 h-3.5 animate-bounce" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
