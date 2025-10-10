"use client"
import { Customer } from "@/pages/CustomerPages/interface/customer-interface";
import Image from "next/image";
import TitleInputBox from "./title-input-box";
import LinearGradient from "./linear-gradient";
import { setCache } from "@/utils/cache";
import { redirect } from "next/navigation";
import { editCustomerDetailsRoute } from "@/utils/routeMap";
import { customerContextUse } from "@/context/CustomerContext";
import ToastNotification from "./toast-notification";
import RemoveCustomerNotification from "./remove-customer-notification";
import { useState } from "react";

export default function CustomerInformation(props: Customer){
    const { customerNotification, setCustomerNotification, setShowCustomerDetails } = customerContextUse()

    const [ isLoading, setIsLoading ] = useState(false)

    const handleConfirmRemoveCustomer = async () => {
        setIsLoading(true)
        try {
            const res = await fetch("/api/transactions/customers", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(props.email)
            })

            if (res.ok){
                setCustomerNotification({ show: true, id: Math.random(), action: "remove" })
                window.location.reload()
            }             
            setIsLoading(false)
        } catch (error) {
            console.log(error)
        }
    }

    const handleEditCustomerDetails = () => {
        setCache("customer-details", props, 1440) // Keep cache for 24 hours
        setShowCustomerDetails(false)
        redirect(editCustomerDetailsRoute)
    }

    return <div className="space-y-5">
        <div className="border border-stone-200 rounded-xl w-fit p-3">
            <div className="flex items-center gap-3">
                <Image src={props.imageUrl || ""} alt ={props.name || ""} width={30} height={30} className="rounded-full object-cover" style={{ aspectRatio: '1/1' }}/>
                <p className="capitalize">{props.name}</p>
            </div>
        </div>
        <TitleInputBox title="Email" input={props.email} capitalize={false} />
        <TitleInputBox title="Phone Number" input={"+" + props.mobileNumber} />
        <TitleInputBox title="Customer ID" input={props.customerID} />

        <div className="mt-10 flex items-center justify-end gap-10 *:w-52">
            <div onClick={() => setCustomerNotification({ show: true, id: Math.random(), action: "confirm-remove" })} className="flex items-center justify-center py-3 px-5 rounded-xl cursor-pointer hover:opacity-85 text-[#D20000] bg-white border-[1.5] border-[#D20000] whitespace-nowrap">Remove Customer</div>
            <div onClick={handleEditCustomerDetails}><LinearGradient><div className="font-semibold whitespace-nowrap">Edit Customer Details</div></LinearGradient></div>
        </div>

        {(customerNotification?.show && customerNotification?.action === "confirm-remove") && (
            <div key={customerNotification?.id}>
                <ToastNotification value={<div><RemoveCustomerNotification onClick={handleConfirmRemoveCustomer} isLoading={isLoading}/></div>} />
            </div>
        )}
    </div>
}