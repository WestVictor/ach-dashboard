import Invoice from "@/backend/models/invoice-models/invoices";
import { connectMongoDB } from "@/backend/mongodb";
import { BillingCycle, Invoice as InvoiceInterface } from "@/pages/InvoicePages/interface/invoice-interface";
import { formatCurrency, formatDateForInput } from "@/utils/helpers";
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { sendReminderEmail } from "../../auth/register/send-otp/resend";
import { invoicePageRoute } from "@/utils/routeMap";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
const invoicePaymentLink = `${baseUrl}/${invoicePageRoute}`

export async function GET(){
    try {
        await connectMongoDB()

        const invoices = await Invoice.find().lean()
        if(!invoices) return NextResponse.json({ message: "Invoices not found" }, { status: 404 })

        for (const invoiceRaw of invoices) {
            const invoice = invoiceRaw as InvoiceInterface;

            if(invoice.enableRecurringPayment && invoice.billingCycle && invoice.status !== "paid"){
                const billingCycle: BillingCycle = invoice.billingCycle 

                switch (billingCycle) {
                    case "Daily":
                        if(invoice.enableAutoPay){
                            if (formatDateForInput(invoice.dueDate) === formatDateForInput(new Date().toISOString())){
                                if(await makePayment(invoice)){
                                    await Invoice.updateOne({ _id: invoice._id }, { status: "paid" })

                                    const { _id, createdAt, updatedAt, invoiceNumber, __v, ...rest } = invoice;

                                    const tomorrow = new Date();
                                    tomorrow.setDate(tomorrow.getDate() + 1);
                                    await Invoice.create({ 
                                        ...rest, 
                                        status: "pending", 
                                        dueDate: formatDateForInput(tomorrow.toISOString()), 
                                        invoiceNumber: await generateRecurringINV(invoiceNumber) 
                                    })
                                }                                
                            }
                        } else {
                            sendEmailReminder(invoice)
                            // needs work
                        }
                        break;

                    case "Weekly":
                        if (invoice.enableAutoPay){
                            if (invoice.firstBillingDate){
                                const milliSecondsInAWeek = 7 * 24 * 60 * 60 * 1000
                                await processRecurringInvoice(invoice, milliSecondsInAWeek)
                            }
                        } else {
                            sendEmailReminder(invoice)
                            // needs work
                        }
                        break;
                    
                    case "Biweekly":
                        if (invoice.enableAutoPay){
                            if (invoice.firstBillingDate){
                                const milliSecondsInTwoWeeks = 2 * 7 * 24 * 60 * 60 * 1000
                                await processRecurringInvoice(invoice, milliSecondsInTwoWeeks)
                            }
                        } else {
                            sendEmailReminder(invoice)
                            // needs work
                        }
                        break;

                    case "Monthly":
                        if (invoice.enableAutoPay){
                            if (invoice.firstBillingDate){
                                const milliSecondsInAMonth = 30 * 24 * 60 * 60 * 1000
                                await processRecurringInvoice(invoice, milliSecondsInAMonth, true)
                            }
                        } else {
                            sendEmailReminder(invoice)
                            // needs work
                        }
                        break;

                    case "Bimonthly":
                        if (invoice.enableAutoPay){
                            if (invoice.firstBillingDate){
                                const milliSecondsInTwoMonth = 2 * 30 * 24 * 60 * 60 * 1000
                                await processRecurringInvoice(invoice, milliSecondsInTwoMonth, true, true)
                            }
                        } else {
                            sendEmailReminder(invoice)
                            // needs work
                        }
                        break;

                    default:
                        break;
                }
            } else if (!invoice.enableRecurringPayment && invoice.status !== "paid") {
                if(invoice.enableAutoPay){
                    if(await makePayment(invoice)){
                        await Invoice.updateOne({ _id: invoice._id }, { status: "paid" })
                    }
                } else {
                    // console.log(formatDateForInput(invoice.dueDate))
                    // console.log(formatDateForInput(new Date().toISOString()))
                    if (formatDateForInput(invoice.dueDate) <= formatDateForInput(new Date().toISOString())){
                        await Invoice.updateOne({ _id: invoice._id }, { status: "overdue" })
                        await sendReminderEmail(invoice, invoicePaymentLink)                        
                    }
                }
            }
        }
        return NextResponse.json({ message: "SUCCESS" }, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: `There ws an error: ${error}` }, { status: 500 })
    }
}

const makePayment = async (invoice: InvoiceInterface) => {
    try {
        const res = await fetch(`${baseUrl}/api/invoice/pay-invoice`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(invoice)
        })

        if(res.ok) {
            console.log(
                `Made payment for Invoice Number: ${invoice.invoiceNumber}, 
                to customer ${invoice.nameOfCustomer}. 
                Amount: ${formatCurrency(invoice.grandTotal)}`
            )
            return true
        } else {
            return false
        }
    } catch (error) {
        console.log(error)
        return false
    }
}

