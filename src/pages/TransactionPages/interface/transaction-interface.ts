import { PaymentMethod } from "@/pages/InvoicePages/interface/invoice-interface";

export interface Transaction {
  email: string;
  customerEmail: string;
  date: Date;
  description?: string;
  amount: number;
  paymentMethod: PaymentMethod;
  status: TransactionStatus;
  type: TransactionType;
  createdAt?: Date;
  updatedAt?: Date;
}

export const transactionStatusOptions = ["pending", "paid", "overdue"] as const
export type TransactionStatus = typeof transactionStatusOptions[number]

export const transactionTypeOptions = ["payment", "refund", "invoice"] as const
export type TransactionType = typeof transactionTypeOptions[number]