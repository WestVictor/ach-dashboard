import mongoose from "mongoose";

const trackActivitySchema = new mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    customerEmail: {
        type: String,
        required: true
    },
    activity: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now(),
        required: true
    }
}, { timestamps: true })

const TrackActivities = mongoose.models.TrackActivities || mongoose.model("TrackActivities", trackActivitySchema)

export default TrackActivities