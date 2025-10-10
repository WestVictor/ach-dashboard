"use client"
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';

import DashboardFrame from "@/components/dashboard-frame";
import LinearGradient from "@/components/linear-gradient";
import { transactionContextUse } from "@/context/TransactionContext";
import { transactionPageRoute } from "@/utils/routeMap";
import { useEffect, useState } from "react";
import { FaArrowRight, FaChevronRight, FaSearch } from "react-icons/fa";
import { Transaction, TransactionStatus, transactionStatusOptions } from "./interface/transaction-interface";
import { formatCurrency, formatDate, formatDateStringUS, handleCustomerEmailToName, handleDateRange, maskAccountInfo } from "@/utils/helpers";
import TransactionMenu from "@/components/transaction-menu";
import { themeColour } from "@/utils/data";
import { IoFunnelOutline } from "react-icons/io5";
import { CiCalendar } from "react-icons/ci";
import { DateRangePicker } from 'react-date-range';
import ErrorMessage from '@/components/error-message';
import { useAuth } from '@/context/AuthContext';

const itemStatusColour = (value: TransactionStatus, bg?: boolean) =>{
    switch (value) {
        case "pending":
            return bg ? "#FAB02014" : "#FAB020"
        case "paid":
            return bg ? "#037B3F14" : "#037B3F"
        case "overdue":
            return bg ? "#da222e14" : "#da222e"
        default:
            return "#000"
    }
}

