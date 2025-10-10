"use client"
import { Customer } from "@/pages/CustomerPages/interface/customer-interface";
import Input from "./input";
import { customerContextUse } from "@/context/CustomerContext";
import { useEffect, useState } from "react";
import ErrorMessage from "./error-message";
import { accountNumberRegex, routingNumberRegex } from "@/utils/data";
import ResetContinueButton from "./reset-continue-buttons";
import { accountTypeOptions } from "@/pages/PaymentsPages/interfaces/bank-account-interface";

export default function AddBankDetails(){
    const { addNewCustomerDetails, setAddNewCustomerDetails, setAddCustomerComponent, setAddCustomerComponentIsComplete } = customerContextUse()

    const [ errorMessage, setErrorMessage ] = useState("")

    useEffect(() => {
        setAddCustomerComponentIsComplete((prev: any) => ({...prev, third: false, fourth: false}))
    }, [])

    useEffect(() => {
        if (!accountNumberRegex.test(addNewCustomerDetails?.accountNumber) && (addNewCustomerDetails?.accountNumber)) {
            setErrorMessage("Please provide a valid account number")
        } else if (!routingNumberRegex.test(addNewCustomerDetails?.routingNumber) && (addNewCustomerDetails?.routingNumber)) {
            setErrorMessage("Please provide a valid routing number")
        } else {
            setErrorMessage("")
        }
    }, [addNewCustomerDetails?.accountNumber, addNewCustomerDetails?.routingNumber])

    const handleClearAllButton = () => {
        setAddNewCustomerDetails((prev: Customer) => ({...prev, accountNumber: "", routingNumber: "", accountType: "", bankName: ""}))
    }
    const handleNextButton = () => {
        if (
            !addNewCustomerDetails?.accountNumber ||
            !addNewCustomerDetails?.routingNumber ||
            addNewCustomerDetails?.accountType == undefined ||
            addNewCustomerDetails?.accountType == "" ||
            !addNewCustomerDetails?.bankName
        ){
            setErrorMessage("All fields must be completed before proceeding")
        } else {
            setErrorMessage("")
            setAddCustomerComponent(2)
            setAddCustomerComponentIsComplete((prev: any) => ({...prev, second: true}))
        }
    }

    return <div>
        <div className="rounded-lg bg-white p-5 space-y-5">
            <h2 className="font-semibold">Bank Account Details</h2>
            <Input onChange={(e) => setAddNewCustomerDetails((prev: Customer) => ({...prev, accountNumber: e.target.value }))} value={addNewCustomerDetails?.accountNumber} label="Bank Account Number" className="placeholder:text-black" placeholder="Account Number" space labelClassName="text-stone-500" />
            <Input onChange={(e) => setAddNewCustomerDetails((prev: Customer) => ({...prev, routingNumber: e.target.value }))} value={addNewCustomerDetails?.routingNumber} label="Routing Number (Required)" className="placeholder:text-black" placeholder="Routing Number" space labelClassName="text-stone-500" />

            <div className="flex flex-col gap-2 rounded-lg">
                <label htmlFor="customerType" className="text-xs text-stone-400">Account Type</label>
                <select name="customerType" id="customerType" className="border border-stone-300 py-2 px-3 outline-0 w-full cursor-pointer rounded-lg" 
                    onChange={(e) => setAddNewCustomerDetails((prev: Customer) => ({...prev, accountType: e.target.value}))} 
                    value={addNewCustomerDetails?.accountType}
                >
                    <option disabled selected value="">Select Type</option>
                    {accountTypeOptions.map((item, idx) => (
                        <option key={idx} value={item}>{item}</option>
                    ))}
                </select>
            </div>
            <Input onChange={(e) => setAddNewCustomerDetails((prev: Customer) => ({...prev, bankName: e.target.value }))} value={addNewCustomerDetails?.bankName} label="Bank Name" className="placeholder:text-black" placeholder="Enter Bank" space labelClassName="text-stone-500" />
            <ErrorMessage errorMessage={errorMessage} />            
        </div>
        <ResetContinueButton handlePreviousButton={() => setAddCustomerComponent(0)} buttonName="Next" outlineName="Clear all" handleResetFormButton={handleClearAllButton} handleContinueButton={handleNextButton} />
    </div>
}