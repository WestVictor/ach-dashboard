"use client"
import { Customer } from "@/app/api/transactions/customers/all-fields/route";
import { createContext, useContext, useState } from "react";

const PaymentContext = createContext<any>(null)

type AccountType = "Savings" | "Checking"

interface bankAccountInterface {
    accountName: string, 
    bankName: string, 
    accountNumber: string, 
    accountType: AccountType,
    saveCustomer: boolean,
    confirmInput: boolean   
}

export const initialBankAccountDetails: bankAccountInterface = {
    accountName: "",
    bankName: "",
    accountNumber: "",
    accountType: "Savings", // Default type is savings
    saveCustomer: true,
    confirmInput: false
};

export const PaymentProvider = ({ children }: any) => {

    // Layout contexts
    const [ componentPage, setComponentPage ] = useState(0) // Start at first component
    const [ componentIsComplete, setComponentIsComplete ] = useState({ first: false, second: false, third: false, fourth: false }) // Representing the four components

    // Data contexts
    const [ customerDetails, setCustomerDetails ] = useState({ name: "", email: "", mobileNumber: "" })
    const [ paymentDetails, setPaymentDetails ] = useState({ amount: "", description: "" })
    const [ bankAccountDetails, setBankAccountDetails ] = useState<bankAccountInterface>(initialBankAccountDetails)

    return(
        <PaymentContext.Provider value={{ 
                                            componentPage, setComponentPage, 
                                            componentIsComplete, setComponentIsComplete,
                                            customerDetails, setCustomerDetails,
                                            paymentDetails, setPaymentDetails,
                                            bankAccountDetails, setBankAccountDetails
                                        }}>
            { children }
        </PaymentContext.Provider>
    )
}

export const paymentContextUse = () => useContext(PaymentContext)