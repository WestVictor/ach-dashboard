import { connectMongoDB } from "@/backend/mongodb";
import DailyStats from "@/backend/models/payment-models/daily-stats";
import { NextResponse } from "next/server";

export async function GET(){
    try {
        await connectMongoDB()

        const dailyStats = await DailyStats.find()

        for (const stats of dailyStats){
            if(stats.date === (new Date().toDateString())){
                return NextResponse.json({ stats }, { status: 200 })
            }
        };
        return NextResponse.json({ message: "Failed to get daily stat"}, { status: 400 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "Fail"}, { status: 500 })
    }
}