import Customer from "@/backend/models/payment-models/customer";
import { connectMongoDB } from "@/backend/mongodb";
import { NextResponse } from "next/server";

export interface Customer {
    name: string, 
    imageUrl: string, 
    totalSpent: number
}

export async function GET() {
    try {
        await connectMongoDB()

        const customers = await Customer.find()

        if (customers.length < 1){
            return NextResponse.json({ message: "Customer data not available" }, { status: 500 })
        }

        let refinedCustomerData: Customer[] = []

        customers.map(item => {
            refinedCustomerData.push({ name: item.name, imageUrl: item.imageUrl, totalSpent: item.totalSpent })
        })

        return NextResponse.json({ customers: refinedCustomerData.sort((a, b) => b.totalSpent - a.totalSpent) }, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "There was an error" }, { status: 500 })
    }
}