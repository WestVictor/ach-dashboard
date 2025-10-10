"use client"
import ErrorMessage from "@/components/error-message";
import LinearGradient from "@/components/linear-gradient";
import PaymentSuccessNotification from "@/components/payment-success-notification";
import ToastNotification from "@/components/toast-notification";
import { initialBankAccountDetails, paymentContextUse } from "@/context/PaymentContext";
import { getUser } from "@/context/UserContext";
import { formatCurrency } from "@/utils/helpers";
import { dashboardRoute } from "@/utils/routeMap";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import Oval from "react-loading-icons/dist/esm/components/oval";

export default function PaymentSummary(){
    const router = useRouter()

    const [ isLoading, setIsLoading ] = useState(false)
    const [ editButtonDisabled, setEditButtonDisabled ] = useState(false)
    const [ notificationShow, setNotificationShow ] = useState({ display: false, status: "" })
    const [ paymentComplete, setPaymentComplete ] = useState(false)
    const [ errorMessage, setErrorMessage ] = useState("")

    const { bankAccountDetails, paymentDetails, customerDetails, setComponentPage, setComponentIsComplete, setCustomerDetails, setPaymentDetails, setBankAccountDetails } = paymentContextUse()
    const { fetchUserData } = getUser()

    const handleEditDetails = () => {
        editButtonDisabled ? null : setComponentPage(0)
    }

    const handleConfirmPayment = async () => {
        setIsLoading(true)
        setEditButtonDisabled(true)

        try {
            const res = await fetch("/api/payments/make-payment", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ bankAccountDetails, paymentDetails, customerDetails })
            })

            if(res.ok){
                setIsLoading(false)
                setNotificationShow({ display: true, status: "Success" });
                setPaymentComplete(true)
                
                setTimeout(() => {
                    setTimeout(() => {
                        setNotificationShow({ display: false, status: "" });
                    }, 7000);

                    setComponentPage(0)
                    setComponentIsComplete({ first: false, second: false, third: false, fourth: false })
                    setCustomerDetails({ name: "", email: "", mobileNumber: "" }) 
                    setPaymentDetails({ amount: "", description: "" }) 
                    setBankAccountDetails(initialBankAccountDetails)
                    router.push(dashboardRoute)    
                    fetchUserData()                
                }, 2000)
            } else {
                const data = await res.json()
                setErrorMessage(data.message)
            }
        } catch (error) {
            console.log(error)
        } finally {
            setIsLoading(false)
            setEditButtonDisabled(false)
        }
    }

    return(
        paymentComplete ?
            <div className="md:w-[250%] flex justify-center">
                <div className="flex flex-col items-center text-center space-y-5 w-2/3">
                    <span><svg width="25" height="25" viewBox="0 0 53 53" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="26.4987" cy="26.5001" r="25.5968" fill="url(#paint0_linear_6057_932)"/><path d="M38.7793 18.0479L22.9107 33.9164L15.6978 26.7034" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><defs><linearGradient id="paint0_linear_6057_932" x1="4.23807" y1="85.9213" x2="95.9479" y2="75.8243" gradientUnits="userSpaceOnUse"><stop stopColor="#009689"/><stop offset="1" stopColor="#05DF72"/></linearGradient></defs></svg></span>

                    <h2 className="text-2xl font-bold">Payment Successful</h2>
                    <p className="text-sm">Redirecting to dashboard</p>
                </div>            
            </div>
        : <div className="md:w-[150%] relative">
            <div className="bg-white p-5 rounded-md relative space-y-5">
                <h2 className="font-semibold w-full">Payment Summary</h2>

                <div className="md:space-y-10 *:flex *:flex-col md:*:flex-row *:justify-between *:items-start md:*:items-center *:gap-3 md:*:gap-0">
                    <div className="md:*:border md:*:border-stone-300 md:*:py-5 md:*:px-3 md:*:w-64 md:*:space-y-3 md:*:rounded-md">
                        <div>
                            <p className="text-xs md:text-md">Amount</p>
                            <p className="font-semibold md:text-xl">{formatCurrency(paymentDetails.amount)}</p>
                        </div>
                        <div>
                            <p className="text-xs md:text-md">Bank</p>
                            <p className="font-semibold md:text-xl">{bankAccountDetails.bankName}</p>
                        </div>
                    </div>
                    <div className="mt-3 md:mt-0 md:*:border md:*:border-stone-300 md:*:py-5 md:*:px-3 md:*:w-64 md:*:space-y-3 md:*:rounded-md">
                        <div>
                            <p className="text-xs md:text-md">Customer</p>
                            <p className="font-semibold md:text-xl">{bankAccountDetails.accountName}</p>
                        </div>
                        <div>
                            <p className="text-xs md:text-md">Processing Time</p>
                            <p className="font-semibold md:text-xl">Standard (3-5 Days)</p>
                        </div>
                    </div>                
                </div>
                <div className="absolute top-0 right-0"><Image src="/logo-fade.png" alt="Logo" width={50} height={50}/></div>
                <ErrorMessage errorMessage={errorMessage} />
            </div>
            <div className="flex gap-3 justify-end my-5">
                <div onClick={handleEditDetails} className="disabled"><LinearGradient outline>Edit Details</LinearGradient></div>
                <div onClick={handleConfirmPayment} className="w-48"><LinearGradient className="gap-3">{isLoading ? <Oval height={20} width={20} speed={.5} /> : <div className="flex items-center gap-3"><p>Confirm Payment</p><FaArrowRight className=""/></div>}</LinearGradient></div> 
            </div>     
            { notificationShow.display && <div>
                { notificationShow.status === "Success" && 
                    <ToastNotification value={<PaymentSuccessNotification amount={paymentDetails.amount} name={customerDetails.name} className="absolute -top-40 -right-90" />}
                    />
                }    
            </div>}        
        </div>
    )
}