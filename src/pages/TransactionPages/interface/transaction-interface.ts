export interface Transaction {
  email: string;
  customerEmail: string;
  date: Date;
  description?: string;
  amount: number;
  paymentMethod: string;
  status: TransactionStatus;
  type: "payment" | "refund" | "invoice";
  createdAt?: Date;
  updatedAt?: Date;
}

export type TransactionStatus = "pending" | "paid" | "overdue"