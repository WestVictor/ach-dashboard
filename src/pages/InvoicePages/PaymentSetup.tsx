"use client"
import { useEffect, useState } from "react"
import { FaArrowLeft, FaArrowRight, FaChevronDown, FaChevronUp } from "react-icons/fa"
import { billingCycleOptions, Invoice, paymentMethodOptions } from "./interface/invoice-interface"
import { themeColour } from "@/utils/data"
import { invoiceContextUse } from "@/context/InvoiceContext"
import SwitchButton from "@/components/switch"
import LinearGradient from "@/components/linear-gradient"
import { setCache } from "@/utils/cache"
import Oval from "react-loading-icons/dist/esm/components/oval"
import PaymentSuccessNotification from "@/components/payment-success-notification"
import { useRouter } from "next/navigation"
import { invoicePageRoute } from "@/utils/routeMap"
import ToastNotification from "@/components/toast-notification"
import ErrorMessage from "@/components/error-message"
import { formatDateForInput } from "@/utils/helpers"
import { useAuth } from "@/context/AuthContext"

export default function PaymentSetup({ invoice }: { invoice?: Invoice}){
    const router = useRouter()

    const { isMobile } = useAuth()
    const [ fieldIsClicked, setFieldIsClicked ] = useState({ payment: false, billing: false })
    const [ isLoading, setIsLoading ] = useState(false)
    const [ notificationShow, setNotificationShow ] = useState({ display: false, status: "" })
    const [ invoiceIsCreated, setInvoiceIsCreated ] = useState(false)
    const [ errorMessage, setErrorMessage ] = useState("")

    const { invoiceData, setInvoiceData, setComponentPage, setComponentIsComplete, setExistingInvoiceNumbers, setLineItemsData } = invoiceContextUse()

    useEffect(() => {
        if(invoice){
            setInvoiceData((prev: Invoice) => ({ ...prev, nameOfCustomer: invoice.nameOfCustomer, customerEmail: invoice.customerEmail, billingAddress: invoice.billingAddress }))
        }
    }, [])

    useEffect(() => {
        setInvoiceData((prev: Invoice) => ({ ...prev, enableRecurringPayment: invoiceData?.enableRecurringPayment ?? true, enableAutoPay: invoiceData?.enableAutoPay ?? true }))
    }, [])

    const handleBillingCycleToggle = () => {
        if(invoiceData?.enableRecurringPayment){
            setFieldIsClicked(prev => ({ ...prev, billing: !prev.billing }))
        }
    }

    const handleSaveToDraft = () => {
        setCache("invoice-data", invoiceData, 1440)
    }

    useEffect(() => {
        if (!invoiceData?.enableRecurringPayment){
            setInvoiceData((prev: Invoice) => ({ ...prev, firstBillingDate: formatDateForInput(invoiceData?.dueDate)}))
        }
    }, [invoiceData?.enableRecurringPayment])

    const handleContinueButton = () => {
        const inputIsValid = invoiceData?.paymentMethod == null || 
            (invoiceData?.enableRecurringPayment && invoiceData?.billingCycle == null) ||
            (invoiceData?.enableAutoPay && invoiceData?.firstBillingDate == null)

        if (inputIsValid){
            setErrorMessage("All fields must be completed before proceeding")
            return false
        } else {
            setErrorMessage("")
            return true
        }
    }

    const handleSendInvoice = async () => {
        if (handleContinueButton()){
            setIsLoading(true)

            try {
                const res = await fetch("/api/invoice/create-invoice", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(invoiceData)
                })

                if (res.ok){
                    setNotificationShow({ display: true, status: "Success" });
                    setInvoiceIsCreated(true)

                    setTimeout(() => {
                        setTimeout(() => {
                            setNotificationShow({ display: false, status: "" });
                        }, 7000);
                        setComponentPage(0)
                        setComponentIsComplete({ first: false, second: false, third: false })
                        setInvoiceData(null)
                        setExistingInvoiceNumbers(null)
                        setLineItemsData(null)

                        router.push(invoicePageRoute)                        
                    }, 3000)
                }
            } catch (error) {
                console.log(error)
            } finally {
                setIsLoading(false)
            }
        }
    }

    return(
        invoiceIsCreated ? 
        <div className="md:w-[250%] flex justify-center">
            <div className="flex flex-col items-center text-center space-y-5 w-2/3">
                <span><svg width="25" height="25" viewBox="0 0 53 53" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="26.4987" cy="26.5001" r="25.5968" fill="url(#paint0_linear_6057_932)"/><path d="M38.7793 18.0479L22.9107 33.9164L15.6978 26.7034" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><defs><linearGradient id="paint0_linear_6057_932" x1="4.23807" y1="85.9213" x2="95.9479" y2="75.8243" gradientUnits="userSpaceOnUse"><stop stopColor="#009689"/><stop offset="1" stopColor="#05DF72"/></linearGradient></defs></svg></span>

                <h2 className="text-2xl font-bold">Invoice Successfully Created</h2>
                <p className="text-sm">Redirecting to dashboard</p>
            </div>            
        </div>
        :
        <div className="mb-20 md:w-[120%]">
            <div className="bg-white p-5 rounded-md">
                <h2 className="font-semibold w-full">Payment & Recurring</h2>
                <div className="space-y-4 mt-3">
                    <div className="space-y-2">
                        <p className="text-stone-400 text-xs">Payment Method</p>
                        <div className="border p-2 border-stone-300 z-10 bg-white text-black rounded-lg">
                            <div className="flex items-center justify-between w-full cursor-pointer px-2" onClick={() => setFieldIsClicked(prev => ({ ...prev, payment: !prev.payment }))}>
                                <p>{invoiceData?.paymentMethod || 'Select Payment Method'}</p>
                                {fieldIsClicked.payment ? <FaChevronUp /> : <FaChevronDown />}
                            </div>
                            {fieldIsClicked.payment && <hr className="mt-2 border-stone-300 w-[100%]"/>}
                            {fieldIsClicked.payment &&
                                <div className="*:even:bg-stone-100">
                                    {paymentMethodOptions.map((item, index) => {
                                        return <div key={index}
                                                    onClick={() => {
                                                        setInvoiceData((prev: Invoice) => ({ ...prev, paymentMethod: item }));
                                                        setFieldIsClicked(prev => ({ ...prev, payment: false }))
                                                    }} 
                                                    className={`p-2 hover:text-[${themeColour}] cursor-pointer`}>
                                                        {item}
                                                </div>
                                    })}
                                </div>
                            }
                        </div>                              
                    </div>
                    <div className="bg-stone-50 rounded-lg flex items-center justify-between p-3">
                        <p>Enable Recurring Payment</p>
                        <div 
                            onClick={() => setInvoiceData((prev: Invoice) => ({ ...prev, enableRecurringPayment: !prev.enableRecurringPayment }))}>
                            <SwitchButton checked={invoiceData?.enableRecurringPayment} />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <p className="text-stone-400 text-xs">Billing Cycle</p>
                        <div style={{ color: invoiceData?.enableRecurringPayment ? "black" : "#d6d3d1"}} className="border border-stone-300 p-2 z-10 bg-white rounded-lg">
                            <div className="flex items-center justify-between w-full cursor-pointer px-2" onClick={handleBillingCycleToggle}>
                                <p>{invoiceData?.billingCycle || 'Select Billing Cycle'}</p>
                                {fieldIsClicked.billing ? <FaChevronUp /> : <FaChevronDown />}
                            </div>
                            {fieldIsClicked.billing && <hr className="mt-2 border-stone-300 w-[100%]"/>}
                            {fieldIsClicked.billing &&
                                <div className="*:even:bg-stone-100">
                                    {billingCycleOptions.map((item, index) => {
                                        return <div key={index}
                                                    onClick={() => {
                                                        setInvoiceData((prev: Invoice) => ({ ...prev, billingCycle: item }));
                                                        setFieldIsClicked(prev => ({ ...prev, billing: false }))
                                                    }} 
                                                    className={`p-2 hover:text-[${themeColour}] cursor-pointer`}>
                                                        {item}
                                                </div>
                                    })}
                                </div>
                            }
                        </div>                              
                    </div>
                    <div className="bg-stone-50 rounded-lg flex items-center justify-between p-3">
                        <div className="space-y-2">
                            <p>Enable Auto Pay</p>
                            <p className="font-light text-xs">Auto-charge customer on due date</p>
                        </div>
                        <div 
                            onClick={() => setInvoiceData((prev: Invoice) => ({ ...prev, enableAutoPay: !prev.enableAutoPay }))}>
                            <SwitchButton checked={invoiceData?.enableAutoPay} />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <p className="text-stone-400 text-xs">First Payment Date</p>
                        <div style={{ color: "black" }} className={`flex items-center border border-stone-300 px-2 z-10 bg-white rounded-lg gap-2`}>
                            <input value={invoiceData?.firstBillingDate ? formatDateForInput(invoiceData?.firstBillingDate) : ""} onChange={(e) => setInvoiceData((prev: Invoice) => ({...prev, firstBillingDate: e.target.value}))} className={`border-0 p-2 outline-0 w-full`} type="date" placeholder="MM/DD/YYYY"  />
                        </div>           
                    </div>
                </div>                
                <ErrorMessage errorMessage={errorMessage} />
            </div>
            <div className="flex gap-3 justify-end mt-5">
                <div onClick={handleSaveToDraft}><LinearGradient outline>Save {!isMobile && "as Draft"}</LinearGradient></div>
                <div onClick={handleSendInvoice}><LinearGradient>{isLoading ? <Oval height={20} width={20} speed={.5} /> : <div className="flex items-center gap-2"><p>Send Invoice</p><FaArrowRight/></div>}</LinearGradient></div>
            </div> 
            { notificationShow.display && <div>
                { notificationShow.status == "Success" && <ToastNotification 
                    value={<PaymentSuccessNotification invoice />} 
                />}   
            </div> }   
        </div>
    )
}