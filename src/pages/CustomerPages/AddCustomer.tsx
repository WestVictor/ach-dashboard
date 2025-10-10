import AddBankDetails from "@/components/add-bank-details";
import AddNewCustomerDetails from "@/components/add-new-customer-details";
import AddPaymentPreferences from "@/components/add-payment-preferences";
import DashboardFrame from "@/components/dashboard-frame";
import ReviewAddNewCustomer from "@/components/review-add-new-customer";
import { useAuth } from "@/context/AuthContext";
import { customerContextUse } from "@/context/CustomerContext";
import { themeColour } from "@/utils/data";
import { customerPageRoute } from "@/utils/routeMap";
import { redirect } from "next/navigation";
import { FaCheckCircle, FaChevronLeft, FaRegCircle } from "react-icons/fa";
import { FaRegCircleDot } from "react-icons/fa6";

export default function AddCustomer(){
    const { isMobile } = useAuth()
    const headings = ["Customer Details", "Bank Account Details", "Set Payment Preferences", "Review & Confirm"]

    const { addCustomerComponent, setAddCustomerComponent, addCustomerComponentIsComplete } = customerContextUse()
    
    const setColourOfHeader = (index: number, isComplete: boolean): string => {
        if (isComplete){
            return themeColour
        }

        if (addCustomerComponent === index) {
            return themeColour
        } else {
            return "#707072"
        } 
    }
    const handleComponentHeaderClick = (index: number, isComplete: boolean) => {
        if (isComplete){
            setAddCustomerComponent(index)
        }
    }
    return <DashboardFrame routeMap={[{ name: "Customer Management", path: customerPageRoute }, 
                                        { name: "Add New Customer", path: "" }]}>
            <div className="mt-10 space-y-5">
                {!isMobile && <div className="text-xl flex items-center gap-2">
                    <div onClick={() => redirect(customerPageRoute)} className="bg-white p-3 flex items-center justify-center cursor-pointer hover:opacity-85"><FaChevronLeft /></div>
                    <h2 className="font-semibold text-2xl">Add New Customer</h2>
                </div>}
                {!isMobile && <div className="flex gap-10 items-center bg-white p-3 mt-5 rounded-md">
                    {headings.map((item, index) => {
                            const key = ["first", "second", "third", "fourth"][index] as keyof typeof addCustomerComponentIsComplete;
                            const isComplete = addCustomerComponentIsComplete[key];
                        return(
                            <div style={{
                                color: setColourOfHeader(index, isComplete),
                            }} key={index} className="flex items-center gap-3 whitespace-nowrap" onClick={() => handleComponentHeaderClick(index, isComplete)}>
                                {!isComplete && (addCustomerComponent === index ? <FaRegCircleDot className="cursor-pointer" /> : <FaRegCircle className="cursor-pointer"/>)}
                                {isComplete && <FaCheckCircle />}
                                <p className="cursor-pointer">{item}</p>
                                {(index !== headings.length - 1) && <hr className="w-10 border-1 border-[#EAEAEA]" />}
                            </div>
                        )
                    })}
                </div>}
                <div className="mt-5 mb-20 md:w-[30rem]">
                    { addCustomerComponent === 0 && <AddNewCustomerDetails /> }
                    { addCustomerComponent === 1 && <AddBankDetails /> }
                    { addCustomerComponent === 2 && <AddPaymentPreferences /> } 
                    { addCustomerComponent === 3 && <ReviewAddNewCustomer /> }
                </div>
            </div>
    </DashboardFrame>
}