import Customer from "@/backend/models/payment-models/customer";
import { connectMongoDB } from "@/backend/mongodb";
import { NextResponse } from "next/server";

export interface Customer {
  email: string;
  userEmail: string;
  name: string;
  mobileNumber: string;
  accountNumber: string;
  accountType: "Savings" | "Current";
  bankName: string;
  imageUrl?: string;
  totalSpent: number;
}


export async function GET() {
    try {
        await connectMongoDB()

        const customers: Customer[] = await Customer.find()

        if (customers.length < 1){
            return NextResponse.json({ message: "Customer data not available" }, { status: 500 })
        }

        return NextResponse.json({ customers }, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "There was an error" }, { status: 500 })
    }
}