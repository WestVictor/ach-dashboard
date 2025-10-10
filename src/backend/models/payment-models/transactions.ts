import { paymentMethodOptions } from "@/pages/InvoicePages/interface/invoice-interface"
import { transactionStatusOptions, transactionTypeOptions } from "@/pages/TransactionPages/interface/transaction-interface"
import mongoose from "mongoose"

const transactionSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true
  },

  customerEmail: {
    type: String,
    required: true
  },

  transactionID: {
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

  paymentMethod: {
    type: String,
    enum: [...paymentMethodOptions],
    required: true
  },  

  status: {
    type: String,
    enum: [...transactionStatusOptions],
    required: true
  },       

  type: {
    type: String,
    enum: [...transactionTypeOptions],
    required: true,
  },
}, { timestamps: true })

const Transaction = mongoose.models.Transaction || mongoose.model("Transaction", transactionSchema)

export default Transaction