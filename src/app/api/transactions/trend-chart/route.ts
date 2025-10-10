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

        let monthlyStats: MonthlyStats[] = []

        const date = new Date(startLast30Days)
        const nextDate = new Date(date)

        let maxIterations = 0
        while(formatDateDayMonth(nextDate) !== formatDateDayMonth(endOfDay) && maxIterations !== 31){
            let totalDaily = 0

            transactionsLast30Days.forEach((item) => {
                if (formatDateDayMonth(item.date) === formatDateDayMonth(nextDate)){
                    totalDaily += item.amount
                }
            })

            totalDaily !== 0 && monthlyStats.push({ date: formatDateDayMonth(nextDate), revenue: totalDaily })
            nextDate.setUTCDate(nextDate.getUTCDate() + 1)
            maxIterations++
        }

        return NextResponse.json({ monthlyStats }, { status: 200})
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "There was an error" }, { status: 500 })
    }
}