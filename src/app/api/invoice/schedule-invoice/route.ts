import Invoice from "@/backend/models/invoice-models/invoices";
import { connectMongoDB } from "@/backend/mongodb";
import { BillingCycle, Invoice as InvoiceInterface } from "@/pages/InvoicePages/interface/invoice-interface";
import { formatCurrency, formatDateForInput } from "@/utils/helpers";
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { sendReminderEmail } from "../../auth/register/send-otp/resend";
import { baseUrl, invoicePaymentLink } from "@/utils/routeMap";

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
                        const isOverdue = new Date(invoice.dueDate).getTime() <= Date.now()
                        if (isOverdue){
                            if (invoice.enableAutoPay){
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
                            } else {
                                await Invoice.updateOne({ _id: invoice._id }, { status: "overdue" })
                                await sendReminderEmail(invoice, invoicePaymentLink)    
                            }                            
                        }

                        break;

                    case "Weekly":
                        if (invoice.enableAutoPay){
                            if (invoice.firstBillingDate){
                                const milliSecondsInAWeek = 7 * 24 * 60 * 60 * 1000
                                await processRecurringInvoice(invoice, milliSecondsInAWeek)
                            }
                        } else {
                            await Invoice.updateOne({ _id: invoice._id }, { status: "overdue" })
                            await sendReminderEmail(invoice, invoicePaymentLink)    
                        }
                        break;
                    
                    case "Biweekly":
                        if (invoice.enableAutoPay){
                            if (invoice.firstBillingDate){
                                const milliSecondsInTwoWeeks = 2 * 7 * 24 * 60 * 60 * 1000
                                await processRecurringInvoice(invoice, milliSecondsInTwoWeeks)
                            }
                        } else {
                            await Invoice.updateOne({ _id: invoice._id }, { status: "overdue" })
                            await sendReminderEmail(invoice, invoicePaymentLink)
                        }
                        break;

                    case "Monthly":
                        if (invoice.enableAutoPay){
                            if (invoice.firstBillingDate){
                                const milliSecondsInAMonth = 30 * 24 * 60 * 60 * 1000
                                await processRecurringInvoice(invoice, milliSecondsInAMonth, true)
                            }
                        } else {
                            await Invoice.updateOne({ _id: invoice._id }, { status: "overdue" })
                            await sendReminderEmail(invoice, invoicePaymentLink)
                        }
                        break;

                    case "Bimonthly":
                        if (invoice.enableAutoPay){
                            if (invoice.firstBillingDate){
                                const milliSecondsInTwoMonth = 2 * 30 * 24 * 60 * 60 * 1000
                                await processRecurringInvoice(invoice, milliSecondsInTwoMonth, true, true)
                            }
                        } else {
                            await Invoice.updateOne({ _id: invoice._id }, { status: "overdue" })
                            await sendReminderEmail(invoice, invoicePaymentLink)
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
                    const isOverdue = new Date(invoice.dueDate).getTime() <= Date.now();
                    if (isOverdue){
                        await Invoice.updateOne({ _id: invoice._id }, { status: "overdue" })
                        await sendReminderEmail(invoice, invoicePaymentLink)                        
                    }
                }
            }
        }
        return NextResponse.json({ message: "SUCCESS" }, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: `There was an error: ${error}` }, { status: 500 })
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
            await sendReminderEmail(invoice, invoicePaymentLink, true)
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
            
            if (invoice.enableAutoPay){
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
            } else {
                await Invoice.updateOne({ _id: invoice._id }, { status: "overdue" })
                await sendReminderEmail(invoice, invoicePaymentLink)  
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