import mongoose from "mongoose";

const referralCodeSchema = new mongoose.Schema({
    code: {
        type: String,
        required: true
    }
})

const ReferralCode = mongoose.models.ReferralCode || mongoose.model("ReferralCode", referralCodeSchema)

export default ReferralCode