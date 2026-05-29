import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import HowItWorks from "./components/HowItWorks";
import OrderForm from "./components/OrderForm";
import FAQSection from "./components/FAQSection";
import Footer from "./components/Footer";
import QuickOrderBadge from "./components/QuickOrderBadge";

export default function App() {
  // Support state for light and dark modes (persisted in local storage)
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("theme");
      return savedTheme === "dark";
    }
    return false;
  });

  // Apply dark mode styling class to root HTML element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 dark:bg-slate-950 dark:text-slate-100 font-sans antialiased transition-colors duration-300 selection:bg-indigo-500/10 dark:selection:bg-indigo-400/20">
      
      {/* 1. Glassmorphic Navigation Header */}
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      <main className="relative">
        
        {/* Decorative Top Accent Backdrop Blend Gradient */}
        <div className="absolute top-0 inset-x-0 h-[600px] bg-gradient-to-b from-indigo-500/5 via-violet-500/2 to-transparent dark:from-indigo-950/20 dark:via-transparent dark:to-transparent pointer-events-none" />

        {/* 2. Headline & Dynamic Hero Layout */}
        <Hero />

        {/* 3. High-Value Benefits Cards Deck */}
        <Benefits />

        {/* 4. Sequential COD Steps Tutorial Grid */}
        <HowItWorks />

        {/* 5. Core Secure Checkout Form & Price Live Counter */}
        <OrderForm />

        {/* 6. Accordion Frequently Asked Questions Section */}
        <FAQSection />

      </main>

      {/* 7. Footer Contact Panel */}
      <Footer />

      {/* Floating Mobile Quick Order CTA Badge */}
      <QuickOrderBadge />

    </div>
  );
}

