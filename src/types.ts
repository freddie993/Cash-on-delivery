/**
 * TypeScript definitions for the Premium COD Store Template
 */

export interface ProductVariant {
  id: string;
  name: string;
}

export interface Benefit {
  title: string;
  description: string;
  iconName: string;
}

export interface CodStep {
  step: string;
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface OrderFormInput {
  customer_name: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  country: string;
  product_variant: string;
  quantity: number;
  notes: string;
}

export interface OrderSubmission extends OrderFormInput {
  product_name: string;
  status: "pending";
}
