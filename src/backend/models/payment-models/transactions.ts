import mongoose from "mongoose"

const transactionSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },       
  description: String, 
  amount: {
    type: Number,
    required: true
  },      
  status: {
    type: String,
    enum: ["pending", "settled"],
    required: true
  },       
  type: {
    type: String,
    enum: ["payment", "refund", "invoice"],
    required: true
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now, immutable: true },
}, { timestamps: true })

const Transaction = mongoose.models.Transaction || mongoose.model("Transaction", transactionSchema)

export default Transaction