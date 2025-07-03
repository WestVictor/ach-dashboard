"use client"
import { getUser } from "@/context/UserContext";
import OverviewPage from "@/pages/DashboardPages/OverviewPage";
import { useEffect } from "react";

export default function DashboardPage(){
    const { setActiveNavItem } = getUser()

    useEffect(() => {
        setActiveNavItem(0)
    }, [])
    
    return (
        <OverviewPage />
    )
}