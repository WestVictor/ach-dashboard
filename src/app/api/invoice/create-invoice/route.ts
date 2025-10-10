import Invoice from "@/backend/models/invoice-models/invoices";
import Transaction from "@/backend/models/payment-models/transactions";
import { connectMongoDB } from "@/backend/mongodb";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest){
    try {
        const request = await req.json()
        await connectMongoDB()

        const emailToken = req.cookies.get('token')?.value
        if(!emailToken) return NextResponse.json({ message: "Please log in again" }, { status: 400 })
        
        let existingInvoice: string | null = null

        if(request._id){
            existingInvoice = await Invoice.findById(request._id ?? "")
        }
        
        if(existingInvoice){
            await Invoice.updateOne({ _id: request._id }, {...request})
        } else {
            const invoice = await Invoice.create({ ...request, email: emailToken, status: "pending" })

            await Transaction.create({ 
                email: emailToken,
                customerEmail: request.customerEmail,
                transactionID: invoice._id?.toString(),
                date: new Date(),
                description: `Invoice to ${request.nameOfCustomer}`,
                amount: request.grandTotal,
                paymentMethod: request.paymentMethod,
                status: "pending",
                type: "invoice"
            })
        }
        
        return NextResponse.json({ message: "Success" }, { status: 200 })
    } catch (error) {
        console.log(error);
        return NextResponse.json({ message: error }, { status: 500 })
    }
}