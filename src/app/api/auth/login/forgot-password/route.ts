"use server"
import Otp from "@/backend/models/auth-models/otp"
import User from "@/backend/models/auth-models/user"
import { connectMongoDB } from "@/backend/mongodb"
import { cookies } from "next/headers"
import { NextRequest, NextResponse } from "next/server"
import { sendOTPEmail } from "../../register/send-otp/resend"

export async function POST(req: NextRequest){
    try {
        const { email } = await req.json()

        const otp = (Math.floor(100000 + Math.random() * 900000)).toString();

        await connectMongoDB()

        const user = await User.find({ email: email })
        const otps = await Otp.find({ email: email })

        if (user.length !== 1){
            return NextResponse.json({ message: "Email isn't in our records"}, { status: 400 })
        }

        if (otps.length === 0){
            await Otp.create({ otp, email })
            await sendOTPEmail(email, otp, '', true)
        } else {
            return NextResponse.json({message: "We have already sent an OTP to this email address"}, { status: 400 })
        }

        (await cookies()).set('create-access', 'userToken', {
            path: '/',
            httpOnly: true,
            maxAge: 5 * 60
        })
        return NextResponse.json({ message: email }, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "There was an error"}, { status: 500 })
    }
}