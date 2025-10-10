"use client"
import { Transaction } from "@/pages/TransactionPages/interface/transaction-interface";
import { transactionContextUse } from "@/context/TransactionContext";
import { MdCancel } from "react-icons/md";
import LinearGradient from "./linear-gradient";
import { useState } from "react";
import ErrorMessage from "./error-message";

type Action = "refund" | "void"
export const refundReasons = ["Duplicate Charge", "Customer Request", "Failed Product Delivery"] 
export type RefundReasonsType = typeof refundReasons[number]

export default function RefundTransaction(props: Transaction){
    window.scrollTo({ top: 0, behavior: "smooth" });

    const { setShowTransactionAction, setShowTransactionDetails, setTransactionNotification }  = transactionContextUse()

    const [ refundDetails, setRefundDetails ] = useState<{ reason: RefundReasonsType, description: string}>()
    const [ isLoading, setIsLoading ] = useState(false)
    const [ errorMessage, setErrorMessage ] = useState("")

    const toggleRefundReason = (item: RefundReasonsType) => {
        if (refundDetails?.reason == item){
            setRefundDetails((prev: any) => ({...prev, reason: ""}))
        } else {
            setRefundDetails((prev: any) => ({...prev, reason: item}))
        }
    }

    const handleCancelModal = () => {
        setShowTransactionAction((prev: any) => ({...prev, refund: false}))
        setShowTransactionDetails(true)
    }
    
    const handleConfirmVoid = async() => {
        if (!refundDetails?.reason){
            setErrorMessage("Please select reason for a refund")
        } else {
            setIsLoading(true)
            try {
                const res = await fetch("/api/transactions/action/refund", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ transaction: props, refundDetails })
                })
                
                if (res.ok){
                    // const data = await res.json()
                    setTransactionNotification({ show: true, status: "success", id: Date.now(), action: "refund" })
                    setRefundDetails({ reason: "", description: "" })
                    setShowTransactionAction((prev: any) => ({...prev, refund: false}))
                } else {
                    setTransactionNotification({ show: true, status: "fail", id: Date.now(), action: "refund" })
                }

                setTimeout(() => {
                    setTransactionNotification((prev: any) => ({ ...prev, show: false }))
                }, 5000)
            } catch (error) {
                console.log(error)
                setTransactionNotification({ show: true, status: "fail", id: Date.now(), action: "refund" })
            } finally {
                setIsLoading(false)
            }
        }

    }
    
    return(
        <div className="absolute right-0 top-20 bg-white shadow-lg space-y-6 w-80 p-5">
            <div className="flex items-center justify-between">
                <h1 className="font-semibold text-lg">Refund Transaction</h1>
                <MdCancel className="text-lg cursor-pointer" onClick={handleCancelModal} />
            </div>
            <p className="text-stone-400 text-sm">You are about to refund this transaction. Please select a reason and provide any additional details.</p>
            <div className="space-y-3">
                <p className="text-stone-400 text-sm">Void Reason</p>
                <div className="*:flex *:items-center *:gap-2 space-y-3">
                    {refundReasons.map((item, index) => (
                        <div onClick={() => toggleRefundReason(item)} key={index} className="cursor-pointer"><input type="checkbox" value={item} checked={refundDetails?.reason == item} className="bg-[#009689] cursor-pointer" />{item}</div>
                    ))}
                </div>
            </div>
            <div className="space-y-3">
                <p className="text-stone-400 text-sm">Additional Notes (Optional)</p>
                <textarea 
                    onChange={(e) => setRefundDetails((prev: any) => ({...prev, description: e.target.value}))} 
                    value={refundDetails?.description} cols={30} rows={5} maxLength={200} 
                    className="border border-stone-300 p-5 rounded-xl outline-0 resize-none" 
                />
            </div>
            <ErrorMessage errorMessage={errorMessage} />
            <div className="mt-30 flex items-center justify-between gap-10 *:w-full">
                <div onClick={handleCancelModal}><LinearGradient outline>Cancel</LinearGradient></div>
                <div onClick={handleConfirmVoid}><LinearGradient><div className="font-semibold whitespace-nowrap">Confirm Refund</div></LinearGradient></div>
            </div>
        </div>
    )
}