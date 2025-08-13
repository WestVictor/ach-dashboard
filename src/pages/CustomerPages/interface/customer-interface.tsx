import { AccountType } from "@/context/PaymentContext";

export interface Customer {
  email: string;
  userEmail: string;
  name: string;
  customerID: string,
  mobileNumber: string;
  accountNumber: string;
  accountType: AccountType;
  routingNumber: string;
  bankName: string;
  imageUrl?: string;
  totalSpent: number;
  status: CustomerStatus;
  verificationStatus: VerificationStatus; 
  verificationDate: Date;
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

export type CustomerStatus = "validated" | "pending" | "failed"
export type VerificationStatus = "verified" | "not-verified"
export type PaymentTokenStatus = "active" | "not-active"