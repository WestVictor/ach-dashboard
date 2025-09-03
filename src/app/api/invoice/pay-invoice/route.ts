import User from "@/backend/models/auth-models/user";
import Invoice from "@/backend/models/invoice-models/invoices";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest){
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const data = await request.json()

        const user = await User.findOne({ email: data.email })
        if(!user) return NextResponse.json({ message: "Could not find user." }, { status: 400 })

        if (user.balance >= data.grandTotal){
            const paymentSuccess = await payInvoice(data)

            
            if(paymentSuccess){
                await User.updateOne({ email: data.email }, { balance: user.balance - parseFloat(data.grandTotal) }, { session })
                await Invoice.updateOne({ _id: data._id }, { status: "paid" }, { session })

                await session.commitTransaction()
                return NextResponse.json({ message: "Invoice payment successful"}, { status: 200})
            } else {
                await session.abortTransaction()
                return NextResponse.json({ message: "There was an error in transaction."}, { status: 400})
            }                
        } else {
            await session.abortTransaction()
            return NextResponse.json({ message: "Insufficient funds"}, { status: 400})
        }
    } catch (error) {
        await session.abortTransaction()
        console.log(error)
        return NextResponse.json({ message: "Invoice payment fail"}, { status: 500})
    } finally {
        session.endSession()
    }
}

async function payInvoice(invoice: any){
    return true;
}