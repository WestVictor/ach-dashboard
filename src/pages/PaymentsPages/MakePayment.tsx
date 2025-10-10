"use client"
import DashboardFrame from "@/components/dashboard-frame";
import { themeColour } from "@/utils/data";
import { makePaymentRoute, paymentsPageRoute } from "@/utils/routeMap";
import { useRouter } from "next/navigation";
import { FaChevronLeft, FaCheckCircle } from "react-icons/fa";
import { FaRegCircle, FaRegCircleDot } from "react-icons/fa6";
import CustomerDetails from "./CustomerDetails";
import { paymentContextUse } from "@/context/PaymentContext";
import PaymentDetails from "./PaymentDetails";
import BankAccountDetails from "./BankAccountDetails";
import PaymentSummary from "./PaymentSummary";
import { useAuth } from "@/context/AuthContext";

export default function MakePayment(){
    const router = useRouter()
    const { isMobile } = useAuth()
    const { componentPage, setComponentPage, componentIsComplete } = paymentContextUse()
    
    const headings = ["Customer Details", "Payment Details", "Bank Account Details", "Review & Confirm"]
    
    const handleComponentHeaderClick = (index: number, isComplete: boolean) => {
        if (isComplete){
            setComponentPage(index)
        }
    }
    const setColourOfHeader = (index: number, isComplete: boolean): string => {
        if (isComplete){
            return themeColour
        }

        if (componentPage === index) {
            return themeColour
        } else {
            return "#707072"
        } 
    }
    return (
        <DashboardFrame routeMap={[
            { name: "Payments Page", path: paymentsPageRoute },
            { name: "Make Payment", path: makePaymentRoute }
        ]}>
            <div className="md:mt-10">
                {!isMobile && <div className="text-xl flex items-center gap-2">
                    <div onClick={() => router.back()} className="bg-white p-3 flex items-center justify-center cursor-pointer"><FaChevronLeft /></div>
                    <h2 className="font-semibold text-2xl">Make a Payment</h2>
                </div>}
                {!isMobile && <div className="flex justify-between items-center bg-white p-3 mt-5 rounded-md">
                    {headings.map((item, index) => {
                            const key = ["first", "second", "third", "fourth"][index] as keyof typeof componentIsComplete;
                            const isComplete = componentIsComplete[key];
                        return(
                            <div style={{
                                color: setColourOfHeader(index, isComplete),
                            }} key={index} className="flex items-center gap-3" onClick={() => handleComponentHeaderClick(index, isComplete)}>
                                {!isComplete && (componentPage === index ? <FaRegCircleDot className="cursor-pointer" /> : <FaRegCircle className="cursor-pointer"/>)}
                                {isComplete && <FaCheckCircle />}
                                <p className="cursor-pointer">{item}</p>
                                <hr className="w-10 border-1 border-[#EAEAEA]" />
                            </div>
                        )
                    })}
                </div>}
                <div className="md:mt-5 md:w-96 *:rounded-lg">
                    { componentPage === 0 && <CustomerDetails /> }
                    { componentPage === 1 && <PaymentDetails /> }
                    { componentPage === 2 && <BankAccountDetails /> } 
                    { componentPage === 3 && <PaymentSummary /> }
                </div>
            </div>
        </DashboardFrame>
    )
}