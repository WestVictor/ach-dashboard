"use client"
import { Customer } from "@/app/api/transactions/customers/all-fields/route"
import Input from "@/components/input"
import LinearGradient from "@/components/linear-gradient"
import { paymentContextUse } from "@/context/PaymentContext"
import { emailRegex, numberRegex, themeColour } from "@/utils/data"
import { useEffect, useState } from "react"
import { FaChevronDown, FaChevronUp, FaArrowRight } from "react-icons/fa"

export default function CustomerDetails() {
    const [ customersData, setCustomersData ] = useState<Customer[]>() // From DB
    const [ customerInputClick, setCustomerInputClick ] = useState(false)
    const [ errorMessage, setErrorMessage ] = useState("")

    const { customerDetails, setCustomerDetails, setComponentPage, setComponentIsComplete, setBankAccountDetails } = paymentContextUse()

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
        setCustomerDetails({ name: customer.name, email: customer.email, mobileNumber: customer.mobileNumber })
        setBankAccountDetails((prev: any) => ({
            ...prev,
            accountName: customer.name,
            bankName: customer.bankName,
            accountNumber: customer.accountNumber,
        }))
    }

    useEffect(() => {
        if (!emailRegex.test(customerDetails.email) && customerDetails.email !== ""){
            setErrorMessage("Input a valid email")
        } 
        else if (!numberRegex.test(customerDetails.mobileNumber) && customerDetails.mobileNumber !== ""){
            setErrorMessage("Must be a valid mobile number")
        } 
        else {
            setErrorMessage("")
        }
    }, [customerDetails.email, customerDetails.mobileNumber])

    const handleContinueButton = () => {
        if (customerDetails.email === "" || customerDetails.mobileNumber === "" || !emailRegex.test(customerDetails.email) || !numberRegex.test(customerDetails.mobileNumber)){
            setErrorMessage("All fields must be complete before proceeding")
        } else {
            setComponentPage(1)
            setComponentIsComplete((prev: any) => ({...prev, first: true}))
        }
    }

    return(
        <div className="mb-20">
            <div className="bg-white p-5 rounded-md">
                <h2 className="font-semibold w-full">Customer Details</h2>
                <div className={`space-y-2 mt-3`}>
                    <p className=" text-stone-400 text-xs">Select Customer</p>
                    <div className="border p-2 border-stone-300 z-10 bg-white text-black rounded-lg">
                        <div className="flex items-center justify-between w-full cursor-pointer px-2" onClick={() => setCustomerInputClick(prev => !prev)}>
                            <p>Select Customer</p>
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
                    <Input label="Customer Email" placeholder="Enter Email" labelClassName="text-xs text-stone-400" space className="placeholder:text-black" onChange={(e) => setCustomerDetails((prev: any) => ({...prev, email: e.target.value}))} value={customerDetails.email} />    
                    <Input label="Customer Mobile Number" placeholder="Enter Mobile Number" labelClassName="text-xs text-stone-400" space className="placeholder:text-black" onChange={(e) => setCustomerDetails((prev: any) => ({...prev, mobileNumber: e.target.value}))} value={customerDetails.mobileNumber} />   
                    <p className="text-red-800 text-xs mt-5">{errorMessage}</p>
                </div>
            </div>
            <div className="flex gap-3 justify-end mt-5">
                <div onClick={() => setCustomerDetails({ name: "", email: "", mobileNumber: ""})}><LinearGradient outline>Reset</LinearGradient>   </div>
                <div onClick={handleContinueButton}><LinearGradient className="gap-3"><p>Continue</p><FaArrowRight className=""/></LinearGradient></div>
            </div>             
        </div>

    )
}