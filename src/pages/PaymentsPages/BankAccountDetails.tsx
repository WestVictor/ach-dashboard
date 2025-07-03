"use client"
import Input from "@/components/input";
import LinearGradient from "@/components/linear-gradient";
import { initialBankAccountDetails, paymentContextUse } from "@/context/PaymentContext";
import { accountNumberRegex, themeColour } from "@/utils/data";
import { useState, useEffect } from "react";
import { FaArrowRight } from "react-icons/fa6";
import { MdCheckBoxOutlineBlank, MdOutlineCheckBox } from "react-icons/md";

export default function BankAccountDetails(){
    const { bankAccountDetails, setBankAccountDetails, setComponentPage, setComponentIsComplete } = paymentContextUse()
    
    const [ errorMessage, setErrorMessage ] = useState("")
    

    useEffect(() => {
        if (!accountNumberRegex.test(bankAccountDetails.accountNumber) && bankAccountDetails.accountNumber !== ""){
            setErrorMessage("Must be a valid account number")
        } else {
            setErrorMessage("")
        }
    }, [bankAccountDetails.accountNumber])

    const handleContinueButton = () => {
        if (
            !accountNumberRegex.test(bankAccountDetails.accountNumber) || 
            bankAccountDetails.accountName === "" || 
            bankAccountDetails.bankName === "" ||
            bankAccountDetails.accountNumber === "" ||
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
        <div className="*:p-5 *:rounded-md w-[120%]">
            <div className="bg-white space-y-3">
                <h2 className="font-semibold w-full">Bank Account Details</h2>
                <Input label="Account Holder Name" placeholder="e.g: John" labelClassName="text-xs text-stone-400" space className="placeholder:text-black" onChange={(e) => setBankAccountDetails((prev: any) => ({...prev, accountName: e.target.value}))} value={bankAccountDetails.accountName} /> 
                <Input label="Bank Name" placeholder="e.g: ABC Bank" labelClassName="text-xs text-stone-400" space className="placeholder:text-black" onChange={(e) => setBankAccountDetails((prev: any) => ({...prev, bankName: e.target.value}))} value={bankAccountDetails.bankName} /> 
                <div className="flex justify-between items-end">
                    <Input label="Account Number" placeholder="e.g: 34565676342" labelClassName="text-xs text-stone-400" space className="placeholder:text-black" onChange={(e) => setBankAccountDetails((prev: any) => ({...prev, accountNumber: e.target.value}))} value={bankAccountDetails.accountNumber} />         
                    <div><LinearGradient outline className="py-2">Validate Account</LinearGradient></div>        
                </div>
                <div className="space-y-2 flex flex-col gap-2">
                    <label htmlFor="accountType" className="text-xs text-stone-400">Account Type</label>

                    <select name="accountType" id="accountType" className="border border-stone-300 py-2 px-3 outline-0 w-full cursor-pointer" onChange={(e) => setBankAccountDetails((prev: any) => ({...prev, accountType: e.target.value}))} value={bankAccountDetails.accountType}>
                        <option disabled selected value="">Select Type</option>
                        <option value="Savings">Savings</option>
                        <option value="Checking">Checking</option>
                    </select>
                </div>
                <p className="text-red-800 text-xs mt-5">{errorMessage}</p>
            </div>            
            <div className="bg-white space-y-2 flex flex-col gap-2 mt-5">
                <label htmlFor="accountType" className="text-xs text-stone-400">Payment Processing Type</label>

                <select name="accountType" id="accountType" className="border border-stone-300 py-2 px-3 outline-0 w-full cursor-pointer">
                    <option disabled selected value="">Select Type</option>
                    <option value="Savings">Savings</option>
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
                <p className="text-red-800 text-xs mt-5">{errorMessage}</p>
            </div>
            <div className="flex gap-3 justify-end mt-5">
                <div onClick={() => setBankAccountDetails(initialBankAccountDetails)}><LinearGradient outline>Reset</LinearGradient>   </div>
                <div onClick={handleContinueButton}><LinearGradient className="gap-3"><p>Continue</p><FaArrowRight className=""/></LinearGradient></div>
            </div> 
        </div>

    )
}