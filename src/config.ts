/**
 * COD Store Template Configuration
 * 
 * Beginners: Edit these variables to customize your Cash-on-Delivery store.
 * You can change your store name, product details, pricing, variants, and Supabase credentials here.
 */

export const CONFIG = {
  // Store Settings
  STORE_NAME: "VILLLAGE MART",
  
  // Product Settings
  PRODUCT_NAME: "Solace Arc Pro - Premium Ergonomic Mouse", // User placeholder: "YOUR PRODUCT NAME"
  PRODUCT_DESCRIPTION: "Experience ultimate wrist comfort and productivity with our zero-fatigue vertical wireless mouse. Crafted with soft-touch rubber, adaptive DPI switching, and a rechargeable silent-click engine.", // User placeholder: "YOUR PRODUCT DESCRIPTION"
  PRODUCT_IMAGE_URL: "/src/assets/images/premium_ergonomic_mouse_1779813070119.png", // Studio-quality product image asset
  
  PRICE_PER_UNIT: 49,
  CURRENCY: "KSH",
  DEFAULT_COUNTRY: "Kenya",
  
  // Product Variants
  VARIANTS: [
    { id: "variant-a", name: "Matte Cosmic Black" }, // Representing "Variant A"
    { id: "variant-b", name: "Arctic Birch Silver" }, // Representing "Variant B"
    { id: "variant-c", name: "Sage Pastel Green" }   // Representing "Variant C"
  ],
  
  // Supabase Configuration (INSERT only backend)
  SUPABASE_URL: "https://vrgjbjtahfwvfkwmceif.supabase.co",
  SUPABASE_PUBLISHABLE_KEY: "sb_publishable_AYKTGv2wIC02-4BXAlo_pw_onDT-o51",
  
  // Key Store Benefits (3 Cards)
  BENEFITS: [
    {
      title: "Zero Risk, Pay on Delivery",
      description: "Only pay when the package is delivered directly to your doorstep. Inspect first, pay second.",
      iconName: "ShieldCheck" // Matches Lucide Icon name
    },
    {
      title: "Ultra Ergonomic Grip",
      description: "A natural handshake angle reduces forearm strain by 37% for effortless all-day navigation.",
      iconName: "Zap"
    },
    {
      title: "Express 24h Free Delivery",
      description: "Dispatched from Nairobi. Fast delivery directly to your home or office with live tracking support.",
      iconName: "Truck"
    }
  ],
  
  // How Cash-on-Delivery (COD) Works Section
  COD_STEPS: [
    {
      step: "01",
      title: "Place Your Risk-Free Order",
      description: "Fill out your correct delivery address and contact phone number. No credit card or upfront deposit required."
    },
    {
      step: "02",
      title: "Confirm via Phone Call",
      description: "Our customer service support team will quickly text or call you to verify your delivery details and timing."
    },
    {
      step: "03",
      title: "Pay Only When Delivered",
      description: "Get the item in hand! Pay conveniently via M-Pesa or Cash only when our dispatch agent hands you your product."
    }
  ],
  
  // FAQ Section (3 Items)
  FAQS: [
    {
      question: "Are there any hidden delivery charges?",
      answer: "No, the price you see is the absolute total. Delivery is completely free and handled securely by our local courier partners."
    },
    {
      question: "How long does the package take to arrive?",
      answer: "Orders are shipped within 12 hours. Deliveries within metropolitan Nairobi take 24 hours, and other regional destinations take 2 to 3 business days."
    },
    {
      question: "Can I inspect the product before paying?",
      answer: "Absolutely! Cash-on-Delivery is chosen to protect you. You are free to inspect the packaging and make sure it is exactly what you ordered before paying our delivery rider."
    }
  ]
};
