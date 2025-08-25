import { customerStatusOptions, customerTypeOptions, verificationStatusOptions } from "@/pages/CustomerPages/interface/customer-interface";
import { paymentMethodOptions } from "@/pages/InvoicePages/interface/invoice-interface";
import { accountTypeOptions } from "@/pages/PaymentsPages/interfaces/bank-account-interface";
import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    userEmail: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true,
        unique: true,
    },
    businessName: {
        type: String
    },
    customerID: {
        type: String,
        required: true,
        unique: true
    },
    mobileNumber: {
        type: String,
        required: true
    },
    customerType: {
        type: String,
        enum: [...customerTypeOptions],
        required: true
    },
    accountNumber: {
        type: String,
        required: true
    },
    accountType: {
        type: String,
        enum: [...accountTypeOptions],
        required: true
    },
    routingNumber: {
        type: String,
        required: true
    },
    bankName: {
        type: String,
        required: true
    },
    billingAddress: {
        type: String,
        required: true
    },   
    paymentMethod: {
        type: String,
        enum: [...paymentMethodOptions],
        required: true
    },   
    imageUrl: { type: String },
    totalSpent: {
        type: Number,
        required: true
    },
    // status: {
    //     type: String,
    //     enum: [...customerStatusOptions],
    //     required: true
    // },
    verificationStatus: {
        type: String,
        enum: [...customerStatusOptions],
        required: true
    },
    verificationDate: {
        type: Date,
        default: Date.now,
        required: true
    },
    enableRecurringPayment: {
        type: Boolean,
        default: true
    },
    saveCustomer: {
        type: Boolean,
        default: true
    }
}, { timestamps: true })

const Customer = mongoose.models.Customer || mongoose.model("Customer", customerSchema)

export default Customer