import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest){
    try {
        console.log(await req.json())
        return NextResponse.json({ message: "Successfully refunded" }, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: `There was an error: ${error}` }, { status: 500 })
    }
}