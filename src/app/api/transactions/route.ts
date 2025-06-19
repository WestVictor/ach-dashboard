import { connectMongoDB } from "@/backend/mongodb";
import Transaction from "@/backend/models/payment-models/transactions";
import Customer from "@/backend/models/payment-models/customer";
import { NextResponse } from "next/server";


export async function GET(){
    try {
        await connectMongoDB()

        let transactions = await Transaction.find()

        return NextResponse.json({ transactions }, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "There was an error"}, { status: 500 })
    }
}





        // await Transaction.create({ email: "victorwaribokowest@gmail", date: today, description: "Payment to John", amount: -250, status: "settled", type: "payment" })
        // await Transaction.create({ email: "victorwaribokowest@gmail", date: today, description: "Refund to Sarah", amount: 1000, status: "pending", type: "refund" })
        // await Transaction.create({ email: "victorwaribokowest@gmail", date: today, description: "Invoice", amount: -10000, status: "settled", type: "invoice" })

        // await Customer.create({ email: "victorwaribokowest@gmail", imageUrl: "https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", name: "John Wink", phone: "+2347894885584",totalSpent: 3_200})
        // await Customer.create({ email: "victorwaribokowest@gmail", imageUrl: "https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", name: "Alena Botosh", phone: "+2347894885584", totalSpent: 3_050})
        // await Customer.create({ email: "victorwaribokowest@gmail", imageUrl: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", name: "Haylie Rosser", phone: "+2347894885584", totalSpent: 2_850})
        // await Customer.create({ email: "victorwaribokowest@gmail", imageUrl: "https://images.unsplash.com/photo-1506863530036-1efeddceb993?q=80&w=744&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dz", name: "Tatiana Bator", phone: "+2347894885584", totalSpent: 2_100})

        // await DailyStats.create({ date: new Date("2024-12-25").toDateString(), totalPending: 1_500, revenue: 10_500, totalCompleted: 12, transactionCount: 5 })
        // await DailyStats.create({ date: new Date("2024-12-20").toDateString(), totalPending: 500, revenue: 6_500, totalCompleted: 12, transactionCount: 5 })
        // await DailyStats.create({ date: new Date("2024-12-15").toDateString(), totalPending: 2_000, revenue: 9_500, totalCompleted: 12, transactionCount: 5 })
        // await DailyStats.create({ date: new Date("2024-12-10").toDateString(), totalPending: 5_500, revenue: 1_500, totalCompleted: 12, transactionCount: 5 })
        // await DailyStats.create({ date: new Date("2024-12-5").toDateString(), totalPending: 7_500, revenue: 2_500, totalCompleted: 12, transactionCount: 5 })
        