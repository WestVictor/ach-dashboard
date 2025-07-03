"use client"
import { getUser } from "@/context/UserContext";
import MakePayment from "@/pages/PaymentsPages/MakePayment";
import { useEffect } from "react";

export default function RecentPayments(){
    const { setActiveNavItem } = getUser()
    
    useEffect(() => {
        setActiveNavItem(1)
    }, [])

    return <MakePayment />
}