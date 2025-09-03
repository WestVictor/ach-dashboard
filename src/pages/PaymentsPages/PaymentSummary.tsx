"use client"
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
            <div className="w-[250%] flex justify-center">
                <div className="flex flex-col items-center text-center space-y-5 w-2/3">
                    <span><svg width="25" height="25" viewBox="0 0 53 53" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="26.4987" cy="26.5001" r="25.5968" fill="url(#paint0_linear_6057_932)"/><path d="M38.7793 18.0479L22.9107 33.9164L15.6978 26.7034" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><defs><linearGradient id="paint0_linear_6057_932" x1="4.23807" y1="85.9213" x2="95.9479" y2="75.8243" gradientUnits="userSpaceOnUse"><stop stop-color="#009689"/><stop offset="1" stop-color="#05DF72"/></linearGradient></defs></svg></span>

                    <h2 className="text-2xl font-bold">Payment Successful</h2>
                    <p className="text-sm">Redirecting to dashboard</p>
                </div>            
            </div>
        : <div className="w-[150%] relative">
            <div className="bg-white p-5 rounded-md relative space-y-5">
                <h2 className="font-semibold w-full">Payment Summary</h2>

                <div className="space-y-10  *:flex *:justify-between *:items-center">
                    <div className="*:border *:border-stone-300 *:py-5 *:px-3 *:w-64 *:space-y-3 *:rounded-md">
                        <div>
                            <p>Amount</p>
                            <p className="font-semibold text-xl">{formatCurrency(paymentDetails.amount)}</p>
                        </div>
                        <div>
                            <p>Bank</p>
                            <p className="font-semibold text-xl">{bankAccountDetails.bankName}</p>
                        </div>
                    </div>
                    <div className="*:border *:border-stone-300 *:py-5 *:px-3 *:w-64 *:space-y-3 *:rounded-md">
                        <div>
                            <p>Customer</p>
                            <p className="font-semibold text-xl">{bankAccountDetails.accountName}</p>
                        </div>
                        <div>
                            <p>Processing Time</p>
                            <p className="font-semibold text-xl">Standard (3-5 Days)</p>
                        </div>
                    </div>                
                </div>
                <div className="absolute top-0 right-0"><Image src="/logo-fade.png" alt="Logo" width={50} height={50}/></div>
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