export default function TransactionList(){
    const { isMobile } = useAuth()
    const { customerDetails, setCustomerDetails, transactionData, setTransactionData }  = transactionContextUse()

    const [ transactionDisplayHeader, setTransactionDisplayHeader ] = useState({ total: 0, successfulPayments: 0, pending: 0 })
    const [ transactionDataDisplay, setTransactionDataDisplay ] = useState<Transaction[]>()
    const [ showFilterMenu, setShowFilterMenu ] = useState(false)
    const [ showCalendar, setShowCalendar ] = useState(false)
    const [ selectionRange, setSelectionRange ] = useState({ startDate: new Date(), endDate: new Date(), key: 'selection' })
    const [ dateRangeFilterSelect, setDateRangeFilterSelect ] = useState<{ startDate: Date, endDate: Date} | null>(null)
    const [ resetDateRange, setResetDateRange ] = useState(true)
    const [ statusFilterSelect, setStatusFilterSelect ] = useState({ paid: false, overdue: false, pending: false })
    const [ customerNameFilter, setCustomerNameFilter ] = useState("")
    const [ errorMessage, setErrorMessage ] = useState("")

    useEffect(() => {
        const handleLoadTransactions = async() => {
            try {
                const res = await fetch('/api/transactions')

                if (res.ok){
                    const data = await res.json()
                    setTransactionData(data.transactions)
                    setCustomerDetails(data.customers)
                }

            } catch (error) {
                console.log(error)
            }        
        }
        handleLoadTransactions()
    }, [])

    useEffect(() => {
        const totalTransactions = transactionData?.reduce((acc: number, current: Transaction) => acc + current?.amount, 0) | 0
        const successfulTransactions = (transactionData?.filter((item: Transaction) => item.status == 'paid'))?.reduce((acc: number, current: Transaction) => acc + current?.amount, 0)
        const percentageSuccess = Math.round((successfulTransactions / totalTransactions) * 100) | 0

        setTransactionDisplayHeader(() => ({ total: totalTransactions, successfulPayments: percentageSuccess, pending: 100 - percentageSuccess }))    
        setTransactionDataDisplay(transactionData)
    }, [transactionData])

    const generatePdf = async () => {
        const jsPDF = (await import("jspdf")).default;
        const { toPng } = (await import("html-to-image"));

        const element = document.querySelector("#pdf-document") as HTMLElement;
        if (!element) return;

        const dataUrl = await toPng(element);
        const pdf = new jsPDF("p", "mm", "a4");
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();

        const img = new Image();
        img.src = dataUrl;

        img.onload = () => {
            const imgWidth = img.width;
            const imgHeight = img.height;

            const ratio = pageWidth / imgWidth;
            const printHeight = imgHeight * ratio;

            let position = 0;
            let heightLeft = printHeight;

            // first page
            pdf.addImage(dataUrl, "PNG", 0, position, pageWidth, printHeight);
            heightLeft -= pageHeight;

            // additional pages if content overflows
            while (heightLeft > 0) {
                position = heightLeft - printHeight;
                pdf.addPage();
                pdf.addImage(dataUrl, "PNG", 0, position, pageWidth, printHeight);
                heightLeft -= pageHeight;
            }

            pdf.save("transaction_list.pdf");
        };
    };

    const handleSearchList = (input: string) => {
        setTransactionDataDisplay(transactionData?.filter((item: Transaction) => handleCustomerEmailToName(item.customerEmail, customerDetails)?.toLowerCase().includes(input) || item.paymentMethod.includes(input)))
    }

    const handleSelectDateRange = () => {
        setShowCalendar(false)
        setResetDateRange(false)
        setDateRangeFilterSelect({ startDate: selectionRange?.startDate, endDate: selectionRange?.endDate })
    }

    const handleResetDateRange = () => {
        setShowCalendar(false)
        setResetDateRange(true)
        setDateRangeFilterSelect(null)
    }
    const handleFilterCategories = () => {
        setShowFilterMenu(false)
        let filter: Transaction[] = []

        if (resetDateRange){
            setTransactionDataDisplay(transactionData)
        }
        else if (dateRangeFilterSelect?.startDate){
            const dateFilter: Transaction[] = [...transactionData]?.filter((item: Transaction) => 
                handleDateRange(dateRangeFilterSelect.startDate, dateRangeFilterSelect.endDate, item.date) === true
            ) 
            
            filter.push(...dateFilter)
            if (dateFilter.length == 0){
                setTransactionDataDisplay(filter)
                return 
            }
            
        }
            
        const filterTray = filter.length >= 1 ? filter : transactionData
        let statusFilter: Transaction[] = []

        if (statusFilterSelect.paid === true){
            statusFilter.push(...([...filterTray].filter((item: Transaction) => item.status === "paid")))
        }
        if (statusFilterSelect.overdue === true){
            statusFilter.push(...([...filterTray].filter((item: Transaction) => item.status === "overdue")))
        }
        if (statusFilterSelect.pending === true){
            statusFilter.push(...([...filterTray].filter((item: Transaction) => item.status === "pending")))
        }

        // If no status is selected, all are given
        if (statusFilterSelect.paid === false && statusFilterSelect.overdue === false && statusFilterSelect.pending === false){
            statusFilter.push(...filterTray)
        }
        filter = statusFilter

        if (customerNameFilter !== ""){
            filter = [...filter].filter((item: Transaction) => handleCustomerEmailToName(item.customerEmail, customerDetails)?.toLowerCase().includes(customerNameFilter.toLowerCase()))
        }

        setTransactionDataDisplay([...filter].filter((item, index, arr) => index == arr.indexOf(item)))
    }

    return (
        <DashboardFrame routeMap={[{ name: "Transaction Management", path: transactionPageRoute }]}>
            <div className="flex flex-col md:flex-row items-center justify-between space-y-3 md:space-y-0">
                <div className="space-y-2">
                    <h2 className="font-semibold text-xl">Transaction Management</h2>
                </div>     
                <div onClick={generatePdf}><LinearGradient className="w-fit gap-2"><p>Export Transactions</p><FaArrowRight /></LinearGradient></div>               
            </div>
            <div className="mt-10 flex justify-between items-center *:flex *:justify-between *:items-center md:*:p-3 md:*:w-64 *:rounded-lg md:*:border-[1.5] md:*:border-[#009689] text-center md:text-start">
                <div>
                    <div className="space-y-3">
                        <h2>Total Transactions</h2>
                        <p className="text-lg md:text-xl font-semibold">{formatCurrency(transactionDisplayHeader.total)}</p>
                    </div>
                    {!isMobile && <FaChevronRight />}
                </div>
                <div>
                    <div className="space-y-3">
                        <h2>Successful Payments</h2>
                        <p className="text-lg md:text-xl font-semibold">{transactionDisplayHeader.successfulPayments}%</p>
                    </div>
                    {!isMobile && <FaChevronRight />}
                </div>
                <div>
                    <div className="space-y-3">
                        <h2>Pending Transactions</h2>
                        <p className="text-lg md:text-xl font-semibold">{transactionDisplayHeader.pending}%</p>
                    </div>
                    {!isMobile && <FaChevronRight />}
                </div>
            </div>
            <div className="mt-10" id='pdf-document'>
                <div className="flex justify-between items-center">
                    <h2>Transaction List</h2>
                    <div className="relative flex items-center gap-3 *:bg-white *:p-2 *:rounded-md">
                        <div className="flex items-center bg-white text-black rounded-lg w-40 gap-2 shadow-2xs">
                            <FaSearch className="text-lg" />
                            <input onChange={(e) => handleSearchList(e.target.value.toLowerCase())} className="border-0 outline-0 w-full placeholder:text-black" type="text" placeholder="Search" />
                        </div> 
                        <div onClick={() => setShowFilterMenu(prev => !prev)} style={{background: themeColour, color: "white"}} className="cursor-pointer hover:opacity-85"><IoFunnelOutline /></div>
                        {showFilterMenu && <div className="absolute top-15 w-80 right-0 mb-10 z-10 space-y-2 shadow-sm border border-stone-300 bg-white *:cursor-pointer">
                            <div className="mx-2 space-y-3 *:space-y-2">
                                <div>
                                    <p className="text-stone-400">Date Range</p>
                                    {!showCalendar ? <div onClick={() => setShowCalendar(true)} className="rounded-xl border border-stone-300 w-full p-3 flex justify-between">
                                        <p>{dateRangeFilterSelect ? `${formatDateStringUS(dateRangeFilterSelect?.startDate)} - ${formatDateStringUS(dateRangeFilterSelect?.endDate)}` : "MM/DD/YYYY - MM/DD/YYYY"}</p>
                                        <CiCalendar className="text-lg" />
                                    </div>
                                    :   <div className="absolute right-0 top-5">
                                            <DateRangePicker
                                                ranges={[selectionRange]}
                                                onChange={(range: any) => setSelectionRange(range?.selection)}
                                            />
                                            <div className='pb-5 bg-white flex justify-center gap-5'>
                                                <div onClick={handleSelectDateRange} className="w-fit flex items-center justify-center py-2 px-5 rounded-lg cursor-pointer hover:opacity-85 text-white bg-[#009689] border-[1.5] border-[#009689]">
                                                    Select
                                                </div>
                                                <div onClick={handleResetDateRange} className="w-fit flex items-center justify-center py-2 px-5 rounded-lg cursor-pointer hover:opacity-85 text-[#009689] hover:text-black bg-white border-[1.5]">
                                                    Reset
                                                </div>
                                            </div>
                                        </div>}
                                </div>
                                <div>
                                    <p className="text-stone-400">Status</p>
                                    <div className="*:rounded-xl *:border *:border-stone-300 w-full *:p-3 flex justify-between *:hover:border-[#009689] ">
                                        {transactionStatusOptions.map((item) => (
                                            <p key={item}
                                                    style={{ 
                                                        background: statusFilterSelect?.[item] ? themeColour  : "white", 
                                                        color: statusFilterSelect?.[item] ? "white" : "black"
                                                    }} 
                                                    onClick={() => setStatusFilterSelect(prev => ({...prev, [item]: !prev[item]}))}>
                                                        {item.charAt(0).toUpperCase() + item.slice(1)}
                                            </p>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <p className="text-stone-400">Customer's Name</p>
                                    <input value={customerNameFilter} onChange={(e) => setCustomerNameFilter(e.target.value)} className="rounded-xl border border-stone-300 p-2 outline-0 w-full" type="text" placeholder='e.g John' />
                                </div>
                            </div>
                            <ErrorMessage errorMessage={errorMessage} />
                            <div onClick={handleFilterCategories} className="flex items-center justify-center py-2 px-5 rounded-lg mt-5 cursor-pointer hover:opacity-85 text-[#009689] hover:text-white bg-white border-[1.5] border-[#009689] hover:border-0 hover:bg-linear-65 from-[#009689] to-[#05DF72]">Apply Filter</div>
                        </div>}
                    </div>
                </div>
                {isMobile && <div className="text-[0.6rem] flex items-center justify-end gap-3 mt-5 mb-2">
                    <p className="text-[#037B3F]">Paid</p>
                    <p className="text-[#FAB020]">Pending</p>
                    <p className="text-[#da222e]">Overdue</p>
                </div>}
                <div>
                    <div className="flex gap-10 bg-white p-3 *:w-23 *:whitespace-nowrap border-b border-stone-300">
                        <p>Date</p>
                        <p>Customer</p>
                        <p>Amount</p>
                        {!isMobile && <p>Status</p>}
                        {!isMobile && <p>Type</p>}
                        {!isMobile && <p>Payment Method</p>}
                        {!isMobile && <p></p>}
                    </div>
                    {transactionDataDisplay?.map((item: Transaction, index: number) => {
                        return (
                            <div className='relative'>
                                <div key={index} className={`flex gap-10 p-3 *:w-23 items-center`} style={{ backgroundColor: ( index % 2 !== 0) ? "#f5f5f4" : "white", color: isMobile && itemStatusColour(item.status) }}>
                                    <p>{`${formatDate(item.date)}`}</p>
                                    <p>{handleCustomerEmailToName(item.customerEmail, customerDetails)}</p>
                                    <p>{formatCurrency(item.amount)}</p>
                                    {!isMobile && <div className="flex items-center justify-start">
                                        <div style={{
                                            backgroundColor: itemStatusColour(item.status, true),
                                            color: itemStatusColour(item.status),
                                        }} className={`rounded-full flex items-center justify-center px-3`}>{`${item.status[0].toUpperCase()}${item.status.slice(1)}`}</div>
                                    </div>}
                                    {!isMobile && <div className="flex items-center justify-start">
                                        {`${item.type[0].toUpperCase()}${item.type.slice(1)}`}
                                    </div>}
                                    {!isMobile && <p className='capitalize'>{maskAccountInfo(item.paymentMethod)}</p>}
                                    {!isMobile && <TransactionMenu {...item}/>}
                                </div>
                                {isMobile && 
                                    <div className="absolute -right-3 top-1/3">
                                        <TransactionMenu {...item}/>
                                    </div>
                                } 
                            </div>
                        )
                    })}
                    {transactionDataDisplay?.length == 0 && <div className='flex justify-center mt-5'>No available transaction</div>}
                </div>
            </div>
        </DashboardFrame>
    )
}