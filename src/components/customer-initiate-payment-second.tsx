"use client"
import { FaDollarSign } from "react-icons/fa";
import Input from "./input";
import { paymentMethodOptions } from "@/pages/InvoicePages/interface/invoice-interface";
import { customerContextUse } from "@/context/CustomerContext";
import TitleInputBox from "./title-input-box";
import { formatCurrency, maskAccountInfo } from "@/utils/helpers";
import { Customer } from "@/pages/CustomerPages/interface/customer-interface";

export default function CustomerInitiatePaymentSecond(props: Customer){
    const { paymentDetails, setPaymentDetails } = customerContextUse()
        
    return <div className={`space-y-5 mt-3`}>
            <TitleInputBox title="Recipient" input={props.name} />
            <TitleInputBox title="Amount" input={formatCurrency(paymentDetails?.amount)} />
            <TitleInputBox title="Payment Destination" input={<div>{props.bankName} ({maskAccountInfo(props.accountNumber)})</div>} />
        </div>  
}