export interface bankAccountInterface {
    accountName: string, 
    bankName: string, 
    accountNumber: string, 
    accountType: AccountType,
    saveCustomer?: boolean,
    confirmInput: boolean   
}

export const accountTypeOptions = ["Savings", "Checking"] as const
export type AccountType = typeof accountTypeOptions[number]