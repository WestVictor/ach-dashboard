"use client"
import { BsThreeDotsVertical } from "react-icons/bs";
import { GrView } from "react-icons/gr";
import { useState } from "react";
import { FiEdit } from "react-icons/fi";
import { Transaction } from "@/pages/TransactionPages/interface/transaction-interface";
import { transactionContextUse } from "@/context/TransactionContext";
import { useAuth } from "@/context/AuthContext";
import { maskAccountInfo } from "@/utils/helpers";

export default function TransactionMenu(transaction: Transaction) {
    const { isMobile } = useAuth()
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
            {toggleInvoiceMenu && <div className="absolute top-5 right-20 px-3 z-10 *:hover:bg-stone-100 *:border-b *:border-stone-200 bg-white rounded-lg shadow-lg w-48 border border-stone-400 *:p-2 *:flex *:items-center *:gap-2">
                {isMobile && <div className="flex flex-col-reverse items-center justify-center gap-0">
                    <span className="text-[0.5rem]">Type</span>
                    {`${transaction.type[0].toUpperCase()}${transaction.type.slice(1)}`}
                </div>}
                {isMobile && <p className='capitalize flex flex-col-reverse justify-center'>
                    <span className="text-[0.5rem]">Payment Method</span>
                    {maskAccountInfo(transaction.paymentMethod)}
                </p>}
                <div onClick={handleViewTransactionDetails}>
                    <GrView />
                    <p>View</p>
                </div>
                {transaction.status === "paid" && transaction.type !== "refund" && <div onClick={handleRefundTransactionDetails}>
                    <FiEdit />
                    <p>Refund</p>
                </div>}
            </div>}
        </div>

    )
}