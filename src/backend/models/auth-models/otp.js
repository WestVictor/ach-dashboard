import mongoose, { models } from "mongoose";

const otpSchema = new mongoose.Schema({
    otp: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 5 * 60
    }
})

const Otp = models.Otp || mongoose.model("Otp", otpSchema)
export default Otp