"use client"
import { Customer, InitiatePaymentInterface, PaymentToken, TrackActivities } from "@/pages/CustomerPages/interface/customer-interface";
import { createContext, useContext, useEffect, useRef, useState } from "react";

const CustomerContext = createContext<any>(null)

export const CustomerProvider = ({ children }: any) => {
    // Data context
    const [ customerData, setCustomerData ] = useState<Customer[]>()
    const [ customerDetails, setCustomerDetails ] = useState<Customer>()
    const [ paymentTokens, setPaymentTokens ] = useState<PaymentToken>()
    const [ trackActivity, setTrackActivity ] = useState<{ email: string, activity: string }>()
    const [ activitiesList, setActivitiesList ] = useState<TrackActivities[]>()
    const [ paymentDetails, setPaymentDetails ] = useState<InitiatePaymentInterface>()
    const [ addNewCustomerDetails, setAddNewCustomerDetails ] = useState<Customer>()
    
    // Layout context
    const [ showCustomerDetails, setShowCustomerDetails ] = useState(false)
    const [ detailsComponentPage, setDetailsComponentPage ] = useState(0)
    const [ customerNotification, setCustomerNotification ] = useState<{ show: boolean, id: number, action: "edit" | "confirm-remove" | "remove" | "validate" | "validate-fail" | "initiate-payment" | "add-customer" }>()
    const [ initiatePaymentComponent, setInitiatePaymentComponent ] = useState<0 | 1>(0)
    const [ addCustomerComponent, setAddCustomerComponent ] = useState<0 | 1 | 2 | 3>(0)
    const [ addCustomerComponentIsComplete, setAddCustomerComponentIsComplete ] = useState({ first: false, second: false, third: false }) // Representing the three components

    const isFirstRender = useRef(true)

    const handleTrackActivities = async () => {
        try {
            await fetch('/api/transactions/customers/track-activities', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ customerEmail: trackActivity?.email, activity: trackActivity?.activity })
            })
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        if (isFirstRender.current == true){
            isFirstRender.current = false
            return
        }
        handleTrackActivities()
    }, [trackActivity])

    return(
        <CustomerContext.Provider value={{
                                            customerData, setCustomerData,
                                            customerDetails, setCustomerDetails,
                                            paymentTokens, setPaymentTokens,
                                            trackActivity, setTrackActivity,
                                            activitiesList, setActivitiesList,
                                            paymentDetails, setPaymentDetails,
                                            addNewCustomerDetails, setAddNewCustomerDetails,
                                            showCustomerDetails, setShowCustomerDetails,
                                            detailsComponentPage, setDetailsComponentPage,
                                            customerNotification, setCustomerNotification,
                                            initiatePaymentComponent, setInitiatePaymentComponent,
                                            addCustomerComponent, setAddCustomerComponent,
                                            addCustomerComponentIsComplete, setAddCustomerComponentIsComplete
                                        }}>
            { children }
        </CustomerContext.Provider>
    )
}

export const customerContextUse = () => useContext(CustomerContext)