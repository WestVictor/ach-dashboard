"use client"
import { BsDownload, BsThreeDotsVertical } from "react-icons/bs";
import { MdOutlinePayment } from "react-icons/md";
import { GrView } from "react-icons/gr";
import { FaRegEdit } from "react-icons/fa";
import { useState } from "react";
import { InvoiceStatus } from "@/pages/InvoicePages/interface/invoice-interface";

export default function InvoiceMenu({ status }: { status: InvoiceStatus }) {
    const [ toggleInvoiceMenu, setToggleInvoiceMenu ] = useState(false)

    return(
        <div className="relative cursor-pointer" onClick={() => setToggleInvoiceMenu(prev => !prev)}>
            <BsThreeDotsVertical />
            {toggleInvoiceMenu && <div className="absolute top-5 right-20 p-3 z-10 bg-white rounded-lg shadow-lg w-48 border border-stone-400 *:py-1 *:flex *:items-center *:gap-2">
                {(status == "pending" || status == "overdue") && <div>
                    <MdOutlinePayment />
                    <p>Pay</p>
                </div>}
                {(status == "pending" || status == "overdue") && <hr className="border-stone-300"/>}
                {(status == "pending" || status == "overdue") && <div>
                    <GrView />
                    <p>View</p>
                </div>}
                {(status == "paid") && <div>
                    <MdOutlinePayment />
                    <p>Set Reminder</p>
                </div>}
                <hr className="border-stone-300"/>
                <div>
                    <FaRegEdit />
                    <p>Edit</p>
                </div>
                <hr className="border-stone-300"/>
                <div>
                    <BsDownload />
                    <p>Download Invoice</p>
                </div>
                <hr className="border-stone-300"/>
            </div>}
        </div>

    )
}