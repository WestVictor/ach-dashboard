"use client"
import { getUser } from "@/context/UserContext"
import InvoiceList from "@/pages/InvoicePages/InvoiceList"
import { useEffect } from "react"

export default function InvoiceManagementPage(){
    const { setActiveNavItem } = getUser()
    
    useEffect(() => {
        setActiveNavItem(2)
    }, [])

    return(
        <InvoiceList />
    )
}