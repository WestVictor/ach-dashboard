import mongoose, { models } from "mongoose";

const userSchema = new mongoose.Schema({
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
    imageUrl: {
        type: String,
        required: false
    },
    referralCode: {
        type: String,
        required: false
    },
    business: {
        type: String,
        required: false
    }
}, { timestamps: true })

const User = models.User || mongoose.model("User", userSchema)
export default User