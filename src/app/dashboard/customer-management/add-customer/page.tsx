"use client"
import { getUser } from "@/context/UserContext";
import AddCustomer from "@/pages/CustomerPages/AddCustomer";
import { useEffect } from "react";

export default function AddCustomerPage(){
    const { setActiveNavItem } = getUser()
    
    useEffect(() => {
        setActiveNavItem(4)
    }, [])

    return <AddCustomer />
}