"use client"
import { Customer, PaymentToken } from "@/pages/CustomerPages/interface/customer-interface";
import { createContext, useContext, useState } from "react";

const CustomerContext = createContext<any>(null)

export const CustomerProvider = ({ children }: any) => {
    // Data context
    const [ customerData, setCustomerData ] = useState<Customer[]>()
    const [ customerDetails, setCustomerDetails ] = useState<Customer>()
    const [ paymentTokens, setPaymentTokens ] = useState<PaymentToken>()

    // Layout context
    const [ showCustomerDetails, setShowCustomerDetails ] = useState(false)
    const [ detailsComponentPage, setDetailsComponentPage ] = useState(0)
    const [ customerNotification, setCustomerNotification ] = useState<{ show: boolean, id: number, action: "edit" | "confirm-remove" | "remove" | "validate" | "validate-fail" }>()

    return(
        <CustomerContext.Provider value={{
                                            customerData, setCustomerData,
                                            customerDetails, setCustomerDetails,
                                            paymentTokens, setPaymentTokens,
                                            showCustomerDetails, setShowCustomerDetails,
                                            detailsComponentPage, setDetailsComponentPage,
                                            customerNotification, setCustomerNotification
                                        }}>
            { children }
        </CustomerContext.Provider>
    )
}

export const customerContextUse = () => useContext(CustomerContext)