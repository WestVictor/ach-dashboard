"use client"
import DashboardFrame from "@/components/dashboard-frame";
import LinearGradient from "@/components/linear-gradient";
import { IoChevronDownOutline } from "react-icons/io5";
import { IoIosSend } from "react-icons/io";
import { FaPlus } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { formatCurrency, formatDate } from "@/utils/helpers";
import Image from "next/image";
import TransactionStatus from "@/components/transaction-status";

interface Transaction{
    date: string, 
    description: string, 
    amount: number, 
    status: "pending" | "settled",
    type: "payment" | "refund" | "invoice"
}

export default function OverviewPage(){
    const [ overviewStats, setOverviewStats ] = useState({ totalPending: '..', totalCompleted: '..', transactionCount: '..', revenue: '..' })
    const [ transactionInfo, setTransactionInfo ] = useState<Transaction[]>()

    const handleOverviewInfo = async () => {
        try {
            const res = await fetch("/api/transactions/daily-stats")

            if (res.ok){
                const data = await res.json()
                const { totalPending, totalCompleted, transactionCount, revenue } = data.stats
                setOverviewStats({ totalPending: formatCurrency(totalPending), totalCompleted, transactionCount, revenue: formatCurrency(revenue) })
            } 
        } catch (error) {
            console.log(error)
        }

        try {
            const res = await fetch("/api/transactions")

            if (res.ok){
                const data = await res.json()
                console.log(data)
                setTransactionInfo(data.transactions)
            }
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        handleOverviewInfo()
    }, [])
    return(
        <DashboardFrame>
            <div>
                <div className="flex items-center justify-between">
                    <div className="flex gap-5">
                        <h2 className="text-2xl font-semibold">Dashboard Overview</h2>
                        <div className="flex items-center gap-1 text-sm"><p>Today</p><IoChevronDownOutline /></div>                        
                    </div>
                    <div className="*:flex *:items-center *:justify-center *:gap-2 font-semibold flex gap-5">
                        <LinearGradient>
                            <p>Make Payments</p>
                            <IoIosSend />
                        </LinearGradient>
                        <LinearGradient outline>
                            <p>Create invoice</p>
                            <FaPlus />    
                        </LinearGradient>                        
                    </div>
                </div>
                <div className="flex gap-10 mt-5 *:bg-white *:relative *:flex-1 *:p-5 *:rounded-md">
                    <div>
                        <p className="font-bold mb-5">Quick Stats</p>

                        <div className="*:not-even:py-2 text-xs *:flex *:justify-between">
                            <p>
                                <span>Total Transactions Today</span>
                                <span className="font-bold text-sm">{overviewStats.transactionCount}</span>
                            </p>
                            <hr className="border-1 border-[#EAEAEA]"/>
                            <p>
                                <span>Pending Payments</span>
                                <span className="font-bold text-sm">{overviewStats.totalPending}</span>
                            </p>
                            <hr className="border-1 border-[#EAEAEA]"/>
                            <p>
                                <span>Completed Invoices</span>
                                <span className="font-bold text-sm">{overviewStats.totalCompleted}</span>
                            </p>
                            <hr className="border-1 border-[#EAEAEA]"/>
                            <p>
                                <span>Revenue This Month</span>
                                <span className="font-bold text-sm">{overviewStats.revenue}</span>
                            </p>
                        </div>

                        <div className="absolute top-0 right-0"><Image src="/logo-fade.png" alt="logo" width={50} height={50} /></div>
                    </div>
                    <div>
                        <div className="flex items-center justify-between">
                           <p className="font-bold">Recent Transactions</p> 
                           <span className={`underline text-[#009689]`}>View all</span>
                        </div>
                       <div className="grid grid-cols-4 gap-2 mt-3"> 
                            {transactionInfo && (
                                <div className="contents font-bold"> 
                                <p>Date</p>
                                <p>Description</p>
                                <p>Amount</p>
                                <p>Status</p>
                                </div>
                            )}

                            {transactionInfo?.map((item, index) => (
                                <div className="contents" key={index}> 
                                    <p>{formatDate(item.date)}</p>
                                    <p className="text-xs">{item.description}</p>
                                    <p>{formatCurrency(item.amount)}</p>
                                    <TransactionStatus status={item.status} type={item.type} name={item.status}/>
                                </div>
                            ))}

                            {!transactionInfo && (
                                <div className="mt-5 col-span-4"> 
                                No transactions available
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </DashboardFrame>
    )
}