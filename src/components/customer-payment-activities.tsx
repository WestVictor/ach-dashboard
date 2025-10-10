"use client"
import { Customer, TrackActivities } from "@/pages/CustomerPages/interface/customer-interface";
import { formatDate } from "@/utils/helpers";
import { useCallback, useEffect, useState } from "react";
import LinearGradient from "./linear-gradient";
import Oval from "react-loading-icons/dist/esm/components/oval";
import { setCache } from "@/utils/cache";
import { customerContextUse } from "@/context/CustomerContext";
import { useRouter } from "next/navigation";
import { initiatePaymentRoute } from "@/utils/routeMap";

export default function CustomerRecentActivities(props: Customer){
    const router = useRouter()

    const { setShowCustomerDetails } = customerContextUse()

    const [ activitiesListDisplay, setActivitiesListDisplay ] = useState<TrackActivities[]>()
    const [ isLoading, setIsLoading ] = useState(false)

    const handleGetActivities = async () => {
        try {
            const res = await fetch(`/api/transactions/customers/track-activities?customer-email=${props.email}`)

            if (res.ok){
                const data = await res.json()
                setActivitiesListDisplay(data.activities)
            }
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        handleGetActivities()
    }, [])
    
    const handleInitiatePayment = () => {
        setCache("customer-details", props, 1440) // Keep cache for 24 hours
        router.push(initiatePaymentRoute)
        setShowCustomerDetails(false)
    }

    return <div className="space-y-5 h-screen">
        {activitiesListDisplay?.map((item, index) => (
            <div key={index} className="bg-stone-50 p-4 rounded-md space-x-1"><span className="font-semibold">{formatDate(item.date, true)}</span><span className="text-stone-500">({item.activity})</span></div>
        ))}
        { activitiesListDisplay == undefined && <div className="bg-stone-50 p-4 rounded-md space-x-1">Loading recent activity...</div> }
        { (activitiesListDisplay !== undefined && activitiesListDisplay.length == 0) && <div className="bg-stone-50 p-4 rounded-md space-x-1">No recent activities</div>}

        <div className="mt-25 flex items-center justify-end gap-10 *:w-60 *:whitespace-nowrap">
            <div><LinearGradient outline>View Full Transaction History</LinearGradient></div>
            <div onClick={handleInitiatePayment}><LinearGradient><div className="font-semibold">{isLoading ? <Oval height={20} width={20} speed={.5} /> : "Initiate Payment"}</div></LinearGradient></div>
        </div>
    </div>
}