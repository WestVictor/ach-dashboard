"use client"

import DashboardFrame from "@/components/dashboard-frame";
import { Customer, CustomerStatus } from "./interface/customer-interface";
import { addNewCustomerRoute, customerPageRoute } from "@/utils/routeMap";
import Link from "next/link";
import LinearGradient from "@/components/linear-gradient";
import { FaPlus, FaSearch } from "react-icons/fa";
import { useEffect, useState } from "react";
import { themeColour } from "@/utils/data";
import { IoFunnelOutline } from "react-icons/io5";
import { customerContextUse } from "@/context/CustomerContext";
import { formatDate, maskAccountInfo } from "@/utils/helpers";
import { BsThreeDotsVertical } from "react-icons/bs";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";

const itemStatusColour = (value: CustomerStatus, bg?: boolean) =>{
    switch (value) {
        case "pending":
            return bg ? "#FAB02014" : "#FAB020"
        case "validated":
            return bg ? "#037B3F14" : "#037B3F"
        case "failed":
            return bg ? "#da222e14" : "#da222e"
        default:
            return "#000"
    }
}

export default function CustomerList(){
    const { isMobile } = useAuth()
    const { customerData, setCustomerData, setCustomerDetails, setShowCustomerDetails } = customerContextUse()

    const [ showFilterMenu, setShowFilterMenu ] = useState(false)
    const [ customerDataDisplay, setCustomerDataDisplay ] = useState<Customer[]>()
    
    const handleFetchCustomerData = async () => {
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
        handleFetchCustomerData()
    }, [])

    useEffect(() => {
        setCustomerDataDisplay(customerData)
    }, [customerData])

    const handleSearchList = (input: string) => {
        const filter: Customer[] = [...customerData].filter((item: Customer) => item.name.toLowerCase().includes(input) || item.email.toLowerCase().includes(input))
        setCustomerDataDisplay(filter)
    }

    const handleShowDetails = (item: Customer) => {
        setShowCustomerDetails(true)
        setCustomerDetails(item)
    }
    
    return(
        <DashboardFrame routeMap={[{ name: "Customer Management", path: customerPageRoute }]}>
            <div className="flex flex-col md:flex-row items-center justify-between space-y-3 md:space-y-0">
                <div className="space-y-2">
                    <h2 className="font-semibold text-xl">Customer Management</h2>
                </div>
                <Link href={addNewCustomerRoute}><LinearGradient className="w-fit gap-2"><p>Add New Customer</p><FaPlus /></LinearGradient></Link>               
            </div>
            <div className="mt-10 flex justify-between items-center">
                <h2>Customer List</h2>
                <div className="relative flex items-center gap-3 *:bg-white *:p-2 *:rounded-md">
                    <div className="flex items-center bg-white text-black rounded-lg w-40 gap-2 shadow-2xs">
                        <FaSearch className="text-lg" />
                        <input onChange={(e) => handleSearchList(e.target.value.toLowerCase())} className="border-0 outline-0 w-full placeholder:text-black" type="text" placeholder="Search" />
                    </div> 
                    <div onClick={() => setShowFilterMenu(prev => !prev)} style={{background: themeColour, color: "white"}} className="cursor-pointer hover:opacity-85"><IoFunnelOutline /></div>
                </div>
            </div>
            {isMobile && <div className="text-[0.6rem] flex items-center justify-end gap-3 mt-5 mb-2">
                <p className="text-[#037B3F]">Validated</p>
                <p className="text-[#FAB020]">Pending</p>
                <p className="text-[#da222e]">Failed</p>
            </div>}
            <div>
                <div className="flex justify-between bg-white p-3 md:*:w-36 border-b border-stone-300 *:text-center md:*:text-start">
                    <p>Customer {!isMobile && "Name"}</p>
                    {!isMobile && <p>Email</p>}
                    <p>Bank Account</p>
                    {!isMobile && <p>Status</p>}
                    <p>Last Updated</p>
                    {!isMobile && <p></p>}
                </div>
                {customerDataDisplay?.map((item: Customer, index: number) => {
                    return (
                        <div key={index} className="flex justify-between items-center p-3 *:w-36 *:text-center md:*:text-start" style={{ backgroundColor: ( index % 2 !== 0) ? "#f5f5f4" : "white", color: isMobile && itemStatusColour(item.verificationStatus) }}>
                            <div className="flex items-center gap-3">
                                {!isMobile && <Image src={item.imageUrl ?? ''} alt ={item.name ?? ""} width={30} height={30} className="rounded-full object-cover" style={{ aspectRatio: '1/1' }}/>}
                                <p className="capitalize">{item.name}</p>
                            </div>
                            {!isMobile && <p className="text-xs break-words">{item.email}</p>}
                            <p>{maskAccountInfo(item.accountNumber ?? '')}</p>
                            {!isMobile && <div className="flex items-center justify-start">
                                <div style={{
                                    backgroundColor: itemStatusColour(item.verificationStatus, true),
                                    color: itemStatusColour(item.verificationStatus),
                                }} className={`rounded-full flex items-center justify-center px-3`}>{`${item.verificationStatus[0].toUpperCase()}${item.verificationStatus.slice(1)}`}</div>
                            </div>}
                            <p className='capitalize'>{isMobile ? formatDate(item.updatedAt ?? '', true, true) : formatDate(item.updatedAt ?? '', true)}</p>
                            {!isMobile && <div onClick={() => handleShowDetails(item)} className="cursor-pointer"><BsThreeDotsVertical /></div>}
                        </div>
                    )
                })}
                {!customerDataDisplay && <div className='flex justify-center mt-5'>No available customer</div>}
            </div>
        </DashboardFrame>
    )
}