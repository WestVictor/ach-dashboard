"use client"
import { formatCurrency } from "@/utils/helpers";
import { useState } from "react";
import { IoMdClose } from "react-icons/io";

export default function PaymentSuccessNotification({amount, name, className}: {amount: number, name: string, className?: string}){
    const [ makeHidden, setMakeHidden ] = useState(false)

    return(
        !makeHidden && <div className={`flex items-center gap-3 bg-white shadow-xl w-80 p-3 ${className}`}>
            <div><svg width="43" height="44" viewBox="0 0 43 44" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="21.2559" cy="22.002" r="21.2559" fill="#E6FCF1"/><path d="M17.4012 22.0025L19.8483 24.4151L25.3542 18.9867M15.3625 12.1334C16.346 12.056 17.2797 11.6747 18.0307 11.0437C19.7831 9.57136 22.3605 9.57136 24.1129 11.0437C24.8639 11.6747 25.7976 12.056 26.7811 12.1334C29.0762 12.3139 30.8988 14.1108 31.0819 16.3736C31.1604 17.3433 31.5472 18.2638 32.1871 19.0042C33.6805 20.7319 33.6805 23.2731 32.1871 25.0008C31.5472 25.7412 31.1604 26.6617 31.0819 27.6314C30.8988 29.8942 29.0762 31.6911 26.7811 31.8716C25.7976 31.949 24.8639 32.3303 24.1129 32.9613C22.3605 34.4336 19.7831 34.4336 18.0307 32.9613C17.2797 32.3303 16.346 31.949 15.3625 31.8716C13.0673 31.6911 11.2448 29.8942 11.0617 27.6314C10.9832 26.6617 10.5964 25.7412 9.95648 25.0008C8.46308 23.2731 8.46308 20.7319 9.95648 19.0042C10.5964 18.2638 10.9832 17.3433 11.0617 16.3736C11.2448 14.1108 13.0673 12.3139 15.3625 12.1334Z" stroke="#049E51" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
            <div className="space-y-2">
                <p className="font-semibold">Sent Successfully</p>
                <p>Your payment of <span className="font-semibold">{formatCurrency(amount)}</span> to <span className="font-semibold">{name}</span> has been successfully initiated.</p>
            </div>
            <div className="text-xl cursor-pointer" onClick={() => setMakeHidden(true)}><IoMdClose /></div>
        </div>
    )
}