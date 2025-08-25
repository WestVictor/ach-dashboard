"use client"
import { getUser } from "@/context/UserContext";
import { getCache } from "@/utils/cache";
import { useEffect, useState } from "react";
import { redirect } from "next/navigation";
import { customerPageRoute } from "@/utils/routeMap";
import InitiatePayment from "@/pages/CustomerPages/InitiatePayment";

export default function InitiatePaymentPage(){
    const { setActiveNavItem } = getUser()
    const details = getCache("customer-details")

    if (details === null) {
        redirect(customerPageRoute)
    }
    
    useEffect(() => {
        setActiveNavItem(4)
    }, [])

    return <InitiatePayment {...details} />
}