"use client"
import { Transaction } from "@/pages/TransactionPages/interface/transaction-interface";
import { transactionContextUse } from "@/context/TransactionContext";
import { MdCancel } from "react-icons/md";
import LinearGradient from "./linear-gradient";
import { AiOutlineExclamationCircle } from "react-icons/ai";
import { useState } from "react";
import ErrorMessage from "./error-message";

type Action = "refund" | "void"
export const voidReasons = ["Incorrect Payment Amount", "Customer Request", "Fraudulent Transaction"] 
export type voidReasonsType = typeof voidReasons[number]

export default function VoidTransaction(props: Transaction){
    window.scrollTo({ top: 0, behavior: "smooth" });

    const { setTransactionNotification, setShowTransactionAction, setShowTransactionDetails }  = transactionContextUse()

    const [ voidDetails, setVoidDetails ] = useState<{ reason: voidReasonsType, description: string}>()
    const [ errorMessage, setErrorMessage ] = useState("")

    const toggleVoidReason = (item: voidReasonsType) => {
        if (voidDetails?.reason == item){
            setVoidDetails((prev: any) => ({...prev, reason: ""}))
        } else {
            setVoidDetails((prev: any) => ({...prev, reason: item}))
        }
    }

    const handleCancelModal = () => {
        setShowTransactionAction((prev: any) => ({...prev, void: false}))
        setShowTransactionDetails(true)
    }
    
    const handleConfirmVoid = async() => {
        if (!voidDetails?.reason){
            setErrorMessage("Please select reason for voiding")
        } else {
            try {
                const res = await fetch("/api/transactions/action/void", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ transaction: props, voidDetails })
                })

                if (res.ok){
                    // const data = await res.json()
                    setTransactionNotification({ show: true, status: "success", id: Date.now(), action: "void" })
                    setVoidDetails({ reason: "", description: "" })
                    setShowTransactionAction((prev: any) => ({...prev, void: false}))
                } else {
                    setTransactionNotification({ show: true, status: "success", id: Date.now(), action: "void" })
                }
                
                setTimeout(() => {
                    setTransactionNotification((prev: any) => ({ ...prev, show: false }))
                }, 5000)
            } catch (error) {
                console.log(error)
                setTransactionNotification({ show: true, status: "success", id: Date.now(), action: "void" })
            }
        }
    }
    
    return(
        <div className="absolute right-0 bg-white shadow-lg space-y-6 w-80 p-5">
            <div className="flex items-center justify-between">
                <h1 className="font-semibold text-lg">Void Transaction</h1>
                <MdCancel className="text-lg cursor-pointer" onClick={handleCancelModal} />
            </div>
            <div className="bg-[#9f071214] text-[#da222e] flex gap-2 items-center rounded-xl p-5">
                <AiOutlineExclamationCircle className="text-5xl"/>
                <p className="text-sm">Voiding will stop the payment from being processed. This action cannot be undone.</p>
            </div>
            <div className="space-y-3">
                <p className="text-stone-400 text-sm">Void Reason</p>
                <div className="*:flex *:items-center *:gap-2 space-y-3">
                    {voidReasons.map((item, index) => (
                        <div onClick={() => toggleVoidReason(item)} key={index} className="cursor-pointer"><input type="checkbox" value={item} onChange={() => toggleVoidReason(item)} checked={voidDetails?.reason == item} className="bg-[#009689] cursor-pointer" />{item}</div>
                    ))}
                </div>
            </div>
            <div className="space-y-3">
                <p className="text-stone-400 text-sm">Additional Notes (Optional)</p>
                <textarea 
                    onChange={(e) => setVoidDetails((prev: any) => ({...prev, description: e.target.value}))} 
                    value={voidDetails?.description} cols={30} rows={5} maxLength={200} 
                    className="border border-stone-300 p-5 rounded-xl outline-0 resize-none" 
                />
            </div>
            <ErrorMessage errorMessage={errorMessage} />
            <div className="mt-30 flex items-center justify-between gap-10 *:w-full">
                <div onClick={handleCancelModal}><LinearGradient outline>Cancel</LinearGradient></div>
                <div onClick={handleConfirmVoid}><LinearGradient><div className="font-semibold whitespace-nowrap">Confirm Void</div></LinearGradient></div>
            </div>
        </div>
    )
}