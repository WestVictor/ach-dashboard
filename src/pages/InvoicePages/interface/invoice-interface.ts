export interface ListItem {
  
  name: string;
  quantity: number;
  unitPrice: number;
  total: number
}

export type PaymentMethod = "bank transfer" | "credit card" | "debit card";
export type BillingCycle = "daily" | "weekly" | "biweekly" | "monthly" | "bimonthly";
export type InvoiceStatus = "pending" | "overdue" | "paid";

export interface Invoice {
  nameOfCustomer?: string,
  email: string;
  customerEmail: string;
  billingAddress?: string;
  invoiceNumber: string;    // matches INV-XXXX pattern
  issueDate: string;        // MM/DD/YYYY
  dueDate: string;          // MM/DD/YYYY
  firstBillingDate: string; // MM/DD/YYYY
  listItems: ListItem[];
  grandTotal: number;
  paymentMethod: PaymentMethod;
  enableRecurringPayment?: boolean;
  billingCycle: BillingCycle;
  enableAutoPay?: boolean;
  status: InvoiceStatus;
  createdAt?: Date;
  updatedAt?: Date;
}

export const defaultInvoice: Invoice = {
  email: "",
  customerEmail: "",
  billingAddress: "",
  invoiceNumber: "",
  issueDate: "",
  dueDate: "",
  firstBillingDate: "",
  listItems: [],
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
export const billingCycleOptions = ["Daily", "Weekly", "Biweekly", "Monthly", "Bimonthly"] as const

export interface FilterCategories {
  all: boolean;
  paid: boolean;
  pending: boolean;
  overdue: boolean;
}