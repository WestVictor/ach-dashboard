import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    userEmail: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    customerID: {
        type: String,
        required: true
    },
    mobileNumber: {
        type: String,
        required: true
    },
    accountNumber: {
        type: String,
        required: true
    },
    accountType: {
        type: String,
        enum: ["Savings", "Checking"] as const,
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
    imageUrl: {
        type: String,
        required: false
    },
    totalSpent: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ["validated", "pending", "failed"] as const,
        required: true
    },
    verificationStatus: {
        type: String,
        enum: ["verified", "not-verified"] as const,
        required: true
    },
    verificationDate: {
        type: Date,
        default: Date.now,
        required: true
    }
})

const Customer = mongoose.models.Customer || mongoose.model("Customer", customerSchema)

export default Customer