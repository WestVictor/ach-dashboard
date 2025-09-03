import User from "@/backend/models/auth-models/user";
import { connectMongoDB } from "@/backend/mongodb";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest){
    try {
        const { email, password } = await req.json()

        await connectMongoDB()
        const user = await User.findOne({ email: email})
        if (!user){
            return NextResponse.json({ message: "No record found" }, { status: 400 })
        } 
        
        if (await bcrypt.compare(password, user.password)){
            return NextResponse.json({ message: "Password cannot be the same as previous one" }, { status: 400 })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        await User.updateOne({ email: email}, { password: hashedPassword})
        return NextResponse.json({ message: "Successfully changed password" }, { status: 200 })
    } catch (error) {
        return NextResponse.json({ message: "There was an error" }, { status: 500 })
    }
}