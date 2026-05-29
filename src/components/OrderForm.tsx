import { useState, ChangeEvent, FormEvent } from "react";
import confetti from "canvas-confetti";
import { CONFIG } from "../config";
import { supabase } from "../lib/supabase";
import { OrderFormInput } from "../types";
import LucideIcon from "./LucideIcon";

export default function OrderForm() {
  // Form State
  const [formData, setFormData] = useState<OrderFormInput>({
    customer_name: "",
    phone: "",
    email: "",
    city: "",
    address: "",
    country: CONFIG.DEFAULT_COUNTRY,
    product_variant: CONFIG.VARIANTS[0].name, // Default to the first configured variant name
    quantity: 1,
    notes: ""
  });

  // Validation States
  const [errors, setErrors] = useState<Partial<Record<keyof OrderFormInput, string>>>({});
  
  // Submission Statuses
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // Quantity control
  const adjustQuantity = (amount: number) => {
    const nextQty = formData.quantity + amount;
    if (nextQty >= 1 && nextQty <= 10) {
      setFormData(prev => ({ ...prev, quantity: nextQty }));
    }
  };

  // Live Calculations
  const totalAmount = formData.quantity * CONFIG.PRICE_PER_UNIT;

  // Handle Input Modification
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error as the user types
    if (errors[name as keyof OrderFormInput]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  // Perform Form Validation
  const validateForm = (): boolean => {
    const tempErrors: Partial<Record<keyof OrderFormInput, string>> = {};
    
    if (!formData.customer_name.trim()) {
      tempErrors.customer_name = "Full customer name is required.";
    }
    
    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required for dispatch call.";
    } else if (formData.phone.trim().length < 8) {
      tempErrors.phone = "Please enter a valid phone number.";
    }
    
    if (!formData.city.trim()) {
      tempErrors.city = "City / Town is required.";
    }
    
    if (!formData.address.trim()) {
      tempErrors.address = "Detailed delivery address or apartment is required.";
    }

    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = "Please input a valid email address.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // Handle Form Submission
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      // Scroll smoothly to checkout form so beginners see errors immediately
      document.getElementById("order-form")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      // Prepare payload with database schema requirements
      const payload = {
        customer_name: formData.customer_name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim() || null, // Optional email
        city: formData.city.trim(),
        address: formData.address.trim(),
        country: formData.country,
        product_name: CONFIG.PRODUCT_NAME,
        product_variant: formData.product_variant,
        quantity: formData.quantity,
        notes: formData.notes.trim() || null,
        status: "pending" as const
      };

      // Perform INSERT only operation
      const { error } = await supabase
        .from("orders")
        .insert([payload]);

      if (error) {
        throw error;
      }

      setSubmitStatus("success");
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#4f46e5", "#10b981", "#fbbf24", "#ef4444", "#3b82f6"]
      });
    } catch (err: any) {
      console.error("Supabase submission error:", err);
      setSubmitStatus("error");
      setErrorMessage(err?.message || "Check your internet connection or table permissions schema.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Success Wizard Component
  if (submitStatus === "success") {
    return (
      <div className="border border-stone-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 p-8 sm:p-12 rounded-3xl shadow-2xl text-center space-y-6 max-w-2xl mx-auto transition-all duration-300">
        <div className="w-16 h-16 rounded-full bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-md">
          <LucideIcon name="CheckCircle2" className="w-10 h-10 animate-scale" />
        </div>
        
        <div className="space-y-3">
          <span className="text-3xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Order Placed Successfully</span>
          <h3 className="font-display font-bold text-3xl text-stone-900 dark:text-white">
            Thank You, {formData.customer_name}!
          </h3>
          <p className="text-sm leading-relaxed text-stone-500 dark:text-slate-400">
            Your Cash-on-Delivery order has been safely recorded. We are getting your vertical ergonomic mouse ready for express shipment today!
          </p>
        </div>

        {/* Order Receipt Details */}
        <div className="border border-stone-100 dark:border-slate-800/40 bg-stone-50 dark:bg-slate-900/40 p-5 rounded-2xl text-left divide-y divide-stone-200/50 dark:divide-slate-800/50 text-xs text-stone-600 dark:text-slate-400 space-y-3.5">
          <div className="flex justify-between items-center text-stone-900 dark:text-white font-semibold pb-3.5">
            <span>Summary Invoice #PENDING</span>
            <span className="text-xs font-mono font-normal text-indigo-500 bg-indigo-500/10 px-2 py-0.5 rounded uppercase font-bold">COD Order</span>
          </div>
          <div className="flex justify-between items-center pt-3.5">
            <span>Product</span>
            <span className="font-medium text-stone-800 dark:text-slate-200">{CONFIG.PRODUCT_NAME}</span>
          </div>
          <div className="flex justify-between items-center pt-3.5">
            <span>Selected Variant</span>
            <span className="font-medium text-stone-800 dark:text-slate-200">{formData.product_variant}</span>
          </div>
          <div className="flex justify-between items-center pt-3.5">
            <span>Quantity Requested</span>
            <span className="font-mono font-medium text-stone-800 dark:text-slate-200">{formData.quantity} unit{formData.quantity > 1 ? "s" : ""}</span>
          </div>
          <div className="flex justify-between items-center pt-3.5">
            <span>Shipping Fee</span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400">FREE EXPRESS</span>
          </div>
          <div className="flex justify-between items-center pt-3.5 font-display text-sm font-bold text-stone-950 dark:text-white">
            <span>Cash Due On Delivery</span>
            <span>{CONFIG.CURRENCY} {totalAmount}</span>
          </div>
        </div>

        {/* Informational COD footer banner */}
        <div className="flex items-start gap-3 p-4 bg-amber-500/5 dark:bg-amber-500/5 border border-amber-500/10 rounded-xl text-left text-xs text-amber-600 dark:text-amber-400">
          <LucideIcon name="Phone" className="w-5 h-5 flex-shrink-0" />
          <p>
            <strong>What happens next?</strong> Our support team will call or SMS your phone at <strong>{formData.phone}</strong> shortly to align the exact delivery coordinate and confirm shipment details. Please keep your line open!
          </p>
        </div>

        <button
          onClick={() => {
            setSubmitStatus("idle");
            setFormData({
              customer_name: "",
              phone: "",
              email: "",
              city: "",
              address: "",
              country: CONFIG.DEFAULT_COUNTRY,
              product_variant: CONFIG.VARIANTS[0].name,
              quantity: 1,
              notes: ""
            });
          }}
          className="w-full bg-stone-900 hover:bg-stone-800 text-white dark:bg-white dark:hover:bg-stone-100 dark:text-stone-950 font-medium py-3 rounded-xl transition cursor-pointer"
        >
          Place Another Order
        </button>
      </div>
    );
  }

  return (
    <section id="order-form" className="py-20 bg-stone-50/50 dark:bg-slate-900/30 transition-colors duration-300 border-t border-stone-200/20 dark:border-slate-800/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-3xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Secure COD Checkout
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-stone-900 dark:text-white tracking-tight">
            Claim Your Risk-Free Product Today
          </h2>
          <p className="text-sm text-stone-500 dark:text-slate-400">
            Fill out the delivery credentials below. You only pay when our courier reaches your exact address safely.
          </p>
        </div>

        {/* Submission Error Banner */}
        {submitStatus === "error" && (
          <div className="mb-8 border border-rose-500/25 dark:border-rose-500/20 bg-rose-500/5 rounded-2xl p-5 flex flex-col md:flex-row md:items-center gap-4 text-left text-sm text-rose-600 dark:text-rose-400 max-w-4xl mx-auto transition-colors">
            <div className="flex items-start gap-3.5 flex-1">
              <LucideIcon name="AlertCircle" className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5 animate-pulse" />
              <div className="space-y-1">
                <h4 className="font-bold">Order Submission Delayed</h4>
                <p className="text-xs text-stone-600 dark:text-slate-400 leading-relaxed">
                  Could not insert directly into Supabase table: <code className="bg-rose-500/10 px-1 py-0.5 rounded font-mono font-bold">{errorMessage}</code>. You might be running with placeholder keys.
                </p>
                <p className="text-[11px] text-indigo-600 dark:text-indigo-400">
                  💡 Hint: This is expected if your database is not setup yet. Click on the right to simulate success!
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                const payload = {
                  customer_name: formData.customer_name.trim() || "Test Customer",
                  phone: formData.phone.trim() || "+254 700 000 000",
                  email: formData.email.trim() || "test@gmail.com",
                  city: formData.city.trim() || "Nairobi",
                  address: formData.address.trim() || "CBD Main Street",
                  country: formData.country,
                  product_name: CONFIG.PRODUCT_NAME,
                  product_variant: formData.product_variant,
                  quantity: formData.quantity,
                  notes: formData.notes.trim() || null,
                  status: "pending" as const,
                  is_local_mock: true
                };
                
                // Save to simulated LocalStorage database
                const mockList = JSON.parse(localStorage.getItem("sandbox_orders") || "[]");
                mockList.push(payload);
                localStorage.setItem("sandbox_orders", JSON.stringify(mockList));
                
                // Show successful Order Receipt transition
                setSubmitStatus("success");
                confetti({
                  particleCount: 120,
                  spread: 80,
                  origin: { y: 0.6 },
                  colors: ["#4f46e5", "#10b981", "#fbbf24", "#ef4444", "#3b82f6"]
                });
              }}
              className="w-full md:w-auto text-xs font-bold text-indigo-700 dark:text-indigo-400 hover:text-white dark:hover:text-stone-950 hover:bg-indigo-600 dark:hover:bg-indigo-400 bg-white dark:bg-slate-900 border border-indigo-500/20 hover:border-indigo-600 px-4 py-2 rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5 shadow-sm shrink-0 whitespace-nowrap self-start md:self-center"
            >
              Test Checkout Success Sequence
              <LucideIcon name="ShieldCheck" className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
          
          {/* Left Form Column (8 columns wide) */}
          <form 
            onSubmit={handleSubmit}
            className="lg:col-span-7 border border-stone-200/60 dark:border-slate-800/60 bg-white/70 dark:bg-slate-950/70 backdrop-blur-md p-6 sm:p-8 rounded-3xl shadow-xl space-y-6"
          >
            <h3 className="font-display font-bold text-lg text-stone-900 dark:text-white pb-4 border-b border-stone-100 dark:border-slate-900">
              1. Delivery Credentials
            </h3>

            {/* Customer Name Input */}
            <div className="space-y-1.5 text-left">
              <label htmlFor="customer_name" className="text-xs font-semibold text-stone-700 dark:text-slate-300 flex items-center gap-1.5">
                <LucideIcon name="User" className="w-3.5 h-3.5 text-stone-400" />
                Your Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                id="customer_name"
                name="customer_name"
                value={formData.customer_name}
                onChange={handleChange}
                placeholder="e.g. Kennedy Mugendi"
                className={`w-full px-4.5 py-3 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2 dark:bg-slate-900/40 text-stone-900 dark:text-white ${
                  errors.customer_name 
                    ? "border-rose-400 focus:ring-rose-500/10 focus:border-rose-500" 
                    : "border-stone-200 dark:border-slate-800 focus:ring-indigo-500/10 focus:border-indigo-500"
                }`}
              />
              {errors.customer_name && (
                <p className="text-2xs text-rose-500 font-medium flex items-center gap-1">
                  <LucideIcon name="AlertCircle" className="w-3 h-3 text-rose-500" />
                  {errors.customer_name}
                </p>
              )}
            </div>

            {/* Customer Phone Input */}
            <div className="space-y-1.5 text-left">
              <label htmlFor="phone" className="text-xs font-semibold text-stone-700 dark:text-slate-300 flex items-center gap-1.5">
                <LucideIcon name="Phone" className="w-3.5 h-3.5 text-stone-400" />
                WhatsApp / Call Phone Number <span className="text-rose-500">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g. +254 700 123 456"
                className={`w-full px-4.5 py-3 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2 dark:bg-slate-900/40 text-stone-900 dark:text-white ${
                  errors.phone 
                    ? "border-rose-400 focus:ring-rose-500/10 focus:border-rose-500" 
                    : "border-stone-200 dark:border-slate-800 focus:ring-indigo-500/10 focus:border-indigo-500"
                }`}
              />
              {errors.phone && (
                <p className="text-2xs text-rose-500 font-medium flex items-center gap-1">
                  <LucideIcon name="AlertCircle" className="w-3 h-3 text-rose-500" />
                  {errors.phone}
                </p>
              )}
              <span className="inline-block text-3xs text-stone-400 dark:text-slate-500 font-mono">
                We'll call this number to coordinate arrival windows.
              </span>
            </div>

            {/* Customer Email Input (Optional) */}
            <div className="space-y-1.5 text-left">
              <label htmlFor="email" className="text-xs font-semibold text-stone-700 dark:text-slate-300 flex items-center gap-1.5">
                <LucideIcon name="Mail" className="w-3.5 h-3.5 text-stone-400" />
                Email Address <span className="text-stone-400 dark:text-slate-500 font-normal">(Optional)</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. example@gmail.com"
                className={`w-full px-4.5 py-3 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2 dark:bg-slate-900/40 text-stone-900 dark:text-white ${
                  errors.email 
                    ? "border-rose-400 focus:ring-rose-500/10 focus:border-rose-500" 
                    : "border-stone-200 dark:border-slate-800 focus:ring-indigo-500/10 focus:border-indigo-500"
                }`}
              />
              {errors.email && (
                <p className="text-2xs text-rose-500 font-medium flex items-center gap-1">
                  <LucideIcon name="AlertCircle" className="w-3 h-3 text-rose-500" />
                  {errors.email}
                </p>
              )}
            </div>

            {/* City and Address Inputs (2 Column Grid) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="space-y-1.5 text-left">
                <label htmlFor="city" className="text-xs font-semibold text-stone-700 dark:text-slate-300 flex items-center gap-1.5">
                  <LucideIcon name="Building" className="w-3.5 h-3.5 text-stone-400" />
                  City / Town <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="e.g. Nairobi"
                  className={`w-full px-4.5 py-3 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2 dark:bg-slate-900/40 text-stone-900 dark:text-white ${
                    errors.city 
                      ? "border-rose-400 focus:ring-rose-500/10 focus:border-rose-500" 
                      : "border-stone-200 dark:border-slate-800 focus:ring-indigo-500/10 focus:border-indigo-500"
                  }`}
                />
                {errors.city && (
                  <p className="text-2xs text-rose-500 font-medium flex items-center gap-1">
                    <LucideIcon name="AlertCircle" className="w-3 h-3 text-rose-500" />
                    {errors.city}
                  </p>
                )}
              </div>

              <div className="space-y-1.5 text-left">
                <label htmlFor="country" className="text-xs font-semibold text-stone-700 dark:text-slate-300 flex items-center gap-1.5">
                  <LucideIcon name="MapPin" className="w-3.5 h-3.5 text-stone-400" />
                  Country
                </label>
                <input
                  type="text"
                  id="country"
                  name="country"
                  value={formData.country}
                  disabled
                  className="w-full px-4.5 py-3 border border-stone-200 dark:border-slate-800 rounded-xl text-sm bg-stone-50 dark:bg-slate-900/20 text-stone-500 dark:text-slate-500 cursor-not-allowed"
                />
              </div>

            </div>

            {/* Address Input */}
            <div className="space-y-1.5 text-left">
              <label htmlFor="address" className="text-xs font-semibold text-stone-700 dark:text-slate-300 flex items-center gap-1.5">
                <LucideIcon name="MapPin" className="w-3.5 h-3.5 text-stone-400" />
                Delivery Address / Apt / Street <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="e.g. Room 4B, Kilimani Arc, Rose Avenue"
                className={`w-full px-4.5 py-3 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2 dark:bg-slate-900/40 text-stone-900 dark:text-white ${
                  errors.address 
                    ? "border-rose-400 focus:ring-rose-500/10 focus:border-rose-500" 
                    : "border-stone-200 dark:border-slate-800 focus:ring-indigo-500/10 focus:border-indigo-500"
                }`}
              />
              {errors.address && (
                <p className="text-2xs text-rose-500 font-medium flex items-center gap-1">
                  <LucideIcon name="AlertCircle" className="w-3 h-3 text-rose-500" />
                  {errors.address}
                </p>
              )}
            </div>

            {/* Notes Textarea */}
            <div className="space-y-1.5 text-left">
              <label htmlFor="notes" className="text-xs font-semibold text-stone-700 dark:text-slate-300 flex items-center gap-1.5">
                <LucideIcon name="Info" className="w-3.5 h-3.5 text-stone-400" />
                Delivery Instructions <span className="text-stone-400 dark:text-slate-500 font-normal">(Optional)</span>
              </label>
              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="e.g. Call before arrival. Drop with gate receptionist if not pickable."
                rows={3}
                className="w-full px-4.5 py-3 border border-stone-200 dark:border-slate-800 rounded-xl text-sm bg-white dark:bg-slate-900/40 text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 resize-none transition-all"
              />
            </div>

            {/* Form Checkout Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-4 rounded-xl font-display font-semibold transition-all duration-300 text-white flex items-center justify-center gap-3 cursor-pointer shadow-lg active:scale-[0.99] select-none ${
                isSubmitting 
                  ? "bg-indigo-650 cursor-wait bg-gradient-to-tr from-indigo-700 to-indigo-500" 
                  : "bg-indigo-600 hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400 shadow-indigo-600/10 hover:shadow-indigo-600/20 bg-gradient-to-tr from-indigo-700 to-indigo-500"
              }`}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Recording Secure Order...
                </>
              ) : (
                <>
                  <LucideIcon name="ShieldCheck" className="w-5 h-5 text-white" />
                  Order COD — Total: {CONFIG.CURRENCY} {totalAmount}
                </>
              )}
            </button>
          </form>

          {/* Right Summary Column (5 columns wide) */}
          <div className="lg:col-span-12 xl:col-span-5 lg:sticky lg:top-24 space-y-6">
            
            <div className="border border-stone-200/60 dark:border-slate-800/60 bg-white/70 dark:bg-slate-950/70 backdrop-blur-md p-6 sm:p-7 rounded-3xl shadow-xl space-y-6 text-left">
              <h3 className="font-display font-bold text-lg text-stone-900 dark:text-white pb-4 border-b border-stone-100 dark:border-slate-900">
                2. Order Summary
              </h3>

              {/* Product Info Block */}
              <div className="flex gap-4 p-3 bg-stone-50 dark:bg-slate-900/40 rounded-2xl border border-stone-100 dark:border-slate-800/30">
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-white border border-stone-200 dark:border-slate-800 flex-shrink-0 flex items-center justify-center p-1">
                  <img
                    src={CONFIG.PRODUCT_IMAGE_URL}
                    alt={CONFIG.PRODUCT_NAME}
                    className="object-contain w-full h-full"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=200&auto=format&fit=crop";
                    }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-stone-900 dark:text-white truncate">{CONFIG.PRODUCT_NAME}</h4>
                  <p className="text-2xs text-stone-400 dark:text-slate-500 font-mono mt-0.5">Price: {CONFIG.PRICE_PER_UNIT} {CONFIG.CURRENCY} / Unit</p>
                  <span className="inline-flex items-center gap-1.5 mt-1.5 text-[10px] uppercase tracking-wide font-bold text-indigo-600 dark:text-indigo-400 font-mono">
                    ★ 4.9 Premium Edition
                  </span>
                </div>
              </div>

              {/* Variant Selector Form Choice */}
              <div className="space-y-2">
                <label htmlFor="product_variant" className="text-xs font-semibold text-stone-700 dark:text-slate-300">
                  Choose Color / Variant
                </label>
                <div className="relative">
                  <select
                    id="product_variant"
                    name="product_variant"
                    value={formData.product_variant}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-stone-200 dark:border-slate-800 rounded-xl text-sm bg-white dark:bg-slate-900/40 text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 appearance-none pr-10 cursor-pointer"
                  >
                    {CONFIG.VARIANTS.map((variant) => (
                      <option key={variant.id} value={variant.name}>
                        {variant.name}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-3.5 flex items-center pointer-events-none text-stone-400">
                    <LucideIcon name="ChevronDown" className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Quantity Changer Picker */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-stone-700 dark:text-slate-300 block">
                  Select Quantity
                </span>
                <div className="flex items-center justify-between border border-stone-200 dark:border-slate-800 rounded-xl p-2.5 bg-white dark:bg-slate-900/10">
                  <span className="text-xs text-stone-500 dark:text-slate-400 font-medium pl-2">Number of Items</span>
                  
                  <div className="flex items-center gap-1.5">
                    {/* Subtract Quantity Button */}
                    <button
                      type="button"
                      onClick={() => adjustQuantity(-1)}
                      disabled={formData.quantity <= 1}
                      className="w-9 h-9 rounded-lg border border-stone-200 dark:border-slate-800 text-stone-600 dark:text-slate-300 bg-stone-50 hover:bg-stone-100 dark:bg-slate-900 dark:hover:bg-slate-800 flex items-center justify-center cursor-pointer transition disabled:opacity-40 disabled:cursor-not-allowed select-none"
                    >
                      <LucideIcon name="Minus" className="w-3.5 h-3.5" />
                    </button>
                    
                    {/* Quantity Value */}
                    <span className="w-8 text-center text-sm font-display font-medium text-stone-900 dark:text-white">
                      {formData.quantity}
                    </span>
                    
                    {/* Add Quantity Button */}
                    <button
                      type="button"
                      onClick={() => adjustQuantity(1)}
                      disabled={formData.quantity >= 10}
                      className="w-9 h-9 rounded-lg border border-stone-200 dark:border-slate-800 text-stone-600 dark:text-slate-300 bg-stone-50 hover:bg-stone-100 dark:bg-slate-900 dark:hover:bg-slate-800 flex items-center justify-center cursor-pointer transition disabled:opacity-40 disabled:cursor-not-allowed select-none"
                    >
                      <LucideIcon name="Plus" className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Mini Invoice Summary calculations */}
              <div className="pt-4 border-t border-stone-100 dark:border-slate-800/40 space-y-3 font-mono text-xs text-stone-500 dark:text-slate-400">
                <div className="flex justify-between">
                  <span>Subtotal Price</span>
                  <span>{CONFIG.CURRENCY} {totalAmount}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Local Courier Delivery</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-wider text-[10px] bg-emerald-500/10 px-2 py-0.5 rounded">FREE SHIPPING</span>
                </div>
                <div className="flex justify-between items-center pt-3 border-t border-stone-100 dark:border-slate-800/40 font-display text-sm font-bold text-stone-900 dark:text-white">
                  <span>Grand Total (COD)</span>
                  <span>{CONFIG.CURRENCY} {totalAmount}</span>
                </div>
              </div>

              {/* Pay on Delivery trust flag */}
              <div className="p-3 bg-emerald-500/5 dark:bg-emerald-500/5 border border-emerald-500/10 rounded-2xl flex items-center gap-3">
                <LucideIcon name="ShieldCheck" className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                <div className="text-left">
                  <h4 className="text-2xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wide">Paid On Delivery Only</h4>
                  <p className="text-3xs text-stone-500 dark:text-slate-400">No deposit is charged. Inspect and test the product completely before releasing funds.</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
