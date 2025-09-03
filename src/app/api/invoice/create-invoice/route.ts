import Invoice from "@/backend/models/invoice-models/invoices";
import { connectMongoDB } from "@/backend/mongodb";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest){
    try {
        const request = await req.json()
        console.log(request)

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
            await Invoice.create({ ...request, email: emailToken, status: "pending" })
        }
        
        return NextResponse.json({ message: "Success" }, { status: 200 })
    } catch (error) {
        console.log(error);
        return NextResponse.json({ message: error }, { status: 500 })
    }
}