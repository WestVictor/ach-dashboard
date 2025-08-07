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
        required: false
    },
    status: {
        type: String,
        enum: ["Success", "Failure"],
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
})

const Payment = mongoose.models.Payment || mongoose.model("Payment", paymentSchema);

export default Payment
