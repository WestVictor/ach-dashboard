"use client"
import DashboardFrame from "@/components/dashboard-frame";
import Input from "@/components/input";
import LinearGradient from "@/components/linear-gradient";
import React, { useEffect, useState } from "react";
import { IoIosSend } from "react-icons/io";
import { CiSearch } from "react-icons/ci";
import { IoFunnelOutline } from "react-icons/io5";
import Image from "next/image";
import { formatCurrency, formatDate } from "@/utils/helpers";
import Link from "next/link";
import { makePaymentRoute, paymentsPageRoute } from "@/utils/routeMap";
import { Payment, PaymentStatus } from "./interfaces/payment-interface";
import { FaSearch } from "react-icons/fa";
import { useAuth } from "@/context/AuthContext";

type PaymentIdentifier = Payment & {
    customerName: string,
    customerImageUrl: string
}

const itemStatusColour = (value: PaymentStatus, bg?: boolean) =>{
    switch (value) {
        case "Pending":
            return bg ? "#FAB02014" : "#FAB020"
        case "Success":
            return bg ? "#037B3F14" : "#037B3F"
        case "Failure":
            return bg ? "#da222e14" : "#da222e"
        default:
            return "#000"
    }
}

export default function RecentPage(){
    const { isMobile }  = useAuth()
    const [ recentPayments, setRecentPayments ] = useState<PaymentIdentifier[]>()
    const [ recentPaymentsDisplay, setRecentPaymentsDisplay ] = useState<PaymentIdentifier[]>()


    useEffect(() => {
        const handleRecentPaymentLoad = async () => {
            try {
                const res = await fetch("/api/payments/recent-payments")

                if (res.ok){
                    const data = await res.json()
                    setRecentPayments(data.payments)
                    setRecentPaymentsDisplay(data.payments)
                }
            } catch (error) {
                console.log(error)
            }
        }
        handleRecentPaymentLoad()
    }, [])

    const handleSearchList = (input: string) => {
        setRecentPaymentsDisplay(recentPayments?.filter((e: PaymentIdentifier) => e.customerName.toLowerCase().includes(input)))
    }

    return(
        <DashboardFrame routeMap={[
            { name: "Payments Page", path: paymentsPageRoute }
        ]}>
            <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-0">
                <div className="">
                    <h2 className="text-xl font-semibold">Payment Page</h2>
                </div>
                <Link href={makePaymentRoute} className="*:flex *:items-center *:justify-center *:gap-2 font-semibold">
                    <LinearGradient>
                        <p>Make a Payment</p>
                        <IoIosSend />
                    </LinearGradient>
                </Link>
            </div>
            <div className="mt-10 flex justify-between items-center">
                <h2>Recent Payments</h2>
                {!isMobile && <div className="flex gap-2 items-center justify-center">
                    <div className="flex items-center bg-white text-black rounded-lg w-40 gap-2 shadow-2xs p-3">
                        <FaSearch className="text-lg" />
                        <input onChange={(e) => handleSearchList(e.target.value.toLowerCase())} className="border-0 outline-0 w-full placeholder:text-black" type="text" placeholder="Search" />
                    </div> 
                    <div className="bg-white p-3 rounded-md border border-stone-300 flex items-center justify-center h-full"><IoFunnelOutline /></div>
                </div>}
            </div>
            <div className="mt-5">
                <div className="flex justify-between bg-white p-3 *:w-40 border-b border-stone-300">
                    <p>Recipient</p>
                    <p>Amount</p>
                    <p>Date</p>
                    <p>Status</p>
                    {!isMobile && <p>Action</p>}
                </div>
                {recentPaymentsDisplay?.map((item, index) => {
                    return (
                        <div key={index} className={`flex justify-between items-center p-3 *:w-40`} style={{ backgroundColor: ( index % 2 !== 0) ? "#f5f5f4" : "white" }}>
                            <div className="flex items-center gap-3 w-fit">
                                <Image src={item?.customerImageUrl} alt={item.description ?? "A customer"} width={35} height={35} className="rounded-full object-cover" style={{ aspectRatio: '1/1' }} />
                                {!isMobile && <p>{item?.customerName}</p>}
                            </div>
                            <p>{formatCurrency(+item.amount)}</p>
                            <p>{formatDate(item.createdAt || "..")}</p>
                            <div className="flex items-center justify-start">
                                <div style={{
                                        backgroundColor: itemStatusColour(item?.status, true),
                                        color: itemStatusColour(item?.status),
                                    }} className={`rounded-full flex items-center justify-center px-3`}>{item?.status}</div>
                            </div>
                            {!isMobile && <p>View Details</p>}
                        </div>
                    )
                })}
                {recentPayments?.length == 0 && <div className="py-5 w-full flex justify-center">No recent payments to see yet.</div>}
            </div>
        </DashboardFrame>
    )
}