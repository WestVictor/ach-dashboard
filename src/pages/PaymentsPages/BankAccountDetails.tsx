"use client"
import ErrorMessage from "@/components/error-message";
import Input from "@/components/input";
import LinearGradient from "@/components/linear-gradient";
import ResetContinueButton from "@/components/reset-continue-buttons";
import { initialBankAccountDetails, paymentContextUse } from "@/context/PaymentContext";
import { accountNumberRegex, routingNumberRegex, themeColour } from "@/utils/data";
import { useState, useEffect } from "react";
import { MdCheckBoxOutlineBlank, MdOutlineCheckBox } from "react-icons/md";
import { accountTypeOptions } from "./interfaces/bank-account-interface";
import { paymentMethodOptions } from "../InvoicePages/interface/invoice-interface";
import { useAuth } from "@/context/AuthContext";

export default function BankAccountDetails(){
    const { isMobile } = useAuth()
    const { bankAccountDetails, setBankAccountDetails, setComponentPage, setComponentIsComplete } = paymentContextUse()
    
    const [ errorMessage, setErrorMessage ] = useState("")
    

    useEffect(() => {
        if (!accountNumberRegex.test(bankAccountDetails.accountNumber)){
            setErrorMessage("Must be a valid account number")
        } else if(!routingNumberRegex.test(bankAccountDetails.routingNumber)) {
            setErrorMessage("Must be a valid routing number")
        } else {
            setErrorMessage("")
        }
    }, [bankAccountDetails.accountNumber, bankAccountDetails.routingNumber])

    const handleContinueButton = () => {
        if (
            !accountNumberRegex.test(bankAccountDetails.accountNumber) || 
            !routingNumberRegex.test(bankAccountDetails.routingNumber) || 
            bankAccountDetails.accountName === "" || 
            bankAccountDetails.bankName === "" ||
            bankAccountDetails.accountNumber === "" ||
            bankAccountDetails.routingNumber === "" ||
            bankAccountDetails.accountType === "" ||
            bankAccountDetails.confirmInput === false
        ){
            setErrorMessage("All fields must be completed correctly")
        }  else {
            setComponentPage(3)
            setComponentIsComplete((prev: any) => ({...prev, third: true}))
        }
    }
    return(
        <div className="*:p-5 *:rounded-md md:w-[120%]">
            <div className="bg-white space-y-3">
                <h2 className="font-semibold w-full">Bank Account Details</h2>
                <Input label="Account Holder Name" placeholder="e.g: John" labelClassName="text-xs text-stone-400" space className="placeholder:text-black" onChange={(e) => setBankAccountDetails((prev: any) => ({...prev, accountName: e.target.value}))} value={bankAccountDetails.accountName} /> 
                <Input label="Bank Name" placeholder="e.g: ABC Bank" labelClassName="text-xs text-stone-400" space className="placeholder:text-black" onChange={(e) => setBankAccountDetails((prev: any) => ({...prev, bankName: e.target.value}))} value={bankAccountDetails.bankName} /> 
                <div className="flex justify-between items-end">
                    <Input label="Account Number" placeholder="e.g: 34565676342" labelClassName="text-xs text-stone-400" space className="placeholder:text-black" onChange={(e) => setBankAccountDetails((prev: any) => ({...prev, accountNumber: e.target.value}))} value={bankAccountDetails.accountNumber} />         
                    <div><LinearGradient outline className="py-2">Validate {!isMobile && "Account"}</LinearGradient></div>        
                </div>
                <Input label="Routing Number" placeholder="e.g: 123456789" labelClassName="text-xs text-stone-400" space className="placeholder:text-black" onChange={(e) => setBankAccountDetails((prev: any) => ({...prev, routingNumber: e.target.value}))} value={bankAccountDetails.routingNumber} />
                <div className="space-y-2 flex flex-col gap-2">
                    <label htmlFor="accountType" className="text-xs text-stone-400">Account Type</label>

                    <select name="accountType" id="accountType" className="border border-stone-300 py-2 px-3 outline-0 w-full cursor-pointer" onChange={(e) => setBankAccountDetails((prev: any) => ({...prev, accountType: e.target.value}))} value={bankAccountDetails.accountType || "Select Type"}>
                        {/* <option disabled value="">Select Type</option> */}
                        {accountTypeOptions.map((item, idx) => (
                            <option key={idx} value={item}>{item}</option>
                        ))}
                    </select>
                </div>
                <ErrorMessage errorMessage={errorMessage} />
            </div>            
            <div className="bg-white space-y-2 flex flex-col gap-2 mt-5">
                <label htmlFor="paymentMethod" className="text-xs text-stone-400">Payment Processing Type</label>

                <select name="paymentMethod" id="paymentMethod" className="border border-stone-300 py-2 px-3 outline-0 w-full cursor-pointer" onChange={(e) => setBankAccountDetails((prev: any) => ({...prev, paymentMethod: e.target.value}))} value={bankAccountDetails.paymentMethod}>
                    {/* <option disabled selected value="">Select Type</option> */}
                    {paymentMethodOptions.map((item, idx) => (
                        <option key={idx} value={item}>{item}</option>
                    ))}
                </select>
            </div>
            <div className="bg-white *:flex *:items-center *:gap-2 *:cursor-pointer space-y-3">
                <div 
                    onClick={(e) => setBankAccountDetails((prev: any) => ({...prev, saveCustomer: !prev.saveCustomer}))}
                    >{bankAccountDetails.saveCustomer ? <MdOutlineCheckBox className={`text-xl text-[${themeColour}]`} /> : <MdCheckBoxOutlineBlank className={`text-xl text-[${themeColour}]`} />}
                    <p>Save this customer for future payments.</p>
                </div>
                <div 
                    onClick={(e) => setBankAccountDetails((prev: any) => ({...prev, confirmInput: !prev.confirmInput}))}
                    >{bankAccountDetails.confirmInput ? <MdOutlineCheckBox className={`text-xl text-[${themeColour}]`} /> : <MdCheckBoxOutlineBlank className={`text-xl text-[${themeColour}]`} />}
                    <p>I confirm the entered details are correct.</p>
                </div>
                <ErrorMessage errorMessage={errorMessage} />
            </div>
            <ResetContinueButton handlePreviousButton={() => setComponentPage(1)} handleResetFormButton={() => setBankAccountDetails(initialBankAccountDetails)} handleContinueButton={handleContinueButton}/>
        </div>

    )
}