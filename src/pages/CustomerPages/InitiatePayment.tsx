"use client"
import DashboardFrame from "@/components/dashboard-frame";
import { Customer } from "./interface/customer-interface";
import { customerPageRoute } from "@/utils/routeMap";
import { FaChevronLeft } from "react-icons/fa";
import { redirect } from "next/navigation";
import { useEffect, useState } from "react";
import LinearGradient from "@/components/linear-gradient";
import ErrorMessage from "@/components/error-message";
import Oval from "react-loading-icons/dist/esm/components/oval";
import { customerContextUse } from "@/context/CustomerContext";
import { BsArrowRight } from "react-icons/bs";
import { amountRegex } from "@/utils/data";
import CustomerInitiatePaymentFirst from "@/components/customer-initiate-payment-first";
import CustomerInitiatePaymentSecond from "@/components/customer-initiate-payment-second";
import { paymentContextUse } from "@/context/PaymentContext";
import { useRouter } from "next/navigation";

export default function InitiatePayment(props: Customer){
    const router = useRouter()

    const { paymentDetails, setPaymentDetails, initiatePaymentComponent, setInitiatePaymentComponent, setCustomerNotification } = customerContextUse()
    const { bankAccountDetails, paymentDetails: paymentDetailsDisplay, customerDetails, setCustomerDetails, setPaymentDetails: setPaymentDetailsDisplay, setBankAccountDetails } = paymentContextUse()
    
    const [ errorMessage, setErrorMessage ] = useState("")
    const [ isLoading, setIsLoading ] = useState(false)

    useEffect(() => {
        setInitiatePaymentComponent(0)
    }, [])

    useEffect(() => {
        if (!amountRegex.test(paymentDetails?.amount ?? "") || paymentDetails?.amount == "0"){
            setErrorMessage("Must be a valid amount")
        } else {
            setErrorMessage("")
        }
    }, [paymentDetails?.amount])

    const handleClearAll = () => {
        setPaymentDetails({ amount: "", paymentMethod: null, date: "" })
    }

    const handleGoBack = () => {
        setInitiatePaymentComponent(0)
        setCustomerDetails({ name: "", email: "", mobileNumber: "" })
        setPaymentDetails({ amount: 0, description: "" })
        setBankAccountDetails({ accountName: "", bankName: "", accountNumber: "", accountType: "", saveCustomer: true, confirmInput: true, routingNumber: "", paymentMethod: ""})
        redirect(customerPageRoute)
    }

    const handleGoBackButton = () => setInitiatePaymentComponent(0)

    const handleReviewButton = () => {
        setIsLoading(true)
        if (!amountRegex.test(paymentDetails?.amount ?? "") || paymentDetails?.amount == "" || !paymentDetails?.paymentMethod || !paymentDetails?.date){
            setErrorMessage("All fields must be completed before proceeding")
        } else {
            setErrorMessage("")
            setInitiatePaymentComponent(1)
        }
        setIsLoading(false)
    }

    const handleConfirmPayment = async () => {
        setIsLoading(true)
        setCustomerDetails({ name: props.name, email: props.email, mobileNumber: props.mobileNumber })
        setPaymentDetailsDisplay({ amount: paymentDetails?.amount, description: `Scheduled Date: ${paymentDetails?.date}. Payment method: ${paymentDetails?.paymentMethod}` })
        setBankAccountDetails({ accountName: props.name, bankName: props.bankName, accountNumber: props.accountNumber, accountType: props.accountType, saveCustomer: true, confirmInput: true, routingNumber: props.routingNumber, paymentMethod: props.paymentMethod})

        try {
            console.log({ customerDetails, paymentDetails, bankAccountDetails })
            const res = await fetch('/api/payments/make-payment', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ customerDetails, paymentDetails, bankAccountDetails })
            })

            if (res.ok){
                setCustomerNotification({ show: true, id: Math.random(), action: "initiate-payment"})
                setErrorMessage("")
                router.push(customerPageRoute)
            } else {
                setErrorMessage("There was an error")
            }
            setIsLoading(false)
        } catch (error) {
            console.log(error)
            setIsLoading(false)
        }
    }

    return <DashboardFrame routeMap={[{ name: "Customer Management", path: customerPageRoute }, 
                                        { name: "Initiate Payment", path: "" }]}>
            <div className="mt-10 space-y-5">
                <div className="text-xl flex items-center gap-2">
                    <div onClick={handleGoBack} className="bg-white p-3 flex items-center justify-center cursor-pointer hover:opacity-85"><FaChevronLeft /></div>
                    <h2 className="font-semibold text-2xl">{initiatePaymentComponent === 0 ? "Initiate Payment" : "Payment Review"}</h2>
                </div>
                <div className="mb-20 w-[35rem]">
                    <div className="bg-white p-5 rounded-lg space-y-5">
                        <h2 className="font-semibold w-full">New Payment for <span className="capitalize">{props.name}</span></h2>
                        { initiatePaymentComponent === 0 && <CustomerInitiatePaymentFirst /> }
                        { initiatePaymentComponent === 1 && <CustomerInitiatePaymentSecond {...props} />}
                        <ErrorMessage errorMessage={errorMessage} />     
                    </div>
                    <div className="bg-transparent flex items-center gap-5 justify-end mt-5 *:w-48 *:whitespace-nowrap">
                        <div onClick={initiatePaymentComponent === 0 ? handleClearAll : handleGoBackButton}><LinearGradient outline>{initiatePaymentComponent === 0 ? "Clear all" : "Go Back"}</LinearGradient></div>
                        <div className="font-semibold" onClick={initiatePaymentComponent === 0 ? handleReviewButton : handleConfirmPayment}><LinearGradient>{isLoading ? <Oval height={20} width={20} speed={.5} /> : <div className="flex items-center gap-2"><p>{initiatePaymentComponent === 0 ? "Review and Continue" : "Confirm Payment"}</p><BsArrowRight /></div>}</LinearGradient></div>
                    </div>
                </div>
            </div>   
    </DashboardFrame>
}