import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET(){
    try {
        (await cookies()).delete("token")
        return NextResponse.json({ message: "Successfully signed out"}, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "Something went wrong"}, { status: 500 })
    }
}