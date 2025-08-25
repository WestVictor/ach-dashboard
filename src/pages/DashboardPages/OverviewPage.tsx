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
import TransactionTrendChart from "@/components/basic-line-chart";
import { Customer } from "@/pages/CustomerPages/interface/customer-interface";;
import Link from "next/link";
import { createInvoiceRoute, makePaymentRoute } from "@/utils/routeMap";
import { TransactionStatus as TStatus } from "../TransactionPages/interface/transaction-interface";

interface Transaction{
    date: string, 
    description: string, 
    amount: number, 
    status: TStatus,
    type: "payment" | "refund" | "invoice"
}

interface MonthlyStats{
    dateData: string[], 
    revenueData: number[]
}

export default function OverviewPage(){
    const [ overviewStats, setOverviewStats ] = useState({ totalPending: '..', totalCompleted: '..', transactionCount: '..', revenue: '..' })
    const [ transactionInfo, setTransactionInfo ] = useState<Transaction[]>()
    const [ monthlyStats, setMonthlyStats ] = useState<MonthlyStats>({ dateData: [], revenueData: [] })
    const [ customerData, setCustomerData ] = useState<Customer[]>()
    const [ viewAllIndex, setviewAllIndex ] = useState(3)
    
    const handleDailyStats = async () => {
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
    }

    const handleRecentTransactions = async () => {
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

    const handleMonthlyStats = async () => {
        try {
            const res = await fetch("/api/transactions/trend-chart")

            if (res.ok){
                const data = await res.json()
                setMonthlyStats(data)
            }
        } catch (error) {
            console.log(error)
        }
    }

    const handleCustomerData = async () => {
        try {
            const res = await fetch("/api/transactions/customers")

            if (res.ok){
                const data = await res.json()
                setCustomerData(data.customers)
            }
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        handleDailyStats()
        handleRecentTransactions()
        handleMonthlyStats()
        handleCustomerData()
    }, [])

    return(
        <DashboardFrame>
            <div>
                <div className="flex items-center justify-between">
                    <div className="flex gap-5">
                        <h2 className="text-xl font-semibold">Dashboard Overview</h2>
                        <div className="flex items-center gap-1 text-sm"><p>Today</p><IoChevronDownOutline /></div>                        
                    </div>
                    <div className="*:flex *:items-center *:justify-center *:gap-2 font-semibold flex gap-5">
                        <Link href={makePaymentRoute}>
                            <LinearGradient>
                                <p>Make Payments</p>
                                <IoIosSend />
                            </LinearGradient>                        
                        </Link>

                        <Link href={createInvoiceRoute}>
                            <LinearGradient outline>
                                <p>Create invoice</p>
                                <FaPlus />    
                            </LinearGradient>     
                        </Link>                   
                    </div>
                </div>
                <div className="flex gap-10 mt-5 *:bg-white *:relative *:flex-1 *:p-5 *:rounded-lg">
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
                           <span onClick={() => setviewAllIndex(prev => (prev == transactionInfo?.length) ? 3 : transactionInfo?.length ?? 3)} className="cursor-pointer underline text-[#009689]">{viewAllIndex == transactionInfo?.length ? "View less" : "View more"}</span>
                        </div>
                       <div className="mt-3"> 
                            {transactionInfo && (
                                <div className="flex justify-between w-full font-bold"> 
                                    <p>Date</p>
                                    <p>Description</p>
                                    <p>Amount</p>
                                    <p>Status</p>
                                </div>
                            )}

                            {transactionInfo?.map((item, index) => (
                                index < viewAllIndex && <div>
                                    <div className="flex justify-between w-full *:w-full py-3" key={index}> 
                                        <p>{formatDate(item.date)}</p>
                                        <p className="text-xs">{item.description}</p>
                                        <p className="text-end">{formatCurrency(item.amount)}</p>
                                        <div className="ml-2"><TransactionStatus status={item.status} type={item.type} name={item.status} /></div>
                                    </div>     
                                    {transactionInfo[index + 1] !== undefined && <hr className={`border-1 border-[#EAEAEA]`}/> }                                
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
                <div className="flex gap-10 mt-5 *:bg-white *:relative *:p-5 *:rounded-lg">
                    <div className="flex-2"><TransactionTrendChart dateData={monthlyStats?.dateData} revenueData={monthlyStats?.revenueData} /></div>
                    <div className="flex-1">
                        <p className="font-bold mb-5">Top Customers</p>
                        {customerData?.slice(0, 5).map((item) => (
                            <div className="">
                                <div key={item.imageUrl} className="flex justify-between items-center py-3">
                                    <div className="flex items-center gap-3">
                                        <Image src={item.imageUrl ?? ''} alt={item.name} width={50} height={50} className="rounded-full object-cover" style={{ aspectRatio: '1/1' }} />
                                        <p>{item.name}</p>
                                    </div>
                                    <p>{formatCurrency(item.totalSpent)}</p>
                                </div>                     
                                <hr className="border-1 border-[#EAEAEA]"/>           
                            </div>
                        ))}
                        <div className="absolute bottom-0 right-0"><Image src="/logo-fade-down.png" alt="Logo" width={100} height={100} /></div>
                    </div>
                </div>
            </div>
        </DashboardFrame>
    )
}