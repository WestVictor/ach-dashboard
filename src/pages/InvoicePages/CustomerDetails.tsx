"use client"
import { Customer } from "@/app/api/transactions/customers/all-fields/route"
import Input from "@/components/input"
import LinearGradient from "@/components/linear-gradient"
import { invoiceContextUse } from "@/context/InvoiceContext"
import { emailRegex, themeColour } from "@/utils/data"
import { useEffect, useState } from "react"
import { FaChevronDown, FaChevronUp, FaArrowRight } from "react-icons/fa"
import { Invoice } from "./interface/invoice-interface"
import ResetContinueButton from "@/components/reset-continue-buttons"
import ErrorMessage from "@/components/error-message"

export default function CustomerDetails() {
    const [ customersData, setCustomersData ] = useState<Customer[]>() // From DB
    const [ customerInputClick, setCustomerInputClick ] = useState(false)
    const [ errorMessage, setErrorMessage ] = useState("")

    const { customerDetails, setCustomerDetails, setComponentPage, setComponentIsComplete, invoiceData, setInvoiceData } = invoiceContextUse()

    const fetchCustomers = async () => {
        try {
            const res = await fetch("/api/transactions/customers/all-fields")
            const data = await res.json()
            
            if (res.ok){
                setCustomersData(data.customers)
            }
        } catch (error) {
            console.log(error)   
        }
    }

    useEffect(() => {
        fetchCustomers()
    }, [])

    const handleSelectCustomer = (customer: Customer) => {
        setCustomerInputClick(false)
        // setCustomerDetails({ name: customer.name, email: customer.email })
        setInvoiceData((prev: Invoice) => ({...prev, nameOfCustomer: customer.name, email: customer.email}))
    }

    useEffect(() => {
        if (!emailRegex.test(customerDetails.email) && customerDetails.email !== ""){
            setErrorMessage("Input a valid email")
        }
        else {
            setErrorMessage("")
        }
    }, [customerDetails.email])

    const handleContinueButton = () => {
        if (invoiceData?.email === "" || !emailRegex.test(invoiceData?.email)){
            setErrorMessage("All fields must be completed before proceeding")
        } else {
            setErrorMessage("")
            setComponentPage(1)
            setComponentIsComplete((prev: any) => ({...prev, first: true}))
        }
    }
    return(
        <div className="mb-20">
            <div className="bg-white p-5 rounded-md">
                <h2 className="font-semibold w-full">Customer Details</h2>
                <div className={`space-y-4 mt-3`}>
                    <div className="space-y-2">
                        <p className=" text-stone-400 text-xs">Select Customer</p>
                        <div className="border p-2 border-stone-300 z-10 bg-white text-black rounded-lg">
                            <div className="flex items-center justify-between w-full cursor-pointer px-2" onClick={() => setCustomerInputClick(prev => !prev)}>
                                <p>{invoiceData?.nameOfCustomer ? invoiceData?.nameOfCustomer : 'Select Customer'}</p>
                                {customerInputClick ? <FaChevronUp /> : <FaChevronDown />}
                            </div>
                            {customerInputClick && <hr className="mt-2 border-stone-300 w-[100%]"/>}
                            {customerInputClick &&
                                <div className="*:even:bg-stone-100">
                                    {customersData?.map((item: any) => {
                                        return <div onClick={() => handleSelectCustomer(item)} className={`p-2 hover:text-[${themeColour}] cursor-pointer`}>{item.name}</div>
                                    })}
                                    {!customersData && <div className="py-3 flex justify-center items-center">No customer data available</div>}
                                </div>
                            }
                        </div>                            
                    </div>
                    <Input label="Customer Email" placeholder="Email (Auto Filled if Selected)" labelClassName="text-xs text-stone-400" space className="placeholder:text-black" onChange={(e) => {
                        // setCustomerDetails((prev: any) => ({...prev, email: e.target.value}));
                        setInvoiceData((prev: Invoice) => ({...prev, email: e.target.value}))
                    }} value={invoiceData?.email} />    
                    <Input 
                        label="Billing Address (Optional)" placeholder="Enter Address" labelClassName="text-xs text-stone-400" space className="placeholder:text-black" 
                        onChange={(e) => {
                            // setCustomerDetails((prev: any) => ({...prev, address: e.target.value}));
                            setInvoiceData((prev: Invoice) => ({...prev, billingAddress: e.target.value}))
                        }} value={invoiceData?.billingAddress} />   
                    <ErrorMessage errorMessage={errorMessage} />
                </div>
            </div>
            <ResetContinueButton handleResetForm={() => setCustomerDetails({ name: "", email: "", address: ""})} handleContinueButton={handleContinueButton} />    
        </div>
    )
}