import Customer from "@/backend/models/payment-models/customer";
import { connectMongoDB } from "@/backend/mongodb";
import { Customer as CustomerInterface } from "@/pages/CustomerPages/interface/customer-interface";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const data: CustomerInterface = await request.json()
        const res = await validateCustomer(data)

        await connectMongoDB()
        const emailToken = request.cookies.get('token')?.value
        if (!emailToken) return NextResponse.json({ message: "User email not found" }, { status: 400 })

        if (res === 0) {
            await Customer.updateOne({ userEmail: emailToken, email: data.email }, { verificationStatus: 'validated', verificationDate: new Date() })
            return NextResponse.json({ message: "SUCCESS" }, { status: 200 })
        }

        if (res === 1){
            await Customer.updateOne({ userEmail: emailToken, email: data.email }, { verificationStatus: 'failed', verificationDate: new Date() })
            return NextResponse.json({ message: "FAILED" }, { status: 400 })
        }

        return NextResponse.json({ message: "FAILED" }, { status: 400 })
    } catch (error){
        return NextResponse.json({ message: "There was an error" }, { status: 500 })
    }
}

const validateCustomer = async (customer: CustomerInterface): Promise<number> => { 
    await new Promise((resolve) => setTimeout(resolve, 5000))
    return 0
}