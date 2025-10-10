import { Transaction } from "@/pages/TransactionPages/interface/transaction-interface";
import TitleInputBox from "./title-input-box";
import { formatCurrency, formatDate, formatTime, handleCustomerEmailToBankInfo, handleCustomerEmailToName, maskAccountInfo } from "@/utils/helpers";
import { transactionContextUse } from "@/context/TransactionContext";
import { MdCancel, MdOutlinePending } from "react-icons/md";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { themeColour } from "@/utils/data";
import LinearGradient from "./linear-gradient";

export type Action = "refund" | "void"

export default function TransactionDetails(props: Transaction){
    window.scrollTo({ top: 0, behavior: "smooth" });

    const { customerDetails, setShowTransactionDetails, setShowTransactionAction }  = transactionContextUse()

    const handleTakeAction = async (action: Action) => {
        if (action === "void"){
            setShowTransactionAction((prev: any)=> ({...prev, void: true}))
        } else {
            setShowTransactionAction((prev: any)=> ({...prev, refund: true}))
        }
        setShowTransactionDetails(false)
    }
    
    return(
        <div className="absolute right-0 bg-white shadow-lg space-y-6 w-96 p-5 top-20">
            <div className="flex items-center justify-between">
                <h1 className="font-semibold text-lg">Transaction Details</h1>
                <MdCancel className="text-lg cursor-pointer" onClick={() => setShowTransactionDetails(false)} />
            </div>
            <TitleInputBox title="Customer Name" input={handleCustomerEmailToName(props.customerEmail, customerDetails) ?? ''}/>
            <TitleInputBox title="Amount" input={formatCurrency(props.amount)}/>
            <TitleInputBox title="Status" input={
                <div style={{color: props.status == "paid" ? themeColour : "#9f0712"}} className="flex items-center gap-1">{props.status == "paid" ? <IoMdCheckmarkCircleOutline className="text-lg" /> : <MdOutlinePending className="text-lg" />} <p>{props.status == "paid" ? "Completed" : "Not Completed"}</p></div>
            }/>
            <TitleInputBox title="Payment Method" input={maskAccountInfo(props.paymentMethod)}/>
            <TitleInputBox title="Date & Time" input={`${formatDate(props.date, true)} - ${formatTime(props.date)}`}/>
            <TitleInputBox title="Bank Account Info" input={handleCustomerEmailToBankInfo(props.customerEmail, customerDetails)}/>
            <TitleInputBox title="Transaction Description" input={props.description}/>

            <div className="mt-10 flex items-center justify-between gap-10 *:w-full">
                <div onClick={() => handleTakeAction("refund")}><LinearGradient outline>Refund</LinearGradient></div>
                <div onClick={() => handleTakeAction("void")}><LinearGradient><div className="font-semibold">Void</div></LinearGradient></div>
            </div>
        </div>
    )
}