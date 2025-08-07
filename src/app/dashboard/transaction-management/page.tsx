"use client"
import { getUser } from "@/context/UserContext";
import TransactionList from "@/pages/TransactionPages/TransactionList";
import { useEffect } from "react";

export default function RecentPayments(){
    const { setActiveNavItem } = getUser()
    
    useEffect(() => {
        setActiveNavItem(3)
    }, [])

    return <TransactionList />
}