"use client"
import { getUser } from "@/context/UserContext";
import CustomerList from "@/pages/CustomerPages/CustomerList";
import { useEffect } from "react";

export default function CustomerManagementPage(){
    const { setActiveNavItem } = getUser()
    
    useEffect(() => {
        setActiveNavItem(4)
    }, [])

    return <CustomerList />
}