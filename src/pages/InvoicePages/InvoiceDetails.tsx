"use client"
import Input from "@/components/input"
import { invoiceContextUse } from "@/context/InvoiceContext"
import { formatCurrency } from "@/utils/helpers"
import { useEffect, useState } from "react"
import { FaMinus, FaPlus } from "react-icons/fa"
import { Invoice, ListItem } from "./interface/invoice-interface"
import ResetContinueButton from "@/components/reset-continue-buttons"
import ErrorMessage from "@/components/error-message"

export default function InvoiceDetails(){
    const [ errorMessage, setErrorMessage ] = useState("")

    const { invoiceData, setInvoiceData, setComponentPage, setComponentIsComplete, listItemsData, setListItemsData } = invoiceContextUse()

    const listItemsLength = listItemsData?.length;

    const handleListItemsChange = (index: number, key: keyof ListItem, value: string | number) => {
        setListItemsData((prev: any) => {
            const updated = [...prev];
            const item = { ...updated[index], [key]: value };
            item.total = (item.quantity ?? 0) * (item.unitPrice ?? 0);
            updated[index] = item;
            return updated;
        })
    }

    useEffect(() => {
        const total = listItemsData?.reduce(
            (sum: any, item: any) => sum + (item.quantity * item.unitPrice),
            0
        );
        setInvoiceData((prev: Invoice) => ({...prev, listItems: listItemsData, grandTotal: total}))
    }, [listItemsData])

    useEffect(() => {
        setListItemsData((prev: any) => {
            const newData = [...(prev || [{ name: "", quantity: 0, unitPrice: 0, total: 0 }])];
            if (newData.length < listItemsLength) {
                for (let i = newData.length; i < listItemsLength; i++) {
                    newData.push({ name: "", quantity: 0, unitPrice: 0, total: 0 });
                }
            } else if (newData.length > listItemsLength) {
                newData.length = listItemsLength;
            }
            return newData;
        });
    }, []);

    const addListItem = () => {
        setListItemsData((prev: any) => [
            ...prev,
            { name: "", quantity: 0, unitPrice: 0, total: 0 }
        ]);
    };

    const removeListItem = () => {
        setListItemsData((prev: any) => prev.slice(0, -1));
    };

    const handleResetForm = () => {
        setInvoiceData((prev: Invoice) => ({ ...prev, issueDate: undefined, dueDate: undefined }))
        setListItemsData([{ name: "", quantity: 0, unitPrice: 0, total: 0 }])
    }

    const handleContinueButton = () => {
        const isListInvalid = 
            listItemsData?.length === 0 || 
            listItemsData?.some((item: any) => 
                !item.name.trim() ||
                item.quantity === 0 ||
                item.unitPrice === 0
            );

        if ((invoiceData.issueDate === undefined) || (invoiceData.dueDate === undefined) || isListInvalid){
            setErrorMessage("All fields must be completed before proceeding")
        } else {
            setErrorMessage("")
            setComponentPage(2)
            setComponentIsComplete((prev: any) => ({...prev, second: true}))
        }
    }

    return(
        <div className="mb-20 w-[120%]">
            <div className="bg-white p-5 rounded-md">
                <h2 className="font-semibold w-full">Invoice Details</h2>
                <div className="space-y-4 mt-3">
                    <div className="space-y-2">
                        <p className=" text-stone-400 text-xs">Invoice Number</p>
                        <p className="bg-stone-100 p-2 rounded-md">#{invoiceData?.invoiceNumber} (Auto-Generated)</p>
                    </div>
                    <div className="space-y-2">
                        <p className="text-stone-400 text-xs">Issue Date</p>
                        <div className={`flex items-center border border-stone-300 px-2 z-10 bg-white text-black rounded-lg gap-2`}>
                            <input value={invoiceData.issueDate ?? ""} onChange={(e) => setInvoiceData((prev: Invoice) => ({...prev, issueDate: e.target.value}))} className={`border-0 p-2 outline-0 w-full`} type="date" placeholder="MM/DD/YYYY" />
                        </div>           
                    </div>
                    <div className="space-y-2">
                        <p className="text-stone-400 text-xs">Due Date</p>
                        <div className={`flex items-center border border-stone-300 px-2 z-10 bg-white text-black rounded-lg gap-2`}>
                            <input value={invoiceData.dueDate ?? ""} onChange={(e) => setInvoiceData((prev: Invoice) => ({...prev, dueDate: e.target.value}))} className={`border-0 p-2 outline-0 w-full`} type="date" placeholder="MM/DD/YYYY" />
                        </div>
                    </div>
                    <div className="p-2 rounded-md border border-stone-300">
                        <h2 className="font-semibold">Line Items</h2>
                        <div className="flex justify-between items-center *:text-center *:w-1/4 text-xs mt-5">
                            <p>Item Name</p>
                            <p>Quantity</p>
                            <p>Unit Price</p>
                            <p>Total</p>
                        </div>
                        {invoiceData?.listItems?.map((item: ListItem, i: number) => (
                            <div key={i}>
                                <div className="flex justify-between items-center *:text-center *:w-1/4 text-xs mt-5 gap-4">
                                    <Input 
                                        value={item.name}
                                        placeholder=" "
                                        onChange={(e) => handleListItemsChange(i, "name", e.target.value)}
                                    />
                                    <Input 
                                        type="number"
                                        value={item.quantity}
                                        placeholder=" "
                                        onChange={(e) => handleListItemsChange(i, "quantity",  parseFloat(e.target.value) || 0)}
                                    />
                                    <Input 
                                        type="number"
                                        value={item.unitPrice}
                                        placeholder=" "
                                        onChange={(e) => handleListItemsChange(i, "unitPrice",  parseFloat(e.target.value) || 0)}
                                    />
                                    <div className="font-semibold">
                                        {formatCurrency(item.total)}
                                    </div>
                                </div>
                            </div>
                        ))}
                        <div className="flex items-center gap-2 *:bg-stone-100 *:p-2 *:mt-2 *:rounded-md *:w-fit *:cursor-pointer">
                            <div onClick={addListItem}>
                                <FaPlus />
                                {/* () => setListItemsCount(prev => prev + 1) */}
                            </div>
                            {listItemsData?.length > 1 && (
                                <div onClick={removeListItem}>
                                    <FaMinus />
                                    {/* () => setListItemsCount(prev => Math.max(1, prev - 1)) */}
                                </div>
                            )}
                        </div>
                        <div className="mt-5 flex items-center gap-3">
                            <h2 className="font-semibold">Total Amount: </h2>
                            <p>{formatCurrency(invoiceData?.grandTotal)}</p>
                        </div>                            
                    </div>
                </div>
                <ErrorMessage errorMessage={errorMessage} />
            </div>
            <ResetContinueButton handleContinueButton={handleContinueButton} handleResetForm={handleResetForm} />
        </div>
    )
}
