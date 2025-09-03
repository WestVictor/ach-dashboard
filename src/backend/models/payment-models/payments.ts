import { paymentStatusOptions } from "@/pages/PaymentsPages/interfaces/payment-interface";
import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    customerEmail: {
        type: String,
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    description: {
        type: String,
    },
    status: {
        type: String,
        enum: [...paymentStatusOptions],
        required: true
    }
}, { timestamps: true })

const Payment = mongoose.models.Payment || mongoose.model("Payment", paymentSchema);

export default Payment
