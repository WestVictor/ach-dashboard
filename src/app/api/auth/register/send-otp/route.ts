import { NextRequest, NextResponse } from "next/server";
import { sendOTPEmail } from "./resend";
import { connectMongoDB } from "@/backend/mongodb";
import Otp from "@/backend/models/auth-models/otp";
import TempUser from "@/backend/models/auth-models/temp-user";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";

export async function POST(req: NextRequest){
    try {
        const { fullName, email, password, referralCode, business } = await req.json()
        
        const otp = (Math.floor(100000 + Math.random() * 900000)).toString();

        await connectMongoDB()
        const otps = await Otp.find({ email: email });
        
        if (otps.length === 0){
            await Otp.create({ otp, email })
        } else {
            return NextResponse.json({message: "We have already sent an OTP to this email address"}, { status: 400 })
        }

        await sendOTPEmail(email, otp, fullName)

        const hashedPassword = await bcrypt.hash(password, 10)
        
        // await connectMongoDB()
        const tempUsers = await TempUser.find({ email: email });

        if (tempUsers.length === 0){
            await TempUser.create({ fullName, email, password: hashedPassword, referralCode, business })
        } else {
            return NextResponse.json({message: "Temp User already exists"}, { status: 400 })
        }
        
        (await cookies()).set('otp-access', 'true', {
            httpOnly: true,
            maxAge: 5 * 60, // expires in 5 minutes
            path: '/',
        })
        return NextResponse.json({ message: { fullName, email, password, referralCode, business } }, { status: 200 })
    } catch (error) {
        return NextResponse.json({ message: `There was an error: ${error}` }, { status: 200 })
    }
}