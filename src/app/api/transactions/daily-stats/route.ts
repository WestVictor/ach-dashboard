import { connectMongoDB } from "@/backend/mongodb";
import { NextRequest, NextResponse } from "next/server";
import Payment from "@/backend/models/payment-models/payments";
import Transaction from "@/backend/models/payment-models/transactions";
import Invoice from "@/backend/models/invoice-models/invoices";
import { Payment as PaymentInterface } from "@/pages/PaymentsPages/interfaces/payment-interface";
import { startOfDay, endOfDay } from "@/utils/data"

export async function GET(request: NextRequest){
    try {
        await connectMongoDB()

        const emailToken = request.cookies.get('token')?.value

        const transactionsToday = await Transaction.find({ 
            email: emailToken, 
            date: { $gte: startOfDay, $lte: endOfDay } 
        })

        const paymentsToday = await Payment.find({ 
            email: emailToken, 
            createdAt: { $gte: startOfDay, $lte: endOfDay } 
        })

        const pendingPayments = await Payment.find({ email: emailToken, status: "Pending" })

        let totalPendingPayments = 0

        if (pendingPayments.length > 0){
            pendingPayments.forEach((payment: PaymentInterface) => {
                totalPendingPayments += payment.amount
            })
        }
        const completedInvoices = await Invoice.find({ email: emailToken, status: "paid" })
        
        return NextResponse.json({ totalTransactionsToday: (transactionsToday.length + paymentsToday.length), totalPendingPayments, totalCompletedInvoices: completedInvoices.length }, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "Failed to get daily stat"}, { status: 500 })
    }
}