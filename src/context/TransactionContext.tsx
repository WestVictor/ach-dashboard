"use client"
import { Customer } from "@/pages/CustomerPages/interface/customer-interface";;
import { Action } from "@/components/transaction-details";
import { Transaction } from "@/pages/TransactionPages/interface/transaction-interface";
import { createContext, useContext, useState } from "react";

const TransactionContext = createContext<any>(null)

export const TransactionProvider = ({ children }: any) => {
    // Data context
    const [ customerDetails, setCustomerDetails ] = useState<Customer[]>()
    const [ transactionData, setTransactionData ] = useState<Transaction[]>()
    const [ transactionDetails, setTransactionDetails ] = useState<Transaction>()

    // Layout context
    const [ showTransactionDetails, setShowTransactionDetails ] = useState(false)
    const [ showTransactionAction, setShowTransactionAction ] = useState<Record<Action, boolean>>()
    const [ transactionNotification, setTransactionNotification ] = useState<{ show: boolean, status: "success" | "fail", id: number, action: Action }>()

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