import mongoose, { models, Types } from "mongoose";

const tempUserSchema = new mongoose.Schema({
    // id: {
    //     type: Types.ObjectId,
    //     ref: "User",
    //     required: true
    // }, 
    fullName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    referralCode: {
        type: String,
        required: false
    },
    business: {
        type: String,
        required: false
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 5 * 60
    }
}, { timestamps: true })

const TempUser = models.TempUser || mongoose.model("TempUser", tempUserSchema)
export default TempUser