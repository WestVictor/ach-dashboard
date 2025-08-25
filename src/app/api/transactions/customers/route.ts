import Customer from "@/backend/models/payment-models/customer";
import { connectMongoDB } from "@/backend/mongodb";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        await connectMongoDB()

        const emailToken = request.cookies.get('token')?.value
        if (!emailToken) return NextResponse.json({ message: "User email not found" }, { status: 400 })

        const customers = await Customer.find({ userEmail: emailToken }).sort({ totalSpent: -1 })

        if (customers.length < 1){
            return NextResponse.json({ message: "Customer data not available" }, { status: 500 })
        }

        return NextResponse.json({ customers }, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "There was an error" }, { status: 500 })
    }
}

export async function PUT(request: NextRequest){
    try {
        await connectMongoDB()

        const emailToken = request.cookies.get('token')?.value
        if (!emailToken) return NextResponse.json({ message: "User email not found" }, { status: 400 })
        const data = await request.json()

        const { previousEmail, ...newData } = data

        await Customer.updateOne({ userEmail: emailToken, email: data.previousEmail }, { ...newData })

        return NextResponse.json({ message: "SUCCESS" }, { status: 200 })
    } catch (error) {
        return NextResponse.json({ message: "There was an error" }, { status: 500 })
    }
}

export async function DELETE(request: NextRequest){
    try {
        await connectMongoDB()

        const emailToken = request.cookies.get('token')?.value
        if (!emailToken) return NextResponse.json({ message: "User email not found" }, { status: 400 })
        const customerEmail = await request.json()

        await Customer.deleteOne({ userEmail: emailToken, email: customerEmail })

        return NextResponse.json({ message: "SUCCESS" }, { status: 200 })
    } catch (error) {
        return NextResponse.json({ message: "There was an error" }, { status: 500 })
    }
}