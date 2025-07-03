"use client"
import { getUser } from "@/context/UserContext";
import RecentPage from "@/pages/PaymentsPages/RecentPage";
import { useEffect } from "react";

export default function RecentPayments(){
    const { setActiveNavItem } = getUser()
    
    useEffect(() => {
        setActiveNavItem(1)
    }, [])

    return <RecentPage />
}