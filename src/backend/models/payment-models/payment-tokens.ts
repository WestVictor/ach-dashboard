import mongoose from "mongoose";

const PaymentTokenSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    customerEmail: {
        type: String,
        required: true
    },
    lastUsed: {
        type: Date,
        default: Date.now,
        required: true
    },
    status: {
        type: String,
        enum: ["active", "not-active"] as const,
        required: true
    },
    tokenID: {
        type: String,
        required: true
    }
}, { timestamps: true })

PaymentTokenSchema.index({ customerEmail: 1}, { unique: true })
const PaymentToken = mongoose.models.PaymentToken || mongoose.model("PaymentToken", PaymentTokenSchema)

export default PaymentToken