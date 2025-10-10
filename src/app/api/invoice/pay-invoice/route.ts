import User from "@/backend/models/auth-models/user";
import Invoice from "@/backend/models/invoice-models/invoices";
import { NextRequest, NextResponse } from "next/server";
import { sendReminderEmail } from "../../auth/register/send-otp/resend";
import { invoicePaymentLink } from "@/utils/routeMap";
import Transaction from "@/backend/models/payment-models/transactions";

export async function POST(request: NextRequest){
    try {
        const data = await request.json()

        const user = await User.findOne({ email: data.email })
        if(!user) return NextResponse.json({ message: "Could not find user." }, { status: 400 })

        if (user.balance >= data.grandTotal){
            const paymentSuccess = await payInvoice(data)
            
            if(paymentSuccess){
                await User.updateOne({ email: data.email }, { balance: user.balance - parseFloat(data.grandTotal) })
                await Invoice.updateOne({ _id: data._id }, { status: "paid" })

                await Transaction.updateOne({ transactionID: data._id.toString() },{ status: "paid" })

                await sendReminderEmail(data, invoicePaymentLink, true)
                return NextResponse.json({ message: "Invoice payment successful"}, { status: 200})
            } else {
                return NextResponse.json({ message: "There was an error in transaction."}, { status: 400})
            }                
        } else {
            return NextResponse.json({ message: "Insufficient funds"}, { status: 400})
        }
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "Invoice payment fail"}, { status: 500})
    }
}

async function payInvoice(invoice: any){
    return true;
}