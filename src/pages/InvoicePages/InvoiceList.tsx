"use client"
import DashboardFrame from "@/components/dashboard-frame";
import LinearGradient from "@/components/linear-gradient";
import { createInvoiceRoute, invoicePageRoute } from "@/utils/routeMap";
import { useEffect, useState } from "react";
import { FaChevronRight, FaPlus, FaSearch } from "react-icons/fa";
import { IoFunnelOutline } from "react-icons/io5";
import { FilterCategories, Invoice, InvoiceStats, InvoiceStatus } from "./interface/invoice-interface";
import { formatCurrency } from "@/utils/helpers";
import InvoiceMenu from "@/components/invoice-menu";
import Link from "next/link";
import { invoiceContextUse } from "@/context/InvoiceContext";
import { themeColour } from "@/utils/data";
import { MdCheckBox, MdCheckBoxOutlineBlank } from "react-icons/md";
import { useAuth } from "@/context/AuthContext";

const itemStatusColour = (value: InvoiceStatus, bg?: boolean) =>{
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

export default function InvoiceList(){
    const { isMobile } = useAuth()
    const { invoiceList, setInvoiceList } = invoiceContextUse()
    
    const [ invoiceListDisplay, setInvoiceListDisplay ] = useState<Invoice[]>()
    const [ totalStats, setTotalStats ] = useState<InvoiceStats>()
    const [ showFilterMenu, setShowFilterMenu ] = useState(false)
    const [ selectFilterCategory, setSelectFilterCategory] = useState<FilterCategories>({ all: true, paid: false, pending: false, overdue: false })

    const handleInvoiceDisplay = async () => {
        try {
            const res = await fetch("/api/invoice")

            if (res.ok){
                const data = await res.json()

                setInvoiceList(data.data)
                setInvoiceListDisplay(data.data)
                setTotalStats(data.stats)
            }
            
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        handleInvoiceDisplay()
    }, [])

    const handleSearchList = (search: string) => {
        setInvoiceListDisplay(() => [...invoiceList].filter(item => {
            return (item?.nameOfCustomer?.toLowerCase())?.includes(search) || (item?.invoiceNumber?.toLowerCase())?.includes(search)
        }))
    }

    const handleToggleFilters = (keyToActivate: keyof FilterCategories) => {
        setSelectFilterCategory(prev => {
            const updatedValues: FilterCategories = {
                all: false, paid: false, pending: false, overdue: false
            }
            updatedValues[keyToActivate] = true
            return updatedValues
        })
    }
    const handleFilterCategories = () => {
        setShowFilterMenu(false)
        if (!invoiceList) return;
        
        if (selectFilterCategory.all) return setInvoiceListDisplay([...invoiceList])
        else if (selectFilterCategory.paid){
            setInvoiceListDisplay(() => [...invoiceList].filter(item => {
                return item.status == "paid"
            })) 
        }
        else if (selectFilterCategory.pending){
            setInvoiceListDisplay(() => [...invoiceList].filter(item => {
                return item.status == "pending"
            })) 
        }
        else if (selectFilterCategory.overdue){
            setInvoiceListDisplay(() => [...invoiceList].filter(item => {
                return item.status == "overdue"
            })) 
        }
    }

    return(
        <DashboardFrame routeMap={[
                                    { name: "Invoice Page", path: invoicePageRoute }
                                ]}>
            <div>
                <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-0">
                    <div className="space-y-2">
                        <h2 className="font-semibold text-xl">Invoice Management</h2>
                        {!isMobile && <p className="text-stone-400 text-sm">Create, manage, and track your invoices effortlessly.</p>}
                    </div>     
                    <Link href={createInvoiceRoute}><LinearGradient className="w-fit gap-2"><p>Create a New Invoice</p><FaPlus /></LinearGradient></Link>               
                </div>
                <div className="mt-10 flex justify-between items-center *:flex *:justify-between *:items-center md:*:p-3 md:*:w-64 *:rounded-lg md:*:border-[1.5] md:*:border-[#009689] text-center md:text-start">
                    <div>
                        <div className="md:space-y-3">
                            <h2>Total Paid</h2>
                            <p className="text-lg md:text-xl font-semibold">{formatCurrency(totalStats?.totalPaid || 0)}</p>
                        </div>
                        {!isMobile && <FaChevronRight />}
                    </div>
                    <div>
                        <div className="md:space-y-3">
                            <h2>Total Pending</h2>
                            <p className="text-lg md:text-xl font-semibold">{formatCurrency(totalStats?.totalPending || 0)}</p>
                        </div>
                        {!isMobile && <FaChevronRight />}
                    </div>
                    <div>
                        <div className="md:space-y-3">
                            <h2>Total Overdue</h2>
                            <p className="text-lg md:text-xl font-semibold">{formatCurrency(totalStats?.totalOverdue || 0)}</p>
                        </div>
                        {!isMobile && <FaChevronRight />}
                    </div>
                </div>
                <div className="mt-10">
                    <div className="flex justify-between items-center">
                        <h2>Invoice List</h2>
                        <div className="relative flex items-center gap-3 *:bg-white *:p-2 *:rounded-md">
                            <div className="flex items-center bg-white text-black rounded-lg w-40 gap-2 shadow-2xs">
                                <FaSearch className="text-lg" />
                                <input onChange={(e) => handleSearchList(e.target.value.toLowerCase())} className="border-0 outline-0 w-full placeholder:text-black" type="text" placeholder="Search" />
                            </div> 
                            <div onClick={() => setShowFilterMenu(prev => !prev)} style={{background: themeColour, color: "white"}} className="cursor-pointer hover:opacity-85"><IoFunnelOutline /></div>
                            {showFilterMenu && <div className="absolute top-15 z-10 space-y-2 shadow-sm border border-stone-300 bg-white w-full rounded-md *:flex *:items-center *:gap-1 *:cursor-pointer">
                                <div onClick={() => handleToggleFilters("all")}>
                                    {selectFilterCategory.all ? <MdCheckBox className="text-lg" style={{color: themeColour}} /> : <MdCheckBoxOutlineBlank className="text-lg" style={{color: themeColour}} /> }
                                    <p>All</p>
                                </div>
                                <div onClick={() => handleToggleFilters("paid")}>
                                    {selectFilterCategory.paid ? <MdCheckBox className="text-lg" style={{color: themeColour}} /> : <MdCheckBoxOutlineBlank className="text-lg" style={{color: themeColour}} /> } 
                                    <p>Paid</p>
                                </div>
                                <div onClick={() => handleToggleFilters("pending")}>
                                    {selectFilterCategory.pending ? <MdCheckBox className="text-lg" style={{color: themeColour}} /> : <MdCheckBoxOutlineBlank className="text-lg" style={{color: themeColour}} /> } 
                                    <p>Pending</p>
                                </div>
                                <div onClick={() => handleToggleFilters("overdue")}>
                                    {selectFilterCategory.overdue ? <MdCheckBox className="text-lg" style={{color: themeColour}} /> : <MdCheckBoxOutlineBlank className="text-lg" style={{color: themeColour}} /> } 
                                    <p>Overdue</p>
                                </div>
                                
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
                        <div className="flex justify-between bg-white p-3 md:*:w-40 border-b border-stone-300">
                            <p>Recipient</p>
                            <p>Customer</p>
                            {!isMobile && <p>Status</p>}
                            <p>Amount</p>
                            {!isMobile && <p></p>}
                        </div>
                        {invoiceListDisplay?.map((item: Invoice, index: number) => {
                            return (
                                <div key={index} className="relative">
                                    <div className="flex justify-between p-3 md:*:w-40" style={{ backgroundColor: ( index % 2 !== 0) ? "#f5f5f4" : "white", color: isMobile && itemStatusColour(item.status) }}>
                                        <p>{item.invoiceNumber}</p>
                                        <p>{item.nameOfCustomer}</p>
                                        {!isMobile && <div className="flex items-center justify-start">
                                            <div style={{
                                                backgroundColor: itemStatusColour(item.status, true),
                                                color: itemStatusColour(item.status),
                                            }} className={`rounded-full flex items-center justify-center px-3`}>{`${item.status[0].toUpperCase()}${item.status.slice(1)}`}</div>
                                        </div>}
                                        <p>{formatCurrency(item.grandTotal)}</p>
                                        {!isMobile && <InvoiceMenu status={item.status} invoice={item} />}
                                    </div>
                                    {isMobile && 
                                        <div className="absolute -right-3 top-1/3">
                                            <InvoiceMenu status={item.status} invoice={item} />
                                        </div>
                                    }                                    
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </DashboardFrame>
    )
}