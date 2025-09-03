import ReferralCode from "@/backend/models/auth-models/referral-codes";
import { connectMongoDB } from "@/backend/mongodb";
import { NextResponse } from "next/server";

export async function GET(){
    try {
        await connectMongoDB()
        const codes = await ReferralCode.find()
        
        let codeArray: string[] = []
        if (codes.length > 0){
            codes.forEach((item) => codeArray.push(item.code))
        }
        return NextResponse.json({ codes: codeArray }, { status: 200 })
    } catch (error) {
        return NextResponse.json({ message: "There was an error" }, { status: 500 })
    }

}