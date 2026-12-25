import { PaymentMethod } from "@/pages/InvoicePages/interface/invoice-interface"

export interface bankAccountInterface {
    accountName: string, 
    bankName: string, 
    accountNumber: string, 
    routingNumber: string,
    accountType: AccountType,
    paymentMethod: PaymentMethod,
    saveCustomer?: boolean,
    confirmInput: boolean   
}

export const accountTypeOptions = ["Personal Savings", "Personal Checking", "Business Savings", "Business Checking"] as const
export type AccountType = typeof accountTypeOptions[number]