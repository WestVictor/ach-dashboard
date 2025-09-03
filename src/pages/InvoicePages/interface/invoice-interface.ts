import { Types } from "mongoose";

export interface LineItem {
  name: string;
  quantity: number;
  unitPrice: number;
  total: number
}

export interface Invoice {
  _id?: Types.ObjectId | string,
  nameOfCustomer: string,
  email: string;
  customerEmail: string;
  billingAddress?: string;
  invoiceNumber: string;    // matches INV-XXXX pattern
  issueDate: string;        // MM/DD/YYYY
  dueDate: string;          // MM/DD/YYYY
  firstBillingDate?: string; // MM/DD/YYYY
  lineItems: LineItem[];
  grandTotal: number;
  paymentMethod: PaymentMethod;
  enableRecurringPayment?: boolean;
  billingCycle?: BillingCycle;
  enableAutoPay?: boolean;
  status: InvoiceStatus;
  createdAt?: Date;
  updatedAt?: Date;
  __v?: number
}

export const defaultInvoice: Invoice = {
  email: "",
  nameOfCustomer: "",
  customerEmail: "",
  billingAddress: "",
  invoiceNumber: "",
  issueDate: "",
  dueDate: "",
  firstBillingDate: "",
  lineItems: [],
  grandTotal: 0,
  paymentMethod: "" as PaymentMethod,
  billingCycle: "" as BillingCycle,
  status: "" as InvoiceStatus,
  createdAt: undefined,
  updatedAt: undefined
};

export interface InvoiceStats {
    totalPaid: number;
    totalPending: number;
    totalOverdue: number;
}

export const paymentMethodOptions = ["Bank transfer", "Credit card", "Debit card"] as const
export const billingCycleOptions = ["Once", "Daily", "Weekly", "Biweekly", "Monthly", "Bimonthly"] as const
export const invoiceStatusOptions = ["pending", "overdue", "paid"] as const

export type PaymentMethod = typeof paymentMethodOptions[number];
export type BillingCycle = typeof billingCycleOptions[number];
export type InvoiceStatus = typeof invoiceStatusOptions[number];

export interface FilterCategories {
  all: boolean;
  paid: boolean;
  pending: boolean;
  overdue: boolean;
}