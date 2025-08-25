import TrackActivities from "@/backend/models/payment-models/track-activities";
import { connectMongoDB } from "@/backend/mongodb";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest){
    try {
        const customerEmail = request.nextUrl.searchParams.get("customer-email")
        
        if (!customerEmail){
            return NextResponse.json({ message: "Attach an email to track activity" }, { status: 400 })
        }

        await connectMongoDB()

        const emailToken = request.cookies.get("token")?.value || ""

        const activities = await TrackActivities.find({ email: emailToken, customerEmail }).sort({ date: -1 })
        
        return NextResponse.json({ activities }, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "An unexpected error occured" }, { status: 500 })
    }
}

export async function POST(request: NextRequest){
    try {
        const { customerEmail, activity } = await request.json()
        
        if (!activity){
            return NextResponse.json({ message: "Attach an activity to track" }, { status: 400 })
        }

        if (!customerEmail){
            return NextResponse.json({ message: "Attach an email to track activity" }, { status: 400 })
        }

        await connectMongoDB()

        const emailToken = request.cookies.get("token")?.value || ""

        await TrackActivities.create({ email: emailToken, customerEmail, activity, date: Date.now() })

        return NextResponse.json({ message: `Activity successfully tracked for ${customerEmail}` }, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "An unexpected error occured" }, { status: 500 })
    }
}