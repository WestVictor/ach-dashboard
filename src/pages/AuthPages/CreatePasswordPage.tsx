"use client"
import AuthFrame from "@/components/auth-frame";
import Button from "@/components/button";
import PasswordInput from "@/components/password-input";
import { passwordRegex } from "@/utils/data";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Oval from "react-loading-icons/dist/esm/components/oval";
import { CiCircleAlert, CiCircleCheck } from "react-icons/ci";
import { loginRoute } from "@/utils/routeMap";
import ErrorMessage from "@/components/error-message";

export default function CreatePasswordPage(){
    const searchParams = useSearchParams()
    const email = searchParams?.get("email")
    const router = useRouter()

    const [ input, setInput ] = useState({ password: "", confirmPassword: ""})
    const [ isLoading, setIsLoading ] = useState(false)
    const [ errorMessage, setErrorMessage ] = useState("")
    const [ changePasswordSuccess, setChangePasswordSuccess ] = useState(false)

    useEffect(() => {
        if (!passwordRegex.test(input.password)){
            setErrorMessage(("Must be 8+ characters include a number and special character"))
        } else if (input.password !== input.confirmPassword) {
            setErrorMessage(("Passwords must be the same"))
        } else {
            setErrorMessage((""));
        }
    }, [input.password, input.confirmPassword])

    const handleSubmit = async(e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault()
        setIsLoading(true)

        if (errorMessage !== ""){
            setIsLoading(false)
            return
        }

        try {
            const res = await fetch("/api/auth/login/create-password", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password: input.password })
            })

            const data = await res.json()

            if (res.ok){
                router.push(loginRoute)
                setIsLoading(false)
                setErrorMessage("")
                setChangePasswordSuccess(true)
            } else {
                setIsLoading(false)
                setErrorMessage(data.message)
            }
        } catch (error) {
            setIsLoading(false)
            console.log(error)
        }
    }
    return (
        <AuthFrame>
            { changePasswordSuccess ?
                <div className="flex flex-col items-center text-center space-y-5 w-2/3">
                    <span><svg width="53" height="53" viewBox="0 0 53 53" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="26.4987" cy="26.5001" r="25.5968" fill="url(#paint0_linear_6057_932)"/><path d="M38.7793 18.0479L22.9107 33.9164L15.6978 26.7034" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><defs><linearGradient id="paint0_linear_6057_932" x1="4.23807" y1="85.9213" x2="95.9479" y2="75.8243" gradientUnits="userSpaceOnUse"><stop stop-color="#009689"/><stop offset="1" stop-color="#05DF72"/></linearGradient></defs></svg></span>

                    <h2 className="text-2xl font-bold">Password Successfully Updated</h2>
                    <p className="text-sm">You can now log in with your new password.</p>

                    <Button className={`w-full flex justify-center hover:opacity-70`} onClick={() => router.push("/auth/login")}>{isLoading ? <Oval height={20} width={20} speed={.5} /> : "Go to Login"}</Button>

                </div>
                : 
                <div className="space-y-5 w-2/3">
                    <div className="space-y-2">
                        <h2 className="text-xl font-bold">Create a New Password</h2>
                        <p className="text-sm">Your new password must be strong and different from previous passwords.</p>                        
                    </div>
                    <PasswordInput label="New Password" placeholder="Enter a new password" onChange={(e) => setInput(prev => ({ ...prev, password: e.target.value.trim() }))} />
                    
                    <PasswordInput label="Confirm Password" placeholder="Re-enter password" onChange={(e) => setInput(prev => ({ ...prev, confirmPassword: e.target.value.trim() }))} />
                    
                    <ErrorMessage errorMessage={errorMessage}/>
                    <Button className={`w-full flex justify-center ${errorMessage !== "" ? 'opacity-50 hover:opacity-50' : 'hover:opacity-70'}`} disabled={errorMessage !== ""} onClick={(e) => handleSubmit(e)}>{isLoading ? <Oval height={20} width={20} speed={.5} /> : "Change Password"}</Button>
                    {/* <div className="text-xs text-[#DD2C2F0D]/50 flex items-center gap-3"><span><CiCircleAlert /></span><span>{message}</span></div> */}
                </div>
            }
        </AuthFrame>
    )
}