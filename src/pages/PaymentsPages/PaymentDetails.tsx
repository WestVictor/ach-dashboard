"use client"
import ErrorMessage from "@/components/error-message"
import Input from "@/components/input"
import LinearGradient from "@/components/linear-gradient"
import ResetContinueButton from "@/components/reset-continue-buttons"
import { paymentContextUse } from "@/context/PaymentContext"
import { amountRegex } from "@/utils/data"
import { useEffect, useState } from "react"
import { FaArrowRight, FaDollarSign } from "react-icons/fa"

export default function PaymentDetails() {
    const [ errorMessage, setErrorMessage ] = useState("")
    
    const { paymentDetails, setPaymentDetails, setComponentPage, setComponentIsComplete } = paymentContextUse()

    const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const rawValue = e.target.value.replace(/,/g, "")
        setPaymentDetails((prev: any) => ({...prev, amount: rawValue}))
    }
    
    useEffect(() => {
        if (!amountRegex.test(paymentDetails.amount) && paymentDetails.amount !== ""){
            setErrorMessage("Must be a valid amount")
        } else {
            setErrorMessage("")
        }
    }, [paymentDetails.amount])

    const handleContinueButton = () => {
        if (paymentDetails.amount === "" || !amountRegex.test(paymentDetails.amount)){
            setErrorMessage("All fields must be completed before proceeding")
        } else {
            setComponentPage(2)
            setComponentIsComplete((prev: any) => ({...prev, second: true}))
        }
    }

    return(
        <div className="mb-20">
            <div className="bg-white p-5 rounded-md">
                <h2 className="font-semibold w-full">Payment Details</h2>
                <div className={`space-y-2 mt-3`}>
                    <Input icon={<FaDollarSign />} label="Payment Amount" placeholder="Enter Amount" labelClassName="text-xs text-stone-400" space className="placeholder:text-black" onChange={handleAmountChange} value={Number(paymentDetails.amount).toLocaleString()} />    
                    <div className="space-y-2">
                        <p className="text-xs text-stone-400">Description</p>
                        <div className={`border border-stone-300 px-2 z-10 rounded-lg`}>
                            <textarea name="description" rows={4} maxLength={150} style={{ resize: "none"}} className="border-0 p-2 outline-0 w-full" onChange={(e) => setPaymentDetails((prev: any) => ({...prev, description: e.target.value}))} value={paymentDetails.description}></textarea>
                        </div>           
                    </div> 
                    <ErrorMessage errorMessage={errorMessage} />
                </div>
            </div>
            <ResetContinueButton handlePreviousButton={() => setComponentPage(0)} handleResetFormButton={() => setPaymentDetails({ amount: "", description: "" })} handleContinueButton={handleContinueButton}/>   
        </div>

    )
}