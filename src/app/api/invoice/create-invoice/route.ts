import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest){
    try {
        const request = await req.json()
        console.log(request)

        return NextResponse.json({ message: "Success" }, { status: 200 })
    } catch (error) {
        console.log(error);
        return NextResponse.json({ message: error }, { status: 500 })
    }
}