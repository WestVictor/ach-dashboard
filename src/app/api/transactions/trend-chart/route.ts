import DailyStats from "@/backend/models/payment-models/daily-stats";
import { connectMongoDB } from "@/backend/mongodb";
import { NextResponse } from "next/server";

export async function GET(){
    try {
        await connectMongoDB()

        const stats = await DailyStats.find()
        let dateData: string[] = []
        let revenueData: number[] = []

        stats.forEach((item) => {
            dateData.push(`${item.date.split(" ")[1]} ${item.date.split(" ")[2]}`)
            revenueData.push(item.revenue)
        })

        if (stats.length < 1){
            return NextResponse.json({ message: "Stats are not available" }, { status: 500 })
        }

        return NextResponse.json({ dateData, revenueData }, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "There was an error" }, { status: 500 })
    }
}