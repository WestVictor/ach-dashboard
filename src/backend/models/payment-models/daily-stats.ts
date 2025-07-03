import mongoose from "mongoose";

const dailyStatsSchema = new mongoose.Schema({
  date: {
    type: String,
    required: true
  },          
  totalPending: {
    type: Number,
    required: true
  },
  totalCompleted: {
    type: Number,
    required: true
  },
  transactionCount: {
    type: Number,
    required: true
  },
  revenue: {
    type: Number,
    required: true
  },
  createdAt: { type: Date, default: Date.now },
})

const DailyStats = mongoose.models.DailyStats || mongoose.model("DailyStats", dailyStatsSchema)

export default DailyStats