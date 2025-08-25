"use client"
import DashboardFrame from "@/components/dashboard-frame";
import { Customer } from "./interface/customer-interface";
import { customerPageRoute } from "@/utils/routeMap";
import { FaChevronLeft } from "react-icons/fa";
import { redirect, useRouter } from "next/navigation";
import Input from "@/components/input";
import { useEffect, useState } from "react";
import LinearGradient from "@/components/linear-gradient";
import { emailRegex, mobileNumberRegex, accountNumberRegex } from "@/utils/data";
import ErrorMessage from "@/components/error-message";
import Oval from "react-loading-icons/dist/esm/components/oval";
import { customerContextUse } from "@/context/CustomerContext";
import { formatDate } from "@/utils/helpers";

export default function EditCustomerDetails(props: Customer){
    const router = useRouter()
    const { setCustomerNotification, setTrackActivity } = customerContextUse()

    const [ customerDetailEdit, setCustomerDetailEdit ] = useState({
        name: props.name,
        email: props.email,
        mobileNumber: props.mobileNumber,
        bankAccount: props.accountNumber
    })
    const [ errorMessage, setErrorMessage ] = useState("")
    const [ isLoading, setIsLoading ] = useState(false)

    useEffect(() => {
        if (!emailRegex.test(customerDetailEdit.email) && customerDetailEdit.email !== ""){
            setErrorMessage("Input a valid email")
        } 
        else if (!mobileNumberRegex.test(customerDetailEdit.mobileNumber) && customerDetailEdit.mobileNumber !== ""){
            setErrorMessage("Must be a valid mobile number")
        } 
        else if (!accountNumberRegex.test(customerDetailEdit.bankAccount) && customerDetailEdit.bankAccount !== ""){
            setErrorMessage("Must be a valid account number")
        } 
        else {
            setErrorMessage("")
        }
    }, [customerDetailEdit.email, customerDetailEdit.mobileNumber, customerDetailEdit.bankAccount])

    const clearEditCustomerDetail = { name: "", email: "", mobileNumber: "", bankAccount: ""}
    const handleContinueButton = () => {
        if (customerDetailEdit.name === "" || customerDetailEdit.email === "" || customerDetailEdit.mobileNumber === "" || customerDetailEdit.bankAccount === "" || !emailRegex.test(customerDetailEdit.email) || !mobileNumberRegex.test(customerDetailEdit.mobileNumber) || !accountNumberRegex.test(customerDetailEdit.bankAccount)){
            setErrorMessage("All fields must be completed before proceeding")
        } else {
            handleEditCustomerDetails()
        }
    }

    const handleEditCustomerDetails = async () => {
        setIsLoading(true)
        try {
            const data = { ...customerDetailEdit, previousEmail: props.email }

            const res = await fetch("/api/transactions/customers", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            })

            if (res.ok){
                router.push(customerPageRoute) 
                setCustomerNotification({ show: true, id: data.email, action: "edit" })
                setTrackActivity({ email: props.email, activity: 'Customer Details edited' })
            } else {
                setErrorMessage("There was an error. Try again later.")
                setTrackActivity({ email: props.email, activity: "Customer edit failed" })
            }
            setIsLoading(false)
        } catch (error) {
            console.log(error)
            setIsLoading(false)
        }
    }

    return <DashboardFrame routeMap={[{ name: "Customer Management", path: customerPageRoute }, 
                                        { name: "Edit Customer Details", path: "" }]}>
            <div className="mt-10 space-y-5">
                <div className="text-xl flex items-center gap-2">
                    <div onClick={() => redirect(customerPageRoute)} className="bg-white p-3 flex items-center justify-center cursor-pointer hover:opacity-85"><FaChevronLeft /></div>
                    <h2 className="font-semibold text-2xl">Edit Customer Details</h2>
                </div>
                <div className="mb-20 w-96">
                    <div className="bg-white p-5 rounded-lg space-y-5">
                        <h2 className="font-semibold w-full">Edit details for <span className="capitalize">{props.name}</span></h2>
                        <div className={`space-y-2 mt-3`}>
                            <Input label="Full Name" value={customerDetailEdit.name} onChange={(e) => setCustomerDetailEdit(prev => ({...prev, name: e.target.value}))} labelClassName="text-xs text-stone-400" space className="placeholder:text-black" placeholder=""/> 
                            <Input label="Email" value={customerDetailEdit.email} onChange={(e) => setCustomerDetailEdit(prev => ({...prev, email: e.target.value}))} labelClassName="text-xs text-stone-400" space className="placeholder:text-black" placeholder=""/> 
                            <Input label="Phone Number" value={customerDetailEdit.mobileNumber} onChange={(e) => setCustomerDetailEdit(prev => ({...prev, mobileNumber: e.target.value}))} labelClassName="text-xs text-stone-400" space className="placeholder:text-black" placeholder=""/> 
                            <Input label="Bank Account" value={customerDetailEdit.bankAccount} onChange={(e) => setCustomerDetailEdit(prev => ({...prev, bankAccount: e.target.value}))} labelClassName="text-xs text-stone-400" space className="placeholder:text-black" placeholder=""/> 
                        </div>                   
                        <ErrorMessage errorMessage={errorMessage} />     
                    </div>
                    <div className="bg-transparent flex items-center gap-5 justify-end mt-5 *:w-32 *:whitespace-nowrap">
                        <div onClick={() => setCustomerDetailEdit(clearEditCustomerDetail)}><LinearGradient outline>Clear All</LinearGradient></div>
                        <div className="font-semibold" onClick={handleContinueButton}><LinearGradient>{isLoading ? <Oval height={20} width={20} speed={.5} /> : "Save Changes"}</LinearGradient></div>
                    </div>
                </div>                
            </div>
    </DashboardFrame>
}