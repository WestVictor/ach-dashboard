import Otp from "@/backend/models/auth-models/otp";
import { connectMongoDB } from "@/backend/mongodb";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest){
    const { email, otp } = await req.json()
    try {
        await connectMongoDB()
        const dbOtp = await Otp.find({ email: email })

        if (dbOtp[0]?.otp === otp){
            return NextResponse.json({ message: "OTP correct" }, { status: 200})
        } else {
            return NextResponse.json({ message: "OTP incorrect" }, { status: 400})
        }
        
    } catch (error) {
        return NextResponse.json({ message: "There was an error" }, { status: 500})
    }
}