"use client"
import { TransactionStatus as TStatus } from "@/pages/TransactionPages/interface/transaction-interface"
import { useEffect, useState } from "react"

interface statusCategory {
    name: string
    status: TStatus,
    type?: "payment" | "refund" | "invoice"
}

export default function TransactionStatusColour({ name, status, type }: statusCategory){

    const [ colour, setColour ] = useState<string>()

    useEffect(() => {
        if (status === "pending"){
            setColour("#FAB020")
        } else if (type === "payment" || type === "refund"){
            setColour("#037B3F")
        } else if (type === "invoice"){
            setColour("#D92D20")
        }        
    }, [status, type])

    const bgClass = 
        status === "pending" ? "bg-[#FAB020]/10" :
        type === "payment" || type === "refund" ? "bg-[#037B3F]/10" :
        type === "invoice" ? "bg-[#D92D20]/10" : "";

    return(
        <div style={{ color: colour}} className={`${bgClass} rounded-full flex justify-center items-center`}>
            {`${name.slice(0,1).toUpperCase()}${name.slice(1)}`}
        </div>
    )
} 