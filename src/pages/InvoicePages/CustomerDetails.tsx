"use client"
import { Customer } from "@/pages/CustomerPages/interface/customer-interface";
import Input from "@/components/input"
import { invoiceContextUse } from "@/context/InvoiceContext"
import { emailRegex, themeColour } from "@/utils/data"
import { useEffect, useState } from "react"
import { FaChevronDown, FaChevronUp } from "react-icons/fa"
import { Invoice } from "./interface/invoice-interface"
import ResetContinueButton from "@/components/reset-continue-buttons"
import ErrorMessage from "@/components/error-message"

export default function CustomerDetails({ invoice }: { invoice?: Invoice}) {
    const [ customersData, setCustomersData ] = useState<Customer[]>() 
    const [ customerInputClick, setCustomerInputClick ] = useState(false)
    const [ errorMessage, setErrorMessage ] = useState("")

    const { setCustomerDetails, setComponentPage, setComponentIsComplete, invoiceData, setInvoiceData } = invoiceContextUse()

    useEffect(() => {
        setComponentIsComplete((prev: any) => ({...prev, second: false, third: false}))
    }, [])

    useEffect(() => {
        if(invoice){
            setInvoiceData({...invoice})
        }
    }, [invoice])

    useEffect(() => {
        const fetchCustomers = async () => {
            try {
                const res = await fetch("/api/transactions/customers")
                const data = await res.json()
                
                if (res.ok){
                    setCustomersData(data.customers)
                }
            } catch (error) {
                console.log(error)   
            }
        }
        fetchCustomers()
    }, [])

    const handleSelectCustomer = (customer: Customer) => {
        setCustomerInputClick(false)
        setInvoiceData((prev: Invoice) => ({...prev, nameOfCustomer: customer.name, customerEmail: customer.email}))
    }

    useEffect(() => {
        !emailRegex.test(invoiceData?.customerEmail) ? setErrorMessage("Input a valid email") : setErrorMessage("")
    }, [invoiceData?.customerEmail])

    const handleContinueButton = () => {
        if (!emailRegex.test(invoiceData?.customerEmail) || invoiceData?.nameOfCustomer === ""){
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
                                <p>{'Select Customer'}</p>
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
                    <Input label="Customer Name" placeholder="Name of Customer (Auto Filled if Selected)" labelClassName="text-xs text-stone-400" space className="placeholder:text-black" onChange={(e) => {
                        setInvoiceData((prev: Invoice) => ({...prev, nameOfCustomer: e.target.value}))
                    }} value={invoiceData?.nameOfCustomer} />  
                    <Input label="Customer Email" placeholder="Email (Auto Filled if Selected)" labelClassName="text-xs text-stone-400" space className="placeholder:text-black" onChange={(e) => {
                        setInvoiceData((prev: Invoice) => ({...prev, customerEmail: e.target.value}))
                    }} value={invoiceData?.customerEmail} />    
                    <Input 
                        label="Billing Address (Optional)" placeholder="Enter Address" labelClassName="text-xs text-stone-400" space className="placeholder:text-black" 
                        onChange={(e) => {
                            // setCustomerDetails((prev: any) => ({...prev, address: e.target.value}));
                            setInvoiceData((prev: Invoice) => ({...prev, billingAddress: e.target.value}))
                        }} value={invoiceData?.billingAddress} />   
                    <ErrorMessage errorMessage={errorMessage} />
                </div>
            </div>
            <ResetContinueButton handleResetFormButton={() => setCustomerDetails({ name: "", email: "", address: ""})} handleContinueButton={handleContinueButton} />    
        </div>
    )
}