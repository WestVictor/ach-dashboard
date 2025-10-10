export interface Payment{
    email: string,
    customerEmail: string,
    amount: number,
    description?: string,
    status: PaymentStatus,
    createdAt?: string
}

export const paymentStatusOptions = ["Success", "Pending", "Failure"] as const
export type PaymentStatus = typeof paymentStatusOptions[number]