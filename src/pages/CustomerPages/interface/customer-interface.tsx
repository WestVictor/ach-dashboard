import { AccountType } from "@/pages/PaymentsPages/interfaces/bank-account-interface";
import { PaymentMethod } from "@/pages/InvoicePages/interface/invoice-interface";

export interface Customer {
  email: string;
  userEmail: string;
  name: string;
  businessName?: string;
  customerID: string,
  mobileNumber: string;
  customerType: CustomerType;
  accountNumber: string;
  accountType: AccountType;
  routingNumber: string;
  bankName: string;
  billingAddress: string;
  paymentMethod: PaymentMethod;
  imageUrl?: string;
  totalSpent: number;
  status: CustomerStatus;
  verificationStatus: VerificationStatus; 
  verificationDate: Date;
  enableRecurringPayment?: boolean;
  saveCustomer?: boolean;
  createdAt?: Date;
  updatedAt?: Date
}

export interface PaymentToken {
  email: string;
  customerEmail: string;
  lastUsed: Date;
  status: PaymentTokenStatus;
  tokenID: string
}

export interface TrackActivities {
  email: string;
  customerEmail: string;
  activity: string;
  date: Date
}

export interface InitiatePaymentInterface { 
  amount: string, 
  paymentMethod: PaymentMethod | null, 
  date: string 
}

export const customerTypeOptions = ["Individual", "Business", "Institutional", "Government", "Non-Profit"] as const
export type CustomerType = typeof customerTypeOptions[number]

export const customerStatusOptions = ["validated", "pending", "failed"] as const
export type CustomerStatus = typeof customerStatusOptions[number]

export const verificationStatusOptions = ["validated", "pending", "failed"] as const
export type VerificationStatus = typeof verificationStatusOptions[number]

export type PaymentTokenStatus = "active" | "not-active"
