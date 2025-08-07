import Customer from "@/backend/models/payment-models/customer";
import Payment from "@/backend/models/payment-models/payments";
import { connectMongoDB } from "@/backend/mongodb";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest){
    try {
        await connectMongoDB()

        const token = request.cookies.get('token')?.value

        const payments = await Payment.find({ email: token })

        const customers = await Customer.find({ userEmail: token})

        // const customerPromise = payments.map(async (item) => {
        //     return await Customer.find({ email: item.customerEmail })
        // })

        // const customers = await Promise.all(customerPromise)
        const customerUrls: string[] = [] 
        const customerNames: string[] = []
        
        customers.forEach((item, index) => {
            if (index < payments.length){
                item.forEach((el: any) => {
                    customerUrls.push(el.imageUrl) 
                    customerNames.push(el.name)  
                })        
            }
        })
        
        return NextResponse.json({ payments, customerUrls, customerNames }, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "Fetch error" }, { status: 500 })
    }
}