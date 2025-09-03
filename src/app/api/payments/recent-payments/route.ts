import Customer from "@/backend/models/payment-models/customer";
import Payment from "@/backend/models/payment-models/payments";
import { connectMongoDB } from "@/backend/mongodb";
import { Customer as CustomerInterface } from "@/pages/CustomerPages/interface/customer-interface";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest){
    try {
        await connectMongoDB()

        const token = request.cookies.get('token')?.value

        const payments = await Payment.find({ email: token })
        
        let paymentIdentifierArray: any = []

        if (payments.length > 0){
           for (const payment of payments) {
                const customer = await Customer.findOne({ userEmail: token, email: payment.customerEmail })
                paymentIdentifierArray.push({ 
                    ...payment.toObject(), 
                    customerName: customer?.name, 
                    customerImageUrl: customer?.imageUrl 
                })
            }
        }
        
        return NextResponse.json({ payments: paymentIdentifierArray }, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "Fetch error" }, { status: 500 })
    }
}