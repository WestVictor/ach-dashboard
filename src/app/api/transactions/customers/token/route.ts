import PaymentToken from "@/backend/models/payment-models/payment-tokens";
import { connectMongoDB } from "@/backend/mongodb";
import { decryptData, encryptData, generateToken } from "@/utils/crypto";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        await connectMongoDB()
        
        const emailToken = request.cookies.get('token')?.value
        if (!emailToken) return NextResponse.json({ message: "User email not found" }, { status: 400 })
        const customerEmail = request.nextUrl.searchParams.get("email")

        const tokenArray = await PaymentToken.find({ email: emailToken, customerEmail })

        if (!tokenArray) {
            return NextResponse.json({ message: "No tokens available" }, { status: 400 })
        }
        if (tokenArray.length !== 1){
            return NextResponse.json({ message: "Duplicate token" }, { status: 500 })
        }

        const token = tokenArray[0]
        const tokenObject = token.toObject ? token.toObject() : token
        const decryptedToken = { ...tokenObject, tokenID: await decryptData(token.tokenID)}

        return NextResponse.json({ token: decryptedToken }, { status: 200 })
    } catch (error){
        return NextResponse.json({ message: "ERROR" }, { status: 500 })
    }
}

export async function POST(request: NextRequest) {
    try {
        await connectMongoDB()
        
        const emailToken = request.cookies.get('token')?.value
        if (!emailToken) return NextResponse.json({ message: "User email not found" }, { status: 400 })
        const customerEmail = await request.json()

        await PaymentToken.updateOne({ email: emailToken, customerEmail }, { tokenID: await encryptData(generateToken()) })

        const tokenArray = await PaymentToken.find({ email: emailToken, customerEmail })

        if (!tokenArray) {
            return NextResponse.json({ message: "No tokens available" }, { status: 400 })
        }
        if (tokenArray.length !== 1){
            return NextResponse.json({ message: "Duplicate token" }, { status: 500 })
        }

        const token = tokenArray[0]
        const tokenObject = token.toObject ? token.toObject() : token
        const decryptedToken = { ...tokenObject, tokenID: await decryptData(token.tokenID)}

        return NextResponse.json({ token: decryptedToken }, { status: 200 })
    } catch (error){
        return NextResponse.json({ message: "ERROR" }, { status: 500 })
    }
}

// await PaymentToken.findOneAndUpdate({customerEmail: "waribokowest@gmail.com"}, { email: "victorwaribokowest@gmail.com", lastUsed: new Date(), status: "active", tokenID: await encryptData(generateToken()) }, { upsert: true })
// await PaymentToken.findOneAndUpdate({customerEmail: "victorwest@gmail.com"}, { email: "victorwaribokowest@gmail.com", lastUsed: new Date(), status: "active", tokenID: await encryptData(generateToken()) }, { upsert: true })
// await PaymentToken.findOneAndUpdate({customerEmail: "test@gmail.com"}, { email: "victorwaribokowest@gmail.com", lastUsed: new Date(), status: "active", tokenID: await encryptData(generateToken()) }, { upsert: true })
// await PaymentToken.findOneAndUpdate({customerEmail: "test@test.com"}, { email: "victorwaribokowest@gmail.com", lastUsed: new Date(), status: "active", tokenID: await encryptData(generateToken()) }, { upsert: true })
    