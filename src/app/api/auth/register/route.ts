import { NextRequest, NextResponse } from "next/server";
import { connectMongoDB } from "@/backend/mongodb"
import User from "@/backend/models/auth-models/user"
import TempUser from "@/backend/models/auth-models/temp-user";

export async function POST(req: NextRequest){
    try {
        const { email } = await req.json()

        await connectMongoDB()
        const tempUser = await TempUser.find({ email })
        console.log(tempUser)

        if (tempUser.length !== 1){
            return NextResponse.json({ message: "Temp User not found" }, { status: 400 })
        }

        const { fullName, password, referralCode, business } = tempUser[0]
        // password has already been encrypted in tempUser

        const users = await User.find({ email: email });

        if (users.length === 0){
            await User.create({ fullName, email, password, referralCode, business, role: "user" })
        } else {
            return NextResponse.json({message: "Email Already in Use"}, { status: 400 })
        }
        
        return NextResponse.json({message: "User registered"}, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({message: "An error occured"}, {status: 500})
    }
}