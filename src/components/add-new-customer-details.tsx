"use client"
import { Customer, customerTypeOptions } from "@/pages/CustomerPages/interface/customer-interface";
import Input from "./input";
import { customerContextUse } from "@/context/CustomerContext";
import { useEffect, useState } from "react";
import ErrorMessage from "./error-message";
import { emailRegex, mobileNumberRegex } from "@/utils/data";
import ResetContinueButton from "./reset-continue-buttons";

export default function AddNewCustomerDetails(){
    const { addNewCustomerDetails, setAddNewCustomerDetails, setAddCustomerComponent, setAddCustomerComponentIsComplete } = customerContextUse()

    const [ customerName, setCustomerName ] = useState({ first: "", last: "" })
    const [ errorMessage, setErrorMessage ] = useState("")

    useEffect(() => {
        setAddCustomerComponentIsComplete((prev: any) => ({...prev, second: false, third: false, fourth: false}))
    }, [])

    useEffect(() => {
        setAddNewCustomerDetails((prev: Customer) => ({ ...prev, name: `${customerName.first} ${customerName.last}`}))
    }, [customerName])

    useEffect(() => {
        if (!emailRegex.test(addNewCustomerDetails?.email) && (addNewCustomerDetails?.email)) {
            setErrorMessage("Please provide a valid email address")
        } else if (!mobileNumberRegex.test(addNewCustomerDetails?.mobileNumber) && (addNewCustomerDetails?.mobileNumber)) {
            setErrorMessage("Please provide a valid mobile number")
        } else {
            setErrorMessage("")
        }
    }, [addNewCustomerDetails?.email, addNewCustomerDetails?.mobileNumber])

    const handleClearAllButton = () => {
        setCustomerName({ first: "", last: "" })
        setAddNewCustomerDetails((prev: Customer) => ({...prev, businessName: "", email: "", mobileNumber: "", customerType: "", billingAddress: ""}))
    }
    const handleNextButton = () => {
        if (
            customerName.first == "" ||
            customerName.last == "" ||
            !emailRegex.test(addNewCustomerDetails?.email) || 
            !mobileNumberRegex.test(addNewCustomerDetails?.mobileNumber) ||
            addNewCustomerDetails?.customerType == undefined ||
            addNewCustomerDetails?.customerType == "" ||
            !addNewCustomerDetails?.billingAddress
        ){
            setErrorMessage("All fields must be completed before proceeding")
        } else {
            setErrorMessage("")
            setAddCustomerComponent(1)
            setAddCustomerComponentIsComplete((prev: any) => ({...prev, first: true}))
        }
    }
    return <div>
        <div className="rounded-lg bg-white p-5 space-y-5">
            <h2 className="font-semibold">Customer Details</h2>
            <div className="flex items-center justify-between gap-3 md:gap-0">
                <Input onChange={(e) => setCustomerName((prev) => ({...prev, first: e.target.value}))} value={customerName.first} label="First Name" className="placeholder:text-black" placeholder="e.g Mark" space labelClassName="text-stone-500" />
                <Input onChange={(e) => setCustomerName((prev) => ({...prev, last: e.target.value}))} value={customerName.last} label="Last Name" className="placeholder:text-black" placeholder="e.g Anthony" space labelClassName="text-stone-500" />
            </div>
            <Input onChange={(e) => setAddNewCustomerDetails((prev: Customer) => ({...prev, businessName: e.target.value }))} value={addNewCustomerDetails?.businessName} label="Business Name (Optional)" className="placeholder:text-black" placeholder="Business Name" space labelClassName="text-stone-500" />
            <Input onChange={(e) => setAddNewCustomerDetails((prev: Customer) => ({...prev, email: e.target.value }))} value={addNewCustomerDetails?.email} label="Email Address (Required)" className="placeholder:text-black" placeholder="Email" space labelClassName="text-stone-500" />
            <Input onChange={(e) => setAddNewCustomerDetails((prev: Customer) => ({...prev, mobileNumber: e.target.value }))} value={addNewCustomerDetails?.mobileNumber} label="Phone Number (Digits Only)" className="placeholder:text-black" placeholder="e.g 5552345678" space labelClassName="text-stone-500" />
            <div className="flex flex-col gap-2 rounded-lg">
                <label htmlFor="customerType" className="text-xs text-stone-400">Customer Type</label>
                <select name="customerType" id="customerType" className="border border-stone-300 py-2 px-3 outline-0 w-full cursor-pointer rounded-lg" 
                    onChange={(e) => setAddNewCustomerDetails((prev: Customer) => ({...prev, customerType: e.target.value}))} 
                    value={addNewCustomerDetails?.customerType}
                >
                    {/* <option disabled selected value="">Select Type</option> */}
                    {customerTypeOptions.map((item, idx) => (
                        <option key={idx} value={item}>{item}</option>
                    ))}
                </select>
            </div>
            <Input onChange={(e) => setAddNewCustomerDetails((prev: Customer) => ({...prev, billingAddress: e.target.value }))} value={addNewCustomerDetails?.billingAddress} label="Billing Address" className="placeholder:text-black" placeholder="Enter Address" space labelClassName="text-stone-500" />
            <ErrorMessage errorMessage={errorMessage} />            
        </div>
        <ResetContinueButton buttonName="Next" outlineName="Clear all" handleResetFormButton={handleClearAllButton} handleContinueButton={handleNextButton} />
    </div>
}