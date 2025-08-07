"use client"
import DashboardFrame from "@/components/dashboard-frame";
import Input from "@/components/input";
import LinearGradient from "@/components/linear-gradient";
import { useEffect, useState } from "react";
import { IoIosSend } from "react-icons/io";
import { CiSearch } from "react-icons/ci";
import { IoFunnelOutline } from "react-icons/io5";
import Image from "next/image";
import { formatCurrency, formatDate } from "@/utils/helpers";
import Link from "next/link";
import { makePaymentRoute, paymentsPageRoute } from "@/utils/routeMap";

export interface Payment{
    email: string,
    customerEmail: string,
    amount: Number
    description?: string,
    status: "Success" | "Failure",
    createdAt?: string
}

export default function RecentPage(){
    const [ searchInput, setSearchInput ] = useState()
    const [ recentPayments, setRecentPayments ] = useState<Payment[]>()
    const [ customerUrls, setCustomerUrls ] = useState<string[]>([""])
    const [ customerNames, setCustomerNames ] = useState<string[]>([""])
    
    const handleRecentPaymentLoad = async () => {
        try {
            const res = await fetch("/api/payments/recent-payments")

            const data = await res.json()
            if (res.ok){
                setRecentPayments(data.payments)
                setCustomerUrls(data.customerUrls)
                setCustomerNames(data.customerNames)
            }
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        handleRecentPaymentLoad()
    }, [])

    return(
        <DashboardFrame routeMap={[
            { name: "Payments Page", path: paymentsPageRoute }
        ]}>
            <div className="flex items-center justify-between">
                <div className="flex gap-5">
                    <h2 className="text-xl font-semibold">Payment Page</h2>
                </div>
                <Link href={makePaymentRoute} className="*:flex *:items-center *:justify-center *:gap-2 font-semibold">
                    <LinearGradient>
                        <p>Make a Payment</p>
                        <IoIosSend />
                    </LinearGradient>
                </Link>
            </div>
            <div className="mt-10 flex justify-between">
                <h2>Recent Payment</h2>
                <div className="flex gap-2 items-center justify-center">
                    <Input className="placeholder:text-stone-800" value={searchInput} placeholder="Search" icon={<CiSearch className="text-black text-base" />} />
                    <div className="bg-white px-2 rounded-md border border-stone-300 flex items-center justify-center h-full"><IoFunnelOutline /></div>
                </div>
            </div>
            <div className="mt-5">
                <div className="flex justify-between bg-white p-3 *:w-40 border-b border-stone-300">
                    <p>Recipient Name</p>
                    <p>Amount</p>
                    <p>Date</p>
                    <p>Status</p>
                    <p>Action</p>
                </div>
                {recentPayments?.map((item, index) => {
                    return (
                        <div key={item.customerEmail} className={`flex justify-between p-3 *:w-40`} style={{ backgroundColor: ( index % 2 !== 0) ? "#f5f5f4" : "white" }}>
                            <div className="flex items-center gap-3 w-fit">
                                <Image src={customerUrls[index]} alt={item.description || ""} width={35} height={35} className="rounded-full object-cover" style={{ aspectRatio: '1/1' }} />
                                <p>{customerNames[index]}</p>
                            </div>
                            <p>{formatCurrency(+item.amount)}</p>
                            <p>{formatDate(item.createdAt || "..")}</p>
                            <div className="flex items-center justify-start">
                                <div style={{
                                        backgroundColor: item.status === "Success" ? "#037B3F14": "#D92D2014",
                                        color: item.status === "Success" ? "#037B3F": "#D92D20",
                                    }} className={`rounded-full flex items-center justify-center px-3`}>{item.status}</div>
                            </div>
                            <p>View Details</p>
                        </div>
                    )
                })}
                {!recentPayments && <div className="py-5">No recent payments to see yet.</div>}
            </div>
        </DashboardFrame>
    )
}