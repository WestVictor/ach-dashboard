import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest){
    try {
        const paymentInformation = await req.json()
        console.log(paymentInformation)

        return NextResponse.json({ message: "Successful" }, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "Failed" }, { status: 500 })
    }
}