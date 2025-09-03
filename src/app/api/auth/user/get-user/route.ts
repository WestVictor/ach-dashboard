import User from "@/backend/models/auth-models/user";
import { connectMongoDB } from "@/backend/mongodb";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest){
    try {
        
        const token = request.cookies.get('token')?.value
        if (!token) return NextResponse.json({ message: "You have been logged out. Log in again" }, { status: 400 })

        await connectMongoDB()
        const user = await User.find({ email: token })
        if (user.length !== 1) return NextResponse.json({ message: "User not found" }, { status: 400 })

        return NextResponse.json({ user: user[0] }, { status: 200 })
    } catch (error) {
        return NextResponse.json({ message: "There was an error" }, { status: 500 })
    }

}