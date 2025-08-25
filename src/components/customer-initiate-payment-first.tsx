"use client"
import { FaDollarSign } from "react-icons/fa";
import Input from "./input";
import { paymentMethodOptions } from "@/pages/InvoicePages/interface/invoice-interface";
import { customerContextUse } from "@/context/CustomerContext";

export default function CustomerInitiatePaymentFirst(){
    const { paymentDetails, setPaymentDetails } = customerContextUse()
        
    return <div className={`space-y-5 mt-3`}>
            <Input icon={<FaDollarSign />} label="Amount" placeholder="Enter Amount" labelClassName="text-xs text-stone-400" space className="placeholder:text-black" onChange={(e) => setPaymentDetails((prev: any) => ({...prev, amount: e.target.value}))} value={paymentDetails?.amount ?? 0} />
            <div className="flex flex-col gap-2 rounded-lg">
                <label htmlFor="paymentMethod" className="text-xs text-stone-400">Payment Method</label>
                <select name="paymentMethod" id="paymentMethod" className="border border-stone-300 py-2 px-3 outline-0 w-full cursor-pointer rounded-lg" onChange={(e) => setPaymentDetails((prev: any) => ({...prev, paymentMethod: e.target.value}))} value={paymentDetails?.paymentMethod ?? undefined}>
                    <option disabled selected value="">Select Type</option>
                    {paymentMethodOptions.map((item) => (
                        <option value={item}>{item}</option>
                    ))}
                </select>
            </div>
            <div className="space-y-2">
                <p className="text-stone-400 text-xs">Scheduled Date</p>
                <div className={`flex items-center border border-stone-300 px-2 z-10 bg-white text-black rounded-lg gap-2`}>
                    <input value={paymentDetails?.date ?? ""} onChange={(e) => setPaymentDetails((prev: any) => ({...prev, date: e.target.value}))} className={`border-0 p-2 outline-0 w-full uppercase`} type="date" placeholder="MM/DD/YYYY" />
                </div>           
            </div>
        </div>  
}