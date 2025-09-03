"use client"
import AuthFrame from "@/components/auth-frame";
import Button from "@/components/button";
import Input from "@/components/input";
import { emailRegex, themeColour } from "@/utils/data";
import { verifyOTPRoute } from "@/utils/routeMap";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Oval from "react-loading-icons/dist/esm/components/oval";

export default function ForgotPage(){
    const [ input, setInput ] = useState({email: "", remember: false})
    const [ errorMessage, setErrorMessage ] = useState("")
    const [ isLoading, setIsLoading ] = useState(false)

    const router = useRouter()

    const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault()
        
        setIsLoading(true)

        if (!emailRegex.test(input.email)){
            setErrorMessage("Input a valid email")
            setIsLoading(false)
            return
        }

        try {
            const res = await fetch("/api/auth/login/forgot-password", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email: input.email })
            })

            const data = await res.json()

            if(res.ok){
                router.push(`${verifyOTPRoute}?email=${encodeURIComponent(input.email)}&is-forgot-password=true`)
                setIsLoading(false)
                setInput({email: "", remember: false})
            } else {
                setIsLoading(false)
                setErrorMessage(data.message)
            }
        } catch (error) {
            setIsLoading(false)
            console.log(error)
        }
    }

    return(
        <AuthFrame>
            <div className="space-y-5">
                <div className="space-y-2">
                    <h2 className="text-xl font-bold">Reset your Password</h2>
                    <p className="text-sm">Enter your registered email, and we will send you a reset link.</p>                        
                </div>
                <Input label="Email" placeholder="Enter your email" onChange={(e) => setInput(prev => ({...prev, email: e.target.value.trim().toLowerCase()}))} />

                <div className="text-sm flex justify-between">
                    <p onClick={() => setInput(prev => ({...prev, remember: !prev.remember}))} className="space-x-1 cursor-pointer"><input type="checkbox" onChange={(e) => setInput(prev => ({...prev, remember: !prev.remember}))} checked={input.remember} className={`bg-[#009689] cursor-pointer`}/><span>Remember me</span></p>
                </div>

                <p className="text-red-800 text-xs">{errorMessage}</p>

                <Button className="w-full hover:opacity-70 flex justify-center" onClick={(e) => handleSubmit(e)}>{isLoading ? <Oval height={20} width={20} speed={.5} /> : "Send Reset Link"}</Button>
                <p>Remember your password? <Link href="/auth/login" className={`text-[#009689]`}>Login</Link></p>
            </div>
        </AuthFrame>
    )
}