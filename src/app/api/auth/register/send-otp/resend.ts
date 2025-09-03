"use server"
import { EmailTemplate } from "@/components/email-template"
import { Resend } from "resend"

console.log(process.env.RESEND_API_KEY)
const resend = new Resend(process.env.RESEND_API_KEY)

export const sendEmail = async (email: string, otp: string, name?: string, forgotPassword?:boolean ) => {
    try {
        const { data, error } = await resend.emails.send({
            to: email,
            from: "Merchly <customerservice@merchlyach.com>",
            subject: "OTP Request - Merchly Support Team",
            react: await EmailTemplate({name, otp, forgotPassword})
        })

        if (error) {
            console.log("email error:", error)
        }
        
        return {data, error}        
    } catch (error) {
        console.log(error)
    }
}