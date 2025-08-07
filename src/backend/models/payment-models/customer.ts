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
        enum: ["Savings", "Current"] as const,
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
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now, immutable: true },
})

const Customer = mongoose.models.Customer || mongoose.model("Customer", customerSchema)

export default Customer