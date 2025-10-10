"use client"
import DashboardFrame from "@/components/dashboard-frame";
import { themeColour } from "@/utils/data";
import { createInvoiceRoute, invoicePageRoute } from "@/utils/routeMap";
import { useRouter } from "next/navigation";
import { FaChevronLeft, FaCheckCircle } from "react-icons/fa";
import { FaRegCircle, FaRegCircleDot } from "react-icons/fa6";
import { invoiceContextUse } from "@/context/InvoiceContext";
import CustomerDetails from "./CustomerDetails";
import InvoiceDetails from "./InvoiceDetails";
import { useEffect, useState } from "react";
import PaymentSetup from "./PaymentSetup";
import { Types } from "mongoose";
import { Invoice } from "./interface/invoice-interface";
import { getUser } from "@/context/UserContext";
import { useAuth } from "@/context/AuthContext";

export default function CreateInvoice({ id }: { id?: Types.ObjectId | string}){
    const router = useRouter()
    const { isMobile } = useAuth()
    const { setActiveNavItem } = getUser()
    
    useEffect(() => {
        setActiveNavItem(2)
    }, [])
    const { componentPage, setComponentPage, componentIsComplete, existingInvoiceNumbers, setExistingInvoiceNumbers, setInvoiceData, setComponentIsComplete, setLineItemsData } = invoiceContextUse()
    
    const headings = ["Customer Details", "Invoice Details", "Payment & Recurring Step"]

    const [ existingInvoice, setExistingInvoice ] = useState<Invoice>()
    
    const handleGoBack = () => {
        setComponentPage(0)
        setComponentIsComplete({ first: false, second: false, third: false })
        setInvoiceData(null)
        setExistingInvoiceNumbers(null)
        setLineItemsData(null)

        router.back()
    }

    const handleComponentHeaderClick = (index: number, isComplete: boolean) => {
        if (isComplete){
            setComponentPage(index)
        }
    }

    const setColourOfHeader = (index: number, isComplete: boolean): string => {
        if (isComplete){
            return themeColour
        }

        if (componentPage === index) {
            return themeColour
        } else {
            return "#707072"
        } 
    }

    const handleLoadInvoices = async () => {
        try {
            const res = await fetch("/api/invoice")

            if (res.ok){
                const data = (await res.json()).data

                data.forEach((item: any) => {
                    setExistingInvoiceNumbers((prev: any) => [...prev, item.invoiceNumber])
                })
            }
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        let numberExists: boolean
        let number: string

        do {
            number = `INV-${Math.floor(1000 + Math.random() * 9000)}`;  
            numberExists = existingInvoiceNumbers?.includes(number)
        } while (numberExists);

        setInvoiceData((prev: any) => ({...prev, invoiceNumber: number}))

    }, [existingInvoiceNumbers])

    useEffect(() => {
        handleLoadInvoices()
    }, [])

    useEffect(() => {
        const fetchExistingInvoice = async () => {
            if(id){
                const res = await fetch(`/api/invoice?id=${id}`)

                if(res.ok){
                    const data = await res.json()
                    setExistingInvoice(data.invoice)
                }
            }            
        }
        fetchExistingInvoice()
    }, [id])
    
    return (
        <DashboardFrame routeMap={[
            { name: "Invoice Management", path: invoicePageRoute },
            { name: id ? "Edit an Invoice" : "Create an Invoice", path: id ? "" : createInvoiceRoute }
        ]}>
            <div className="mt-10">
                {!isMobile && <div className="text-xl flex items-center gap-2">
                    <div onClick={handleGoBack} className="bg-white p-3 flex items-center justify-center cursor-pointer"><FaChevronLeft /></div>
                    <h2 className="font-semibold text-2xl">Create an Invoice</h2>
                </div>}
                {!isMobile && <div className="flex gap-10 items-center bg-white p-3 mt-5 rounded-md">
                    {headings.map((item, index) => {
                            const key = ["first", "second", "third"][index] as keyof typeof componentIsComplete;
                            const isComplete = componentIsComplete[key];
                        return(
                            <div style={{
                                color: setColourOfHeader(index, isComplete),
                            }} key={index} className="flex items-center gap-3" onClick={() => handleComponentHeaderClick(index, isComplete)}>
                                {!isComplete && (componentPage === index ? <FaRegCircleDot className="cursor-pointer" /> : <FaRegCircle className="cursor-pointer"/>)}
                                {isComplete && <FaCheckCircle />}
                                <p className="cursor-pointer">{item}</p>
                                {(index !== headings.length - 1) && <hr className="w-10 border-1 border-[#EAEAEA]" />}
                            </div>
                        )
                    })}
                </div>}
                <div className="mt-5 md:w-96 *:rounded-lg">
                    { componentPage === 0 && <CustomerDetails invoice={existingInvoice} /> }
                    { componentPage === 1 && <InvoiceDetails invoice={existingInvoice} /> }
                    { componentPage === 2 && <PaymentSetup invoice={existingInvoice} /> } 
                </div>
            </div>
        </DashboardFrame>
    )
}