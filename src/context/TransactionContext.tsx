"use client"
import { Customer } from "@/app/api/transactions/customers/all-fields/route";
import { Action } from "@/components/transaction-details";
import { Transaction } from "@/pages/TransactionPages/interface/transaction-interface";
import { createContext, useContext, useState } from "react";

const TransactionContext = createContext<any>(null)

export const TransactionProvider = ({ children }: any) => {
    // Data context
    const [ customerDetails, setCustomerDetails ] = useState<Customer[]>()
    const [ transactionData, setTransactionData ] = useState<Transaction[]>()
    const [ transactionDetails, setTransactionDetails ] = useState<Transaction>()
    const [ transactionNotification, setTransactionNotification ] = useState<{ show: boolean, status: "success" | "fail", id: number, action: Action }>()

    // Layout context
    const [ showTransactionDetails, setShowTransactionDetails ] = useState(false)
    const [ showTransactionAction, setShowTransactionAction ] = useState<Record<Action, boolean>>()
    
    return(
        <TransactionContext.Provider value={{
                                            customerDetails, setCustomerDetails,
                                            transactionData, setTransactionData,
                                            showTransactionDetails, setShowTransactionDetails,
                                            transactionDetails, setTransactionDetails,
                                            transactionNotification, setTransactionNotification,
                                            showTransactionAction, setShowTransactionAction
                                        }}>
            { children }
        </TransactionContext.Provider>
    )
}

export const transactionContextUse = () => useContext(TransactionContext)