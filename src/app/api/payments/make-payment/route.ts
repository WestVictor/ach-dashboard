import User from "@/backend/models/auth-models/user";
import Customer from "@/backend/models/payment-models/customer";
import Payment from "@/backend/models/payment-models/payments";
import { Customer as CustomerInterface } from "@/pages/CustomerPages/interface/customer-interface";
import { Payment as PaymentInterface } from "@/pages/PaymentsPages/interfaces/payment-interface";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest){
    try {
        const { bankAccountDetails, paymentDetails, customerDetails } = await req.json()

        const emailToken = req.cookies.get("token")?.value
        if(!emailToken) return NextResponse.json({ message: "Please log in again" }, { status: 400 })

        const user = await User.findOne({ email: emailToken })
        if(!user) return NextResponse.json({ message: "Please log in again" }, { status: 400 })

        if (user.balance < parseFloat(paymentDetails.amount)){
            return NextResponse.json({ message: "Insufficient funds" }, { status: 400 })
        }

        const transaction = await makePayment(parseFloat(paymentDetails.amount))
        if (transaction){
            await User.updateOne({ email: emailToken }, { balance: user.balance - parseFloat(paymentDetails.amount) })

            const newPayment: PaymentInterface = {
                email: emailToken,
                customerEmail: customerDetails.email,
                amount: paymentDetails.amount,
                description: paymentDetails.description,
                status: "Success",
                createdAt: new Date().toUTCString()
            }

            await Payment.create({ ...newPayment })

            if (bankAccountDetails.saveCustomer){
                const existingCustomer = await Customer.find({ userEmail: emailToken, email: customerDetails.email })

                if (existingCustomer.length == 0){
                    const randNumForID = (Math.floor(100000 + Math.random() * 900000)).toString();

                    const newCustomer: CustomerInterface = {
                        email: customerDetails.email,
                        userEmail: emailToken, 
                        name: bankAccountDetails.accountName,
                        customerID: `CUST-${randNumForID}`,
                        mobileNumber: customerDetails.mobileNumber,
                        customerType: "Individual",
                        accountNumber: bankAccountDetails.accountNumber,
                        accountType: bankAccountDetails.accountType,
                        routingNumber: bankAccountDetails.routingNumber,
                        bankName: bankAccountDetails.bankName,
                        billingAddress: "Not specified",
                        paymentMethod: bankAccountDetails.paymentMethod,
                        imageUrl: "/profile.png",
                        totalSpent: paymentDetails.amount,
                        verificationStatus: "pending",
                        verificationDate: new Date(),
                        enableRecurringPayment: false,
                        saveCustomer: true
                    }

                    await Customer.create({ ...newCustomer })
                } else {
                    await Customer.updateOne({ userEmail: emailToken, email: customerDetails.email }, { $inc: { totalSpent: paymentDetails.amount } })
                }
            }
        }


        return NextResponse.json({ message: "Successful" }, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "Failed" }, { status: 500 })
    }
}

async function makePayment(amount: number){
    // Needs to be configured
    return true
}