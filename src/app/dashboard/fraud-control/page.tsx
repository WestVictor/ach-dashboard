"use client"
import { getUser } from "@/context/UserContext";
import FraudControl from "@/pages/FraudControlPages/FraudControl";
import { useEffect } from "react";

export default function Page(){
    const { setActiveNavItem } = getUser()
    
    useEffect(() => {
        setActiveNavItem(6)
    }, [])
    return <FraudControl />
}