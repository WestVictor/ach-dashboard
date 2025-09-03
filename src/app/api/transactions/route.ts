import { connectMongoDB } from "@/backend/mongodb";
import Transaction from "@/backend/models/payment-models/transactions";
import Customer from "@/backend/models/payment-models/customer";
import { NextRequest, NextResponse } from "next/server";


export async function GET(request: NextRequest){
    try {
        await connectMongoDB()
        
        const emailToken = request.cookies.get('token')?.value
        if (!emailToken) return NextResponse.json({ message: "User email not found" }, { status: 400 })

        let transactions = await Transaction.find({ email: emailToken }).sort({ date: -1 })
        
        const customers = await Customer.find({ userEmail: emailToken})

        return NextResponse.json({ transactions, customers }, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "There was an error"}, { status: 500 })
    }
}
