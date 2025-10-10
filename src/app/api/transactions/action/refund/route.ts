import User from "@/backend/models/auth-models/user";
import Transaction from "@/backend/models/payment-models/transactions";
import { encryptData } from "@/utils/crypto";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest){
    try {
        const { transaction, refundDetails } = await req.json()
        const emailToken = req.cookies.get("token")?.value
        if(!emailToken) return NextResponse.json({ message: "Please log in again" }, { status: 400 })

        const user = await User.findOne({ email: emailToken })
        if(!user) return NextResponse.json({ message: "Please log in again" }, { status: 400 })
        
        const refund = await makeRefund(parseFloat(transaction.amount), transaction.customerEmail)

        if (refund){
            await User.updateOne({ email: emailToken }, { balance: user.balance + parseFloat(transaction.amount) })

            await Transaction.create({ 
                email: emailToken,
                customerEmail: transaction.customerEmail,
                transactionID: await encryptData(user._id),
                date: new Date(),
                description: `Refund of ${transaction.description}`,
                amount: transaction.amount,
                paymentMethod: transaction.paymentMethod,
                status: "paid",
                type: "refund"
            })
        }
        return NextResponse.json({ message: "Successfully refunded" }, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: `There was an error: ${error}` }, { status: 500 })
    }
}

async function makeRefund(amount: number, email: string) {
    return true
}