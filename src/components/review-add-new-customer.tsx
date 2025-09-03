"use client"
import { customerContextUse } from "@/context/CustomerContext";
import InfoCard from "./info-card";
import { themeColour } from "@/utils/data";
import ResetContinueButton from "./reset-continue-buttons";
import { useState } from "react";
import ErrorMessage from "./error-message";
import Oval from "react-loading-icons/dist/esm/components/oval";
import { useRouter } from "next/navigation";
import { customerPageRoute } from "@/utils/routeMap";

export default function ReviewAddNewCustomer(){
    const router = useRouter()

    const { addNewCustomerDetails, setAddNewCustomerDetails, setAddCustomerComponent, setAddCustomerComponentIsComplete, setCustomerNotification } = customerContextUse()

    const [ toggleConfirmCustomerDetails, setToggleConfirmCustomerDetails ] = useState(false)
    const [ errorMessage, setErrorMessage ] = useState("")
    const [ isLoading, setIsLoading ] = useState(false)

    const handleContinueButton = async () => {
        if (!toggleConfirmCustomerDetails){
            setErrorMessage("Please confirm customer details before proceeding")
        } else {
            setIsLoading(true)
            try {
                const res = await fetch("/api/transactions/customers/add-customer", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(addNewCustomerDetails)
                })

                if (res.ok){
                    setErrorMessage("")
                    setAddCustomerComponent(0)
                    setAddCustomerComponentIsComplete({ first: false, second: false, third: false, fourth: false})
                    setAddNewCustomerDetails(null)
                    setCustomerNotification({ show: true, id: Math.random(), action: "add-customer" })
                    router.push(customerPageRoute)
                } else {
                    setErrorMessage("There was an error. Please try again.")
                }
            } catch (error) {
                setErrorMessage("There was an error. Try again later")
            } finally {
                setIsLoading(false)
            }
            setAddCustomerComponentIsComplete((prev: any) => ({...prev, fourth: true}))
        }
    }

    return(
        <div>
            <div className="space-y-10">
                <InfoCard header="Customer Details">
                    <div className="*:not-last:border-b *:border-stone-300 *:flex *:justify-between *:items-center">
                        <div>
                            <p>Full Name</p>
                            <p>{ addNewCustomerDetails?.name }</p>
                        </div>
                        <div>
                            <p>Business Name</p>
                            <p>{ addNewCustomerDetails?.businessName ?? '' }</p>
                        </div>
                        <div>
                            <p>Email</p>
                            <p>{ addNewCustomerDetails?.email }</p>
                        </div>
                        <div>
                            <p>Mobile Number</p>
                            <p>{ addNewCustomerDetails?.mobileNumber }</p>
                        </div>
                    </div>
                </InfoCard>
                <InfoCard header="Bank Account Details">
                    <div className="*:not-last:border-b *:border-stone-300 *:flex *:justify-between *:items-center">
                        <div>
                            <p>Account Type</p>
                            <p>{ addNewCustomerDetails?.accountType }</p>
                        </div>
                        <div>
                            <p>Bank Name</p>
                            <p>{ addNewCustomerDetails?.bankName }</p>
                        </div>
                        <div>
                            <p>Routing Number</p>
                            <p>{ addNewCustomerDetails?.routingNumber }</p>
                        </div>
                        <div>
                            <p>Account Number</p>
                            <p>{ addNewCustomerDetails?.accountNumber }</p>
                        </div>
                    </div>
                </InfoCard>
                <InfoCard header="Payment Preferences">
                    <div className="*:not-last:border-b *:border-stone-300 *:flex *:justify-between *:items-center">
                        <div>
                            <p>Saved for Future Payments</p>
                            <p>{ addNewCustomerDetails?.saveCustomer ? 
                                <span style={{ color: themeColour}}>Enabled</span> : 
                                <span style={{ color: "#D92D20"}}>Disabled</span> 
                            }</p>
                        </div>
                        <div>
                            <p>Recurring Payments</p>
                            <p>{ addNewCustomerDetails?.enableRecurringPayment ? 
                                <span style={{ color: themeColour}}>Enabled</span> : 
                                <span style={{ color: "#D92D20"}}>Disabled</span> 
                            }</p>
                        </div>
                        <div>
                            <p>Payment Method</p>
                            <p>{ addNewCustomerDetails?.paymentMethod }</p>
                        </div>
                    </div>
                    <ErrorMessage errorMessage={errorMessage} />
                </InfoCard>
            </div>            
            <div>
                <div className="flex items-center justify-between gap-3 my-5 text-sm" onClick={() => setToggleConfirmCustomerDetails(prev => !prev)}>
                    <input type="checkbox" checked={toggleConfirmCustomerDetails} readOnly className="bg-[#009689] cursor-pointer" />
                    <p className="hover:text-[#009689] cursor-pointer">Everything looks good? Once Confirmed, this customer will be added to your list and available for payments.</p>          
                </div>
               <ResetContinueButton 
                    handleResetFormButton={() => setAddCustomerComponent(0)} 
                    handleContinueButton={handleContinueButton} 
                    outlineName="Back to Edit" 
                    buttonName={isLoading ? <Oval height={20} width={20} speed={.5} stroke="#009689" /> : "Confirm & Add Customer"}
                />
            </div>
        </div>
    )
}