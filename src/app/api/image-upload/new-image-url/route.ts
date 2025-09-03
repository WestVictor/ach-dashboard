import User from "@/backend/models/auth-models/user"
import { connectMongoDB } from "@/backend/mongodb"
import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest){
    try {
        const { imageUrl, id } = await request.json()

        await connectMongoDB()

        await User.updateOne({ _id: id }, { imageUrl })
        return NextResponse.json({ message: "Successfully updated profile image for user." }, { status: 200 })
    } catch (error) {
        return NextResponse.json({ message: "Failed to upload profile image for user." }, { status: 500 })
    }
}