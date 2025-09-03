import Invoice from "@/backend/models/invoice-models/invoices";
import { connectMongoDB } from "@/backend/mongodb";
import { BillingCycle, Invoice as InvoiceInterface } from "@/pages/InvoicePages/interface/invoice-interface";
import { formatDateForInput } from "@/utils/helpers";
import { NextResponse } from "next/server";
import mongoose from "mongoose";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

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
                    case "Once":
                        if(invoice.enableAutoPay){
                            if(await makePayment(invoice) == 0){
                                await Invoice.updateOne({ _id: invoice._id }, { status: "paid" })
                            }
                        } else {
                            sendEmailReminder(invoice)
                            // needs work
                        }
                        break;

                    case "Daily":
                        if(invoice.enableAutoPay){
                            if(await makePayment(invoice) === 0){
                                await Invoice.updateOne({ _id: invoice._id }, { status: "paid" })

                                const { _id, createdAt, updatedAt, invoiceNumber, __v, ...rest } = invoice;

                                const tomorrow = new Date();
                                tomorrow.setDate(tomorrow.getDate() + 1);
                                await Invoice.create({ ...rest, status: "pending", dueDate: formatDateForInput(tomorrow.toISOString()), invoiceNumber: await generateRecurringINV(invoiceNumber) })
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
                                await processRecurringInvoice(invoice, milliSecondsInAWeek, 7)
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
                                await processRecurringInvoice(invoice, milliSecondsInTwoWeeks, 14)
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
                                await processRecurringInvoice(invoice, milliSecondsInAMonth, 30)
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
                                await processRecurringInvoice(invoice, milliSecondsInTwoMonth, 60)
                            }
                        } else {
                            sendEmailReminder(invoice)
                            // needs work
                        }
                        break;

                    default:
                        break;
                }
            } else {
                // not enabled recurring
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
            return 0
        } else {
            return 1
        }
    } catch (error) {
        console.log(error)
        return 1
    }
}

const sendEmailReminder = (invoice: InvoiceInterface) => {

}

const generateRecurringINV = async (baseInvoiceNumber: string) => {
  const recurringInvoices = await Invoice.find({
    invoiceNumber: { $regex: `^${baseInvoiceNumber}-R\\d+$` }
  }).sort({ invoiceNumber: -1 });

  if (recurringInvoices.length === 0) {
    // First recurrence → start at R1
    return `${baseInvoiceNumber}-R1`;
  }

  // Extract the last suffix number
  const lastInvoice = recurringInvoices[0].invoiceNumber;
  const match = lastInvoice.match(/-R(\d+)$/);

  const nextCount = match ? parseInt(match[1]) + 1 : 1;

  return `${baseInvoiceNumber}-R${nextCount}`;
};

const incrementDateByFrequency = (initialBillingDate: string, frequency: number) => {
    return new Date(initialBillingDate).getTime() + frequency
}

const processRecurringInvoice = async (invoice: any, millisecondFrequency: number, digitFrequency: number) => {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        let nextBillingDate = incrementDateByFrequency(invoice.firstBillingDate, millisecondFrequency);
        let paymentFailed = false;
        let maxIterations = 0;

        while (nextBillingDate <= Date.now() && maxIterations !== 100) {
            if (await makePayment(invoice) === 1) {
                paymentFailed = true;
                console.error(
                    `Error while processing payment for invoice ${invoice.invoiceNumber} on ${new Date(
                        nextBillingDate
                    ).toISOString()}`
                );
                break;
            }
            nextBillingDate += millisecondFrequency;
            maxIterations++;
        }

        if (!paymentFailed) {
            // Update current invoice
            await Invoice.updateOne(
                { _id: invoice._id },
                { status: "paid" },
                { session }
            );
            console.log(`Processed payment for invoice ${invoice.invoiceNumber} on ${new Date().toISOString()}`);

            // Create recurring invoice
            const { _id, createdAt, updatedAt, invoiceNumber, __v, ...rest } = invoice;
            const nextDate = new Date(nextBillingDate);
            nextDate.setDate(nextDate.getDate() + digitFrequency);

            await Invoice.create({ 
                ...rest, 
                status: "pending", 
                dueDate: formatDateForInput(nextDate.toISOString()), 
                invoiceNumber: await generateRecurringINV(invoiceNumber), 
                firstBillingDate: formatDateForInput(nextDate.toISOString()) 
            })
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