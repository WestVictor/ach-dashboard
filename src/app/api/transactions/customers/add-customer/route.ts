import Customer from "@/backend/models/payment-models/customer";
import PaymentToken from "@/backend/models/payment-models/payment-tokens";
import { connectMongoDB } from "@/backend/mongodb";
import { encryptData, generateToken } from "@/utils/crypto";
import { placeholderImageURL } from "@/utils/data";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest){
    try {
        const emailToken = request.cookies.get('token')?.value
        if (!emailToken) return NextResponse.json({ message: "User email not found" }, { status: 400 })
        
        const data = await request.json()
        console.log(data)

        const randNumForID = (Math.floor(100000 + Math.random() * 900000)).toString();

        await connectMongoDB()

        await Customer.insertOne({
            userEmail: emailToken,
            imageUrl: placeholderImageURL,
            customerID: `CUST-${randNumForID}`,
            totalSpent: 0,
            status: "pending",
            verificationStatus: "pending",
            ...data
        })
        
        await PaymentToken.insertOne({ email: emailToken, customerEmail: data.email, status: "active", tokenID: await encryptData(generateToken()) })

        return NextResponse.json({ message: "Success" }, { status: 200 })

        
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "There was an error" }, { status: 500 })
    }
}

