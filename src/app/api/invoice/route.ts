import Invoice from "@/backend/models/invoice-models/invoices";
import Customer from "@/backend/models/payment-models/customer";
import { connectMongoDB } from "@/backend/mongodb";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest){
    try {
        await connectMongoDB()

        const token = request.cookies.get('token')?.value

        const invoices = await Invoice.find({ email: token })

        if (!invoices){
            return NextResponse.json({ message: "No invoice data" }, { status: 400 })
        }

        const customerPromise = invoices.map(async (item: any) => {
            return await Customer.find({ email: item.email})
        })

        const customers = await Promise.all(customerPromise)
        const customerNames: string[] = []
        
        customers.forEach((item, index) => {
            if (index < invoices.length){
                item.forEach((el) => {
                    // customerUrls.push(el.imageUrl) 
                    customerNames.push(el.name)  
                })        
            }
        })

        let totalPaid = 0
        let totalPending = 0
        let totalOverdue = 0

        invoices.forEach(item => {
            if (item.status === "paid"){
                totalPaid += item.grandTotal
            }
            else if (item.status === "pending"){
                totalPending += item.grandTotal
            }
            else if (item.status === "overdue"){
                totalOverdue += item.grandTotal
            }
        })

        return NextResponse.json({ data: invoices, stats: { totalPaid, totalPending, totalOverdue }, customerNames }, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "Failed to fetch invoice data" }, { status: 500 })
    }
}