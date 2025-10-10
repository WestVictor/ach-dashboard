"use client"
import { getUser } from "@/context/UserContext";
import Reporting from "@/pages/ReportingPages/Reporting";
import { useEffect } from "react";

export default function Page(){
    const { setActiveNavItem } = getUser()
    
    useEffect(() => {
        setActiveNavItem(5)
    }, [])
    return <Reporting />
}