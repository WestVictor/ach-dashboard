"use client"
import { getUser } from "@/context/UserContext";
import CreateInvoice from "@/pages/InvoicePages/CreateInvoice";
import { useEffect } from "react";

export default function CreateInvoicePage(){
    const { setActiveNavItem } = getUser()
    
    useEffect(() => {
        setActiveNavItem(2)
    }, [])
    
    return <CreateInvoice />
}