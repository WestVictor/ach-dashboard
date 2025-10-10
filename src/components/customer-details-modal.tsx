import { customerContextUse } from "@/context/CustomerContext";
import { Customer } from "@/pages/CustomerPages/interface/customer-interface";
import { themeColour } from "@/utils/data";
import { MdCancel } from "react-icons/md";
import CustomerInformation from "./customer-information";
import CustomerBankDetails from "./customer-bank-details";
import CustomerPaymentToken from "./customer-payment-token";
import CustomerRecentActivities from "./customer-payment-activities";
import { useEffect } from "react";

export default function CustomerDetailsModal(props: Customer){
    const { detailsComponentPage, setDetailsComponentPage, setShowCustomerDetails, paymentTokens, setPaymentTokens, activitiesList, setActivitiesList } = customerContextUse()
    
    const handleGetTokens = async () => {
        try {
            const res = await fetch(`/api/transactions/customers/token?email=${props.email}`)

            if (res.ok){
                const data = await res.json()
                setPaymentTokens(data.token)
            }
        } catch (error) {
            console.log(error)
        }
    }


    useEffect(() => {
        handleGetTokens()
    }, [])

    const HEADERS = ["Customer Information", "Bank Details", "Payment Tokens", "Recent Activities"]

    return(
        <div className="absolute right-0 top-20 bg-white shadow-lg space-y-6 w-[45rem] p-5">
            <div className="flex items-center justify-between">
                <h1 className="font-semibold text-lg">Details</h1>
                <MdCancel className="text-lg cursor-pointer" onClick={() => setShowCustomerDetails(false)} />
            </div>
            <div className="text-xs flex gap-3 items-center text-stone-500">
                {HEADERS.map((item, index) => (
                    <div key={index}
                        style={{ color: detailsComponentPage === index ? themeColour : ''}} 
                        onClick={() => setDetailsComponentPage(index)}
                        className={`flex justify-center cursor-pointer hover:opacity-85 ${detailsComponentPage === index && "underline underline-offset-4"} pr-3 border-stone-300 border-r ${index === HEADERS.length - 1 && "border-r-0"}`}
                    >{item}</div>
                ))}                
            </div>
            { detailsComponentPage === 0 && <CustomerInformation {...props} /> }
            { detailsComponentPage === 1 && <CustomerBankDetails {...props} /> }
            { detailsComponentPage === 2 && <CustomerPaymentToken email={props.email} paymentTokens={paymentTokens} /> }
            { detailsComponentPage === 3 && <CustomerRecentActivities {...props} /> }
        </div>
    )
}