import Customer from "@/backend/models/payment-models/customer";
import Payment from "@/backend/models/payment-models/payments";
import { connectMongoDB } from "@/backend/mongodb";
import { NextResponse } from "next/server";

export async function GET(){
    try {
        await connectMongoDB()

        const payments = await Payment.find()

        const customerPromise = payments.map(async (item) => {
            return await Customer.find({ email: item.customerEmail })
        })

        const customers = await Promise.all(customerPromise)
        const customerUrls: string[] = [] 
        const customerNames: string[] = []
        
        customers.forEach((item, index) => {
            if (index < payments.length){
                item.forEach((el) => {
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