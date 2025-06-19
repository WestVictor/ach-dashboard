"use client"

import { useEffect } from "react"

export default function TransactionPage(){

    const handleTrans = async () => {
        try {
            const res = await fetch("/api/transactions", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            })
            const data = await res.json()
            console.log(data)
        } catch (error) {
            console.log(error)
        }
    }
    
    useEffect(() => {
        handleTrans()
    }, [])

    return(
        <div>Trans</div>
    )
}