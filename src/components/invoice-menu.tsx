"use client"
import { BsDownload, BsThreeDotsVertical } from "react-icons/bs";
import { MdOutlinePayment } from "react-icons/md";
import { GrView } from "react-icons/gr";
import { FaRegEdit } from "react-icons/fa";
import { useState } from "react";
import { Invoice, InvoiceStatus } from "@/pages/InvoicePages/interface/invoice-interface";
import { useRouter } from "next/navigation";
import { editInvoiceRoute, viewInvoiceRoute } from "@/utils/routeMap";

export default function InvoiceMenu({ status, invoice }: { status: InvoiceStatus, invoice: Invoice }) {
    const router = useRouter()
    const [ toggleInvoiceMenu, setToggleInvoiceMenu ] = useState(false)

    const handlePayInvoice = async() => {
        try {
            const res = await fetch("/api/invoice/pay-invoice", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(invoice)
            })

            if(res.ok){
                // notification
                window.location.reload()
            }
        } catch (error) {
            console.log(error)
        }
    }

    const handleViewInvoice = () => {
        router.push(`${viewInvoiceRoute}/${invoice._id}`)
    }

    const handleEditInvoice = () => {
        router.push(`${editInvoiceRoute}/${invoice._id}`)
    }

    const handleDownloadInvoice = () => {
        router.push(`${viewInvoiceRoute}/${invoice._id}?download=true`)
    }
    
    return(
        <div className="relative cursor-pointer">
            <div onClick={() => setToggleInvoiceMenu(prev => !prev)}><BsThreeDotsVertical /></div>
            {toggleInvoiceMenu && <div className="absolute top-5 right-20 p-3 z-10 bg-white rounded-lg shadow-lg w-48 border border-stone-300 *:p-2 *:flex *:items-center *:gap-2 *:hover:bg-stone-100 *:border-b *:border-stone-200">
                {(status == "pending" || status == "overdue") && <div onClick={handlePayInvoice}>
                    <MdOutlinePayment />
                    <p>Pay</p>
                </div>}
                {(status == "pending" || status == "overdue") && <div onClick={handleViewInvoice}>
                    <GrView />
                    <p>View</p>
                </div>}
                {(status == "paid") && <div>
                    <MdOutlinePayment />
                    <p>Set Reminder</p>
                </div>}
                <div onClick={handleEditInvoice}>
                    <FaRegEdit />
                    <p>Edit</p>
                </div>
                <div onClick={handleDownloadInvoice}>
                    <BsDownload />
                    <p>Download Invoice</p>
                </div>
            </div>}
        </div>

    )
}