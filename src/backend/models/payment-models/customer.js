import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    phone: {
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