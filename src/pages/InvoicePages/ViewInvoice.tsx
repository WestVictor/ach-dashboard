"use client"
import DashboardFrame from "@/components/dashboard-frame";
import TitleInputBox from "@/components/title-input-box";
import { invoicePageRoute } from "@/utils/routeMap";
import { redirect } from "next/navigation";
import { FaChevronLeft } from "react-icons/fa";
import { Invoice, LineItem } from "./interface/invoice-interface";
import { formatCurrency } from "@/utils/helpers";
import { Types } from "mongoose";
import { useEffect, useState } from "react";
import { getUser } from "@/context/UserContext";

export default function ViewInvoice({ id, download }: { id: Types.ObjectId | string, download?: string | string[] | undefined}){
    const { setActiveNavItem } = getUser()
    
    useEffect(() => {
        setActiveNavItem(2)
    }, [])
    
    const [ invoice, setInvoice ] = useState<Invoice>()
    const [ pdfGenerated, setPdfGenerated ] = useState(false);

    useEffect(() => {
        const fetchInvoiceByID = async () => {
            const res = await fetch(`/api/invoice?id=${id}`)
            if (res.ok){
                const data = await res.json()
                setInvoice(data.invoice)
            }
        }
        fetchInvoiceByID()
    }, [])

    const generatePdf = async () => {
        const jsPDF = (await import("jspdf")).default
        const { toPng } = (await import("html-to-image"))

        const element = document.querySelector("#pdf-document") as HTMLElement;
        if (!element) return;

        const dataUrl = await toPng(element);
        const pdf = new jsPDF("p", "mm", "a4");
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();

        // create an image to read natural size
        const img = new Image();
        img.src = dataUrl;

        img.onload = () => {
            const imgWidth = img.width;
            const imgHeight = img.height;

            // scale proportionally
            const ratio = Math.min(pageWidth / imgWidth, pageHeight / imgHeight);
            const printWidth = imgWidth * ratio;
            const printHeight = imgHeight * ratio;

            const marginX = (pageWidth - printWidth) / 2;
            const marginY = (pageHeight - printHeight) / 2;

            pdf.addImage(dataUrl, "PNG", marginX, marginY, printWidth, printHeight)
            pdf.save(`${invoice?.nameOfCustomer}_invoice.pdf`);
        }
    }
    useEffect(() => {
        const shouldGeneratePdf = download && invoice && !pdfGenerated;

        if (shouldGeneratePdf) {
            setTimeout(() => {
                generatePdf()
                setPdfGenerated(true)
            }, 500);
        }
    }, [invoice, download, pdfGenerated]);

    return(
        <DashboardFrame routeMap={[{ name: "View Invoice", path: ""}]}>
            <div className="mt-10 space-y-5">
                <div className="text-xl flex items-center gap-2">
                    <div onClick={() => redirect(invoicePageRoute)} className="bg-white p-3 flex items-center justify-center cursor-pointer hover:opacity-85"><FaChevronLeft /></div>
                    <div>
                        <h2 className="font-semibold text-2xl">View Invoice</h2>
                    </div>
                </div>
                <div className="mb-20 md:w-96" id="pdf-document">
                    <div className="bg-white p-5 rounded-lg space-y-5">
                        <h2 className="font-semibold w-full">Invoice for {invoice?.nameOfCustomer}</h2>
                        
                        <div className={`space-y-2 mt-3`}>
                            <TitleInputBox title="Name" input={invoice?.nameOfCustomer}/>
                            <TitleInputBox title="Email" input={invoice?.customerEmail} capitalize={false} />
                            <TitleInputBox title="Billing Address" input={invoice?.billingAddress} />
                            <TitleInputBox title="Invoice Number" input={invoice?.invoiceNumber}/>
                            <TitleInputBox title="Issue Date" input={invoice?.issueDate}/>
                            <TitleInputBox title="Due Date" input={invoice?.dueDate}/>
                            <TitleInputBox title="First Billing Date" input={invoice?.firstBillingDate}/>

                            <TitleInputBox title="Line Items" input={
                                invoice?.lineItems?.map(({name, quantity, unitPrice, total}: LineItem, index) => (
                                    <div key={index}>
                                        <h1 className="font-bold text-md">Item {index+1}</h1>
                                        <li>Name: {name}</li>
                                        <li>Quantity: {quantity}</li>
                                        <li>Unit Price: {unitPrice}</li>
                                        <li>Total: {total}</li>
                                    </div>
                                ))}
                            />
                            <TitleInputBox title="Grand Total" input={formatCurrency(invoice?.grandTotal ?? 0)}/>
                            <TitleInputBox title="Payment Method" input={invoice?.paymentMethod}/>
                            <TitleInputBox title="Billing Cycle" input={invoice?.billingCycle ?? "Once"}/>
                            <TitleInputBox title="Status" input={invoice?.status}/>
                        </div>
                    </div>
                </div>
            </div>            
        </DashboardFrame>
    )
}