"use server"
import User from "@/backend/models/auth-models/user"
import { connectMongoDB } from "@/backend/mongodb"
import { cookies } from "next/headers"
import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest){
    try {
        const { email } = await req.json()

        await connectMongoDB()
        const user = await User.find({ email: email })

        if (user.length !== 1){
            return NextResponse.json({ message: "Email isn't in our records"}, { status: 400 })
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