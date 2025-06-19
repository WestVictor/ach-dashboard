"use client"
import AuthFrame from "@/components/auth-frame";
import Button from "@/components/button";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import OtpInput from 'react-otp-input';
import Oval from "react-loading-icons/dist/esm/components/oval";
import { useAuth } from "@/context/AuthContext";
import { themeColour } from "@/utils/data";

export default function VerifyPage() {
    const searchParams = useSearchParams()
    const email = searchParams?.get("email")
    const router = useRouter()
    const { tempData } = useAuth()

    const [ otp, setOtp ] = useState("")
    const [ formIsValid, setFormIsValid ] = useState(false)
    const [ isLoading, setIsLoading ] = useState(false)
    const [ errorMessage, setErrorMessage ] = useState("")

    useEffect(() => {
        otp.length === 6 ? setFormIsValid(true) : setFormIsValid(false)
    }, [otp])

    const handleSubmit = async () => {
        try {
            setIsLoading(true)
            const res = await fetch('/api/auth/register/verify-otp', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    otp: otp
                })
            })
            const data = await res.json()

            if (res.ok){
                try {
                    const res = await fetch('/api/auth/register', {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            email: email
                        })
                    }) 

                    const data = await res.json()
                    if (res.ok){
                        setIsLoading(false)
                        router.push("/auth/login")
                    } else {
                        setErrorMessage(data.message)
                    }
                } catch (error) {
                    console.log(error)
                }
            } else {
                setIsLoading(false)
                setErrorMessage(data.message)
            }
        } catch (error) {
            setIsLoading(false)
            console.log(error)
        }
    }

    const handleResend = async () => {
        try {
            setErrorMessage("")
            const res = await fetch("/api/auth/register/resend-otp", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(email)
            })

            if (res.ok){
                try {
                    setErrorMessage("")
                    const res = await fetch('/api/auth/register/send-otp', {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(tempData)
                    }) 

                    const data = await res.json()

                    if(res.ok){
                        router.push(`/auth/register/verify-otp?email=${encodeURIComponent(tempData.email)}`)
                    } else{
                        setErrorMessage(data.message)
                    }
                } catch (error) {
                    console.log(error)
                }
            }    
        } catch (error) {
            console.log(error)
        }
    }

    return(
        <AuthFrame>
            <div className="space-y-5 w-4/5">
                <div className="space-y-2">
                    <h2 className="text-xl font-bold">Verify Your Email</h2>
                    <p className="text-sm">We&apos;ve sent a 6-digit code to <span className="font-bold">{email}</span>. Enter the code below to verify your account.</p>                        
                </div>
                <OtpInput
                    value={otp}
                    onChange={setOtp}
                    numInputs={6}
                    renderSeparator={<span className="mx-2 text-gray-500">-</span>}
                    renderInput={(props) => (
                        <input
                            {...props}
                            style={{ color: "black" }}
                            className="w-12 p-3 border-2 border-gray-300 rounded-lg text-black text-center text-lg font-medium focus:outline-none focus:border-green-500 transition duration-150 ease-in-out"
                        />
                    )}
                    inputStyle=""
                    containerStyle="w-full"
                />
                <p className="text-sm">Didn&apos;t receive a code? <span onClick={handleResend} className={`text-[#009689] cursor-pointer`}>Resend Code</span></p>
                <p className="text-red-800 text-xs">{errorMessage}</p>
                <Button className={`w-full flex justify-center ${formIsValid ? 'opacity-100 hover:opacity-70' : 'opacity-30 hover:opacity-30'}`} onClick={handleSubmit} disabled={!formIsValid}>{isLoading ? <Oval height={20} width={20} speed={.5} /> : "Verify and Continue"}</Button>
            </div>
        </AuthFrame>
    )
}
