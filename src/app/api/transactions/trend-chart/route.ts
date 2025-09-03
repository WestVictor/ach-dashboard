import Transaction from "@/backend/models/payment-models/transactions";
import { connectMongoDB } from "@/backend/mongodb";
import { MonthlyStats } from "@/pages/DashboardPages/interfaces/stats-interface";
import { endOfDay, startLast30Days } from "@/utils/data";
import { formatDateDayMonth } from "@/utils/helpers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest){
    try {
        const emailToken = request.cookies.get('token')?.value
        if(!emailToken) return NextResponse.json({ message: "You have been logged out. Log in again" }, { status: 500 })

        await connectMongoDB()

        const transactionsLast30Days = await Transaction.find({ 
            email: emailToken,
            date: { $gte: startLast30Days, $lte: endOfDay }
        }).sort({ date: 1})

        let monthlyStats: MonthlyStats = { dateData: [], revenueData: [] }

        if (transactionsLast30Days.length > 0){
            transactionsLast30Days.forEach((item) => {
                monthlyStats.dateData.push(formatDateDayMonth(item.date))
                monthlyStats.revenueData.push(item.amount)
            })
        }

        return NextResponse.json({ monthlyStats }, { status: 200})
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "There was an error" }, { status: 500 })
    }
}