"use client"
import Settings from "@/pages/SettingsPages/Settings";
import { getUser } from "@/context/UserContext";
import { useEffect } from "react";

export default function Page(){
    const { setActiveNavItem } = getUser()
    
    useEffect(() => {
        setActiveNavItem(7)
    }, [])
    return <Settings />
}