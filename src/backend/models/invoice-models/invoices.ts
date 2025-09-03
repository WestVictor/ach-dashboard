import { billingCycleOptions, invoiceStatusOptions, paymentMethodOptions } from "@/pages/InvoicePages/interface/invoice-interface";
import { invoiceRegex, isValidDate } from "@/utils/data";
import mongoose from "mongoose"; 

const invoiceSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    nameOfCustomer: {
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
            message: (props: any) => `${props.value} is not a valid invoice number! It should match INV-[4 digits]-R[]?`
        },
    },
    issueDate: {
        type: String,
        required: true,
        validate: {
            validator: function(value: string) {
                return isValidDate(value)
            },
            message: (props: any) => `${props.value} is not a date! It should match MM/DD/YYYY`
        },
    },
    dueDate: {
        type: String,
        required: true,
        validate: {
            validator: function(value: string) {
                return isValidDate(value)
            },
            message: (props: any) => `${props.value} is not a date! It should match MM/DD/YYYY`
        },
    },
    firstBillingDate: {
        type: String,
        // required: true,
        validate: {
            validator: function(value: string) {
                return isValidDate(value)
            },
            message: (props: any) => `${props.value} is not a date! It should match MM/DD/YYYY`
        },
    },
    lineItems: [{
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
        enum: [...paymentMethodOptions]
    },
    enableRecurringPayment: {type: Boolean, default: false},
    enableAutoPay: {type: Boolean, default: false},
    billingCycle: {
        type: String,
        // required: true,
        enum: [...billingCycleOptions]
    },
    status: {
        type: String,
        required: true,
        enum: [...invoiceStatusOptions]
    }
}, { timestamps: true })

const Invoice = mongoose.models.Invoice || mongoose.model("Invoice", invoiceSchema)

export default Invoice