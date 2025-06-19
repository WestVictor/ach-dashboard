import User from "@/backend/models/auth-models/user";
import { connectMongoDB } from "@/backend/mongodb";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";

export async function POST(req: NextRequest){

    try {
        const { email, password } = await req.json()

        await connectMongoDB()
        const user = await User.find({ email: email })

        if (user.length > 1){
            return NextResponse.json({message: "There are too many accounts using this email"}, {status: 500})
        } else if (user.length === 0){
            return NextResponse.json({message: "Email is not in our records"}, {status: 400})
        }

        const hashedPassword = user[0].password
        const passwordIsCorrect = await bcrypt.compare(password, hashedPassword)
        
        if (passwordIsCorrect){
            (await cookies()).set({
                name: 'token',
                value: 'userToken',
                httpOnly: true,
                path: '/',
                maxAge: 60 * 60 * 24,
            })
           return NextResponse.json({message: "Success"}, {status: 200}) 
        } else {
            return NextResponse.json({message: "Password is invalid"}, {status: 400})
        }
    } catch (error) {
        return NextResponse.json({message: "There was an error"}, {status: 500})
    }

}