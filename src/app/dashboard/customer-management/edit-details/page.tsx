"use client"
import { getUser } from "@/context/UserContext";
import EditCustomerDetails from "@/pages/CustomerPages/EditCustomerDetails";
import { Customer } from "@/pages/CustomerPages/interface/customer-interface";
import { getCache } from "@/utils/cache";
import { useEffect, useState } from "react";
import { redirect } from "next/navigation";
import { customerPageRoute } from "@/utils/routeMap";

export default function EditCustomerDetailsPage(){
    const { setActiveNavItem } = getUser()
    const details = getCache("customer-details")

    if (details === null) {
        redirect(customerPageRoute)
    }
    
    useEffect(() => {
        setActiveNavItem(4)
    }, [])

    return <EditCustomerDetails {...details} />
}