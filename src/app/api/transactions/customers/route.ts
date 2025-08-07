import Customer from "@/backend/models/payment-models/customer";
import { connectMongoDB } from "@/backend/mongodb";
import { NextResponse } from "next/server";
import { Customer as CustomerInterface } from "./all-fields/route";

export async function GET() {
    try {
        await connectMongoDB()

        const customers = await Customer.find()

        if (customers.length < 1){
            return NextResponse.json({ message: "Customer data not available" }, { status: 500 })
        }

        // let refinedCustomerData: CustomerInterface[] = []

        // customers.map(item => {
        //     refinedCustomerData.push({ name: item.name, imageUrl: item.imageUrl, totalSpent: item.totalSpent })
        // })

        return NextResponse.json({ customers: customers.sort((a, b) => b.totalSpent - a.totalSpent) }, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "There was an error" }, { status: 500 })
    }
}