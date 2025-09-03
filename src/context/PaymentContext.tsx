"use client"
import { bankAccountInterface } from "@/pages/PaymentsPages/interfaces/bank-account-interface";
import { createContext, useContext, useState } from "react";

const PaymentContext = createContext<any>(null)

export const initialBankAccountDetails: bankAccountInterface = {
    accountName: "",
    bankName: "",
    accountNumber: "",
    routingNumber: "",
    accountType: "Savings", // Default type is savings
    paymentMethod: "credit card", // Default type is credit card
    saveCustomer: true,
    confirmInput: false
};

export const PaymentProvider = ({ children }: any) => {

    // Layout contexts
    const [ componentPage, setComponentPage ] = useState<number>(0) // Start at first component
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