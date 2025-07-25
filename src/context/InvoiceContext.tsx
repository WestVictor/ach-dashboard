"use client"
import { Customer } from "@/app/api/transactions/customers/all-fields/route";
import { Invoice, ListItem } from "@/pages/InvoicePages/interface/invoice-interface";
import { getCache } from "@/utils/cache";
import { createContext, useContext, useEffect, useState } from "react";

const InvoiceContext = createContext<any>(null)

export const InvoiceProvider = ({ children }: any) => {

    // Layout contexts
    const [ componentPage, setComponentPage ] = useState(0) // Start at first component
    const [ componentIsComplete, setComponentIsComplete ] = useState({ first: false, second: false, third: false }) // Representing the three components

    // Data contexts
    const [ customerDetails, setCustomerDetails ] = useState({ name: "", email: "", address: "" })
    const [ paymentDetails, setPaymentDetails ] = useState({ amount: "", description: "" })
    const [ invoiceList, setInvoiceList ] = useState<Invoice[]>()
    const [ existingInvoiceNumbers, setExistingInvoiceNumbers ] = useState([])
    const [ invoiceData, setInvoiceData ] = useState<Invoice | null>()
    const [ listItemsData, setListItemsData ] = useState<ListItem[] | null>()

    useEffect(() => {
        const data = getCache('invoice-data')

        if (data !== null){
            setInvoiceData(data)
        }
    }, [])

    return(
        <InvoiceContext.Provider value={{ 
                                            componentPage, setComponentPage, 
                                            componentIsComplete, setComponentIsComplete,
                                            customerDetails, setCustomerDetails,
                                            paymentDetails, setPaymentDetails,
                                            invoiceList, setInvoiceList,
                                            existingInvoiceNumbers, setExistingInvoiceNumbers,
                                            invoiceData, setInvoiceData,
                                            listItemsData, setListItemsData
                                        }}>
            { children }
        </InvoiceContext.Provider>
    )
}

export const invoiceContextUse = () => useContext(InvoiceContext)