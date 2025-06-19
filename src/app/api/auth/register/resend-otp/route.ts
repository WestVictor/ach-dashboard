import Otp from "@/backend/models/auth-models/otp";
import TempUser from "@/backend/models/auth-models/temp-user";
import { connectMongoDB } from "@/backend/mongodb";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest){
    try {
        const email = await req.json()

        await connectMongoDB()
        await Otp.deleteOne({ email: email })
        await TempUser.deleteOne({ email: email })
        
        return NextResponse.json({ message: "Success" }, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "Failure" }, { status: 500 })
    }
}