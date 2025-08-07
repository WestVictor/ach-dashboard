"use client"
import { BsThreeDotsVertical } from "react-icons/bs";
import { GrView } from "react-icons/gr";
import { useState } from "react";
import { FiEdit } from "react-icons/fi";
import { Transaction } from "@/pages/TransactionPages/interface/transaction-interface";
import { transactionContextUse } from "@/context/TransactionContext";

export default function TransactionMenu(transaction: Transaction) {
    const { setShowTransactionDetails, setTransactionDetails, setShowTransactionAction } = transactionContextUse()
    const [ toggleInvoiceMenu, setToggleInvoiceMenu ] = useState(false)

    const handleViewTransactionDetails = () => {
        setShowTransactionDetails(true)
        setTransactionDetails(transaction)
        setToggleInvoiceMenu(false)
    }

    const handleRefundTransactionDetails = () => {
        setShowTransactionAction((prev: any) => ({...prev, refund: true}))
        setTransactionDetails(transaction)
        setToggleInvoiceMenu(false)
    }

    return(
        <div className="relative cursor-pointer">
            <BsThreeDotsVertical onClick={() => setToggleInvoiceMenu(prev => !prev)}/>
            {toggleInvoiceMenu && <div className="absolute top-5 right-20 p-3 z-10 bg-white rounded-lg shadow-lg w-48 border border-stone-400 *:py-1 *:flex *:items-center *:gap-2">
                <div onClick={handleViewTransactionDetails}>
                    <GrView />
                    <p>View</p>
                </div>
                <hr className="border-stone-300"/>
                <div onClick={handleRefundTransactionDetails}>
                    <FiEdit />
                    <p>Refund</p>
                </div>
                {/* <hr className="border-stone-300"/> */}
            </div>}
        </div>

    )
}