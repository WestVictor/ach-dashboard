"use client"
import { customerContextUse } from "@/context/CustomerContext"
import SwitchButton from "./switch"
import { Customer } from "@/pages/CustomerPages/interface/customer-interface"
import { paymentMethodOptions } from "@/pages/InvoicePages/interface/invoice-interface"
import { useEffect, useState } from "react"
import ResetContinueButton from "./reset-continue-buttons"
import ErrorMessage from "./error-message"

export default function AddPaymentPreferences(){
    const { addNewCustomerDetails, setAddNewCustomerDetails, setAddCustomerComponent, setAddCustomerComponentIsComplete } = customerContextUse()

    const [ errorMessage, setErrorMessage ] = useState("")

    useEffect(() => {
        setAddCustomerComponentIsComplete((prev: any) => ({...prev, fourth: false}))
    }, [])

    const handleReviewButton = () => {
        if (!addNewCustomerDetails?.paymentMethod){
            setErrorMessage("All fields must be completed before proceeding")
        } else {
            setErrorMessage("")
            setAddCustomerComponent(3)
            setAddCustomerComponentIsComplete((prev: any) => ({...prev, third: true}))
        }
    }

    return <div>
        <div className="rounded-lg bg-white p-5 space-y-5">
            <h2 className="font-semibold">Payment Preferences</h2>

            <div className="*:bg-stone-50 *:px-3 *:py-1 *:rounded-lg *:flex *:items-center *:justify-between space-y-5">
                <div>
                    <p>Save Customer for Future</p>
                    <div
                        onClick={() => setAddNewCustomerDetails((prev: Customer) => ({ ...prev, saveCustomer: !prev.saveCustomer }))}>
                        <SwitchButton checked={addNewCustomerDetails?.saveCustomer} />
                    </div>
                </div>
                <div>
                    <p>Enable Recurring Payment</p>
                    <div
                        onClick={() => setAddNewCustomerDetails((prev: Customer) => ({ ...prev, enableRecurringPayment: !prev.enableRecurringPayment }))}>
                        <SwitchButton checked={addNewCustomerDetails?.enableRecurringPayment} />
                    </div>
                </div>                
            </div>
            <div className="flex flex-col gap-2 rounded-lg">
                <label htmlFor="paymentMethod" className="text-xs text-stone-400">Preferred Payment Method</label>
                <select name="paymentMethod" id="customerType" className="border border-stone-300 py-2 px-3 outline-0 w-full cursor-pointer rounded-lg" 
                    onChange={(e) => setAddNewCustomerDetails((prev: Customer) => ({...prev, paymentMethod: e.target.value}))} 
                    value={addNewCustomerDetails?.paymentMethod}
                >
                    <option disabled selected value="">Select Type</option>
                    {paymentMethodOptions.map((item, idx) => (
                        <option key={idx} value={item}>{item}</option>
                    ))}
                </select>
            </div>
            <ErrorMessage errorMessage={errorMessage} />
        </div>
        <ResetContinueButton buttonName="Review & Confirm" outlineName="Reset all" 
            handleResetFormButton={() => setAddNewCustomerDetails((prev: Customer) => ({...prev, paymentMethod: ""}))} 
            handleContinueButton={handleReviewButton} />
    </div>
}