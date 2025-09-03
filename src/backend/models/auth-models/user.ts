import mongoose from "mongoose";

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
    balance: {
        type: Number,  
        default: 0,
        required: true
    },
    role: {
        type: String,
        enum: ["admin", "user"],
        required: true
    },
    imageUrl: {
        type: String,
        default: '/profile.png'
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

const User = mongoose.models.User || mongoose.model("User", userSchema)
export default User