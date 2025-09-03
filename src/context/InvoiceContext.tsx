"use client"
import { Invoice, LineItem } from "@/pages/InvoicePages/interface/invoice-interface";
import { getCache } from "@/utils/cache";
import { createContext, useContext, useEffect, useState } from "react";

const InvoiceContext = createContext<any>(null)

export const InvoiceProvider = ({ children }: any) => {

    // Layout contexts
    const [ componentPage, setComponentPage ] = useState(0) // Start at first component
    const [ componentIsComplete, setComponentIsComplete ] = useState({ first: false, second: false, third: false }) // Representing the three components

    // Data contexts
    const [ customerDetails, setCustomerDetails ] = useState({ name: "", email: "", address: "" })
    const [ invoiceList, setInvoiceList ] = useState<Invoice[]>()
    const [ existingInvoiceNumbers, setExistingInvoiceNumbers ] = useState([])
    const [ invoiceData, setInvoiceData ] = useState<Invoice | null>()
    const [ lineItemsData, setLineItemsData ] = useState<LineItem[] | null>([])

    useEffect(() => {
        const data = getCache('invoice-data')

        if (data !== null){
            setInvoiceData(data)
        }
    }, [])

    const fetchInvoiceData = () => {
        
    }

    return(
        <InvoiceContext.Provider value={{ 
                                            componentPage, setComponentPage, 
                                            componentIsComplete, setComponentIsComplete,
                                            customerDetails, setCustomerDetails,
                                            invoiceList, setInvoiceList,
                                            existingInvoiceNumbers, setExistingInvoiceNumbers,
                                            invoiceData, setInvoiceData,
                                            lineItemsData, setLineItemsData
                                        }}>
            { children }
        </InvoiceContext.Provider>
    )
}

export const invoiceContextUse = () => useContext(InvoiceContext)