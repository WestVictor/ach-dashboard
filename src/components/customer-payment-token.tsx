"use client"
import { PaymentToken } from "@/pages/CustomerPages/interface/customer-interface";
import { useState } from "react";
import TitleInputBox from "./title-input-box";
import { formatDate, maskAccountInfo } from "@/utils/helpers";
import { customerContextUse } from "@/context/CustomerContext";
import LinearGradient from "./linear-gradient";
import { themeColour } from "@/utils/data";
import Oval from "react-loading-icons/dist/esm/components/oval";
import ErrorMessage from "./error-message";

export default function CustomerPaymentToken({ email, paymentTokens }:{email: string, paymentTokens: PaymentToken}){
    const { setPaymentTokens, setTrackActivity } = customerContextUse()

    const [ isLoading, setIsLoading ] = useState(false)
    const [ errorMessage, setErrorMessage ] = useState("")

    const handleRegenerateToken = async () => {
        setIsLoading(true)
        try {
            const res = await fetch(`/api/transactions/customers/token`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(email)
            })

            if (res.ok){
                const data = await res.json()
                setPaymentTokens(data.token)
                setErrorMessage("")
                setTrackActivity({email, activity: 'Token Generated'})
            } else {
                setErrorMessage("There was an error")
                setTrackActivity({email, activity: 'Token Generation Fail'})
            }
            setIsLoading(false)
        } catch (error) {
            console.log(error)
            setErrorMessage("There was an error")
            setIsLoading(false)
        }
    }

    return <div className="space-y-5 mt-5 h-screen">
            <TitleInputBox title="Last Used" input={formatDate(paymentTokens?.lastUsed ?? "", true)} />
            <TitleInputBox title="Status" input={<div style={{ color: paymentTokens?.status == "active" ? themeColour : "#D92D20"}}>{paymentTokens?.status}</div>} />
            <TitleInputBox title="Token ID" input={maskAccountInfo(paymentTokens?.tokenID ?? "")} />
            
            <ErrorMessage errorMessage={errorMessage}/>
            <div className="mt-30 flex items-center justify-end gap-10 *:w-52">
\                <div onClick={handleRegenerateToken}><LinearGradient><div className="font-semibold whitespace-nowrap">{isLoading ? <Oval height={20} width={20} speed={.5} /> : "Regenerate Token"}</div></LinearGradient></div>
            </div>
        </div>
}