const sendEmailReminder = (invoice: InvoiceInterface) => {

}

const generateRecurringINV = async (baseInvoiceNumber: string) => {
  // Strip any existing recurrence suffix (-R#)
  const cleanedBase = baseInvoiceNumber.replace(/-R\d+$/, "");

  // Find all recurrences
  const recurringInvoices = await Invoice.find({
    invoiceNumber: { $regex: `^${cleanedBase}-R\\d+$` }
  }).lean();

  if (recurringInvoices.length === 0) {
    return `${cleanedBase}-R1`;
  }

  // Extract numeric parts and find the max
  const maxSuffix = recurringInvoices.reduce((max, inv) => {
    const match = inv.invoiceNumber.match(/-R(\d+)$/);
    if (match) {
      const num = parseInt(match[1], 10);
      return Math.max(max, num);
    }
    return max;
  }, 0);

  return `${cleanedBase}-R${maxSuffix + 1}`;
};


const incrementDateByFrequency = (initialBillingDate: string, frequency: number) => {
    return new Date(initialBillingDate).getTime() + frequency
}

function incrementByMonths(initialBillingDate: string | Date, months: number): number {
    const date = new Date(initialBillingDate);
    const utcYear = date.getUTCFullYear();
    const utcMonth = date.getUTCMonth();
    const utcDay = date.getUTCDate();

    // Create new date in UTC, adding months
    const next = new Date(Date.UTC(utcYear, utcMonth + months, utcDay, 0, 0, 0));

    return next.getTime(); // milliseconds in UTC
}

const processRecurringInvoice = async (invoice: InvoiceInterface, millisecondFrequency: number, isMonth?: boolean, isBiMonthly?: boolean) => {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        if (invoice.firstBillingDate && new Date(invoice.firstBillingDate).getTime() <= Date.now()){
            let nextBillingDate = 
                (isMonth || isBiMonthly) 
                ? incrementByMonths(invoice.firstBillingDate, isBiMonthly ? 2 : 1) 
                : incrementDateByFrequency(invoice.firstBillingDate, millisecondFrequency);

            if (await makePayment(invoice)){
                const { _id, createdAt, updatedAt, invoiceNumber, __v, ...rest } = invoice;
                const nextDate = new Date(nextBillingDate);

                await Invoice.create({ 
                    ...rest, 
                    status: "pending", 
                    dueDate: formatDateForInput(nextDate.toISOString()), 
                    invoiceNumber: await generateRecurringINV(invoiceNumber), 
                    firstBillingDate: formatDateForInput(nextDate.toISOString()) 
                })
            }
        }
        await session.commitTransaction();
    } catch (err) {
        await session.abortTransaction();
        throw err;
    } finally {
        session.endSession();
    }
};


/*
            CHECK IF enableRecurringPayment IS TRUE
                NO? 
                    STATUS == "PAID"
                        YES? NEXT
                        NO? SEND EMAIL REMINDER
                YES? 
                    CHECK BILLING CYCLE
                        ONCE?
                            STATUS == "PAID"?
                                YES? IGNORE
                                NO? 
                                    CHECK IF AUTOPAY
                                        YES? MAKE PAYMENT, UPDATE STATUS TO PAID
                                        NO? SEND EMAIL REMINDER, UPDATE STATUS TO OVERDUE
                        DAILY?
                            STATUS == "PAID"?
                                YES? IGNORE
                                NO?
                                    CHECK IF AUTOPAY
                                        YES? MAKE PAYMENT, UPDATE STATUS TO PAID, MAKE NEW INVOICE WITH DUE DATE TO NEXT DAY,
                                        NO? SEND EMAIL REMINDER, UPDATE STATUS TO OVERDUE
                        WEEKLY - YEARLY?
                            RUN LOOP NEXTBILLINGDATE < CURRENT DATE. INCREMENT NEXTBILLINGDATE BY FREQUENCY
                                NO? IGNORE 
                                YES?
                                    STATUS == "PAID"?
                                        YES? IGNORE
                                        NO?
                                            CHECK IF AUTOPAY
                                                YES? 
                                                    MAKE PAYMENT, UPDATE STATUS TO PAID       
                                                    IF NEXTBILLINGDATE = CURRENT DATE
                                                        MAKE PAYMENT, UPDATE STATUS TO PAID   
                                                        MAKE NEW INVOICE WITH DUE DATE TO FREQUENCY * CURRENT DATE
                                                NO? SEND EMAIL REMINDER, UPDATE STATUS TO OVERDUE
        */  