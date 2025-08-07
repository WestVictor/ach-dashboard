import { dateRegex, invoiceRegex } from "@/utils/data";
import mongoose from "mongoose"; 

const invoiceSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    customerEmail: {
        type: String,
        required: true
    },
    billingAddress: String,
    invoiceNumber: {
        type: String,
        required: true,
        validate: {
            validator: function(value: string) {
                return invoiceRegex.test(value)
            },
            message: (props: any) => `${props.value} is not a valid invoice number! It should match INV- followed by 4 digits.`
        },
    },
    issueDate: {
        type: String,
        required: true,
        validate: {
            validator: function(value: string) {
                return dateRegex.test(value)
            },
            message: (props: any) => `${props.value} is not a date! It should match MM/DD/YYYY`
        },
    },
    dueDate: {
        type: String,
        required: true,
        validate: {
            validator: function(value: string) {
                return dateRegex.test(value)
            },
            message: (props: any) => `${props.value} is not a date! It should match MM/DD/YYYY`
        },
    },
    firstBillingDate: {
        type: String,
        required: true,
        validate: {
            validator: function(value: string) {
                return dateRegex.test(value)
            },
            message: (props: any) => `${props.value} is not a date! It should match MM/DD/YYYY`
        },
    },
    listItems: [{
        name: { type: String, required: true },
        quantity: { type: Number, required: true },
        unitPrice: { type: Number, required: true },
        total: { type: Number, required: true }
    }],
    grandTotal: {
        type: Number,
        required: true
    },
    paymentMethod: {
        type: String,
        required: true,
        enum: ["bank transfer", "credit card", "debit card"]
    },
    enableRecurringPayment: {type: Boolean, default: false},
    enableAutoPay: {type: Boolean, default: false},
    billingCycle: {
        type: String,
        required: true,
        enum: ["daily", "weekly", "biweekly", "monthly", "bimonthly"]
    },
    status: {
        type: String,
        required: true,
        enum: ["pending", "overdue", "paid"]
    },  
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
})

const Invoice = mongoose.models.Invoice || mongoose.model("Invoice", invoiceSchema)

export default Invoice