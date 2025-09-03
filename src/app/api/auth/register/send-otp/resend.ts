"use server"
import { EmailTemplate } from "@/components/email-template"
import { ReminderEmailTemplate } from "@/components/reminder-email-template"
import { Invoice } from "@/pages/InvoicePages/interface/invoice-interface"
import { Resend } from "resend"

console.log(process.env.RESEND_API_KEY)
const resend = new Resend(process.env.RESEND_API_KEY)

export const sendOTPEmail = async (email: string, otp: string, name?: string, forgotPassword?:boolean ) => {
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

export const sendReminderEmail = async(invoice: Invoice, paymentLink: string) => {
    try {
        const { data, error } = await resend.emails.send({
            to: invoice.email,
            from: "Merchly <customerservice@merchlyach.com>",
            subject: "Invoice Reminder - Merchly Support Team",
            react: await ReminderEmailTemplate({ 
                name: invoice.email, 
                invoiceNumber: invoice.invoiceNumber, 
                amount: invoice.grandTotal, 
                customerName: invoice.nameOfCustomer, 
                dueDate: invoice.dueDate, 
                paymentLink 
            })
        })

        if (error) {
            console.log("email error:", error)
        }
        
        return {data, error}        
    } catch (error) {
        console.log(error)
    }
}