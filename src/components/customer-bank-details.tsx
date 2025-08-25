"use client"
import { Customer } from "@/pages/CustomerPages/interface/customer-interface";
import TitleInputBox from "./title-input-box";
import { formatDate } from "@/utils/helpers";
import { FaCheckCircle } from "react-icons/fa";
import { themeColour } from "@/utils/data";
import { useEffect, useState } from "react";
import Oval from "react-loading-icons/dist/esm/components/oval";
import { customerContextUse } from "@/context/CustomerContext";
import ToastNotification from "./toast-notification";
import TransactionNotification from "./transaction-notification";
import { FaCircleXmark } from "react-icons/fa6";
import PossibleReasons from "./possible-reasons";

export default function CustomerBankDetails(props: Customer){
    const { customerNotification, setCustomerNotification, setTrackActivity } = customerContextUse()
    const [ isLoading, setIsLoading ] = useState(false)
    const [ verificationFail, setVerificationFail ] = useState(false)
    const [ customerDetails, setCustomerDetails ] = useState<Customer>(props)

    useEffect(() => {
        setCustomerNotification((prev: any) => ({ ...prev, show: false}))
    }, [])
    
    const handleValidateAccount = async () => {
        try {
            setIsLoading(true)
            const res = await fetch("/api/transactions/customers/verify", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(props)
            })
            if (res.ok){
                setCustomerNotification({ show: true, id: Math.random(), action: "validate" })
                setVerificationFail(false)
                setCustomerDetails((prev) => ({ ...prev, verificationStatus: "validated", verificationDate: new Date() }))
                setTrackActivity({email: props.email, activity: 'Account verified'})
            } else {
                setCustomerNotification({ show: true, id: Math.random(), action: "validate-fail" })
                setVerificationFail(true)
                setCustomerDetails((prev) => ({ ...prev, verificationStatus: "failed" }))
                setTrackActivity({email: props.email, activity: 'Account verification fail'})
            }
            setIsLoading(false)
        } catch (error) {
            setIsLoading(false)
            console.log(error)
        }
    }

    return <div className="space-y-5 mt-5">
        <TitleInputBox title="Bank Name" input={customerDetails.bankName} />
        <TitleInputBox title="Account Number" input={customerDetails.accountNumber} />
        <TitleInputBox title="Routing Number" input={customerDetails.routingNumber} />
        <TitleInputBox title="Account Type" input={customerDetails.accountType} />
        <TitleInputBox title="Status" input={
            !isLoading ? (customerDetails.verificationStatus == "validated" ? 
            <div style={{color: themeColour}} className="flex items-center gap-1"><FaCheckCircle className="text-lg" /><p>Verified</p></div>:
            <div style={{color: "#D92D20"}} className="flex items-center gap-1"><FaCircleXmark className="text-lg" /><p>Not Verified</p></div>)
            : (<div style={{color: themeColour}} className="flex items-center gap-1"><Oval height={20} width={20} speed={.5} stroke="#009689" /><p>Verifying</p></div>)
        } />

        <div>Validated on {formatDate(customerDetails?.verificationDate, true)}. <span onClick={handleValidateAccount} style={{color: themeColour}} className="cursor-pointer ml-3 font-semibold">{!verificationFail && (isLoading ? "Checking...":"Revalidate Account")}{verificationFail && "Retry"}</span></div>
        { verificationFail && <PossibleReasons />}
        {(customerNotification?.show && customerNotification?.action === "validate") && (
            <div key={customerNotification?.id}>
                <ToastNotification value={<div><TransactionNotification title="Validated" desc="Bank account successfully Validated" /></div> } />
            </div>
        )}
        {(customerNotification?.show && customerNotification?.action === "validate-fail") && (
            <div key={customerNotification?.id}>
                <ToastNotification value={<div><TransactionNotification failed title="Validation Failed" desc="Bank Validation Failed" /></div> } />
            </div>
        )}
    </div>
}