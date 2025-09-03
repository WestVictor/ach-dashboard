"use client"
import AuthFrame from "@/components/auth-frame";
import Button from "@/components/button";
import Input from "@/components/input";
import PasswordInput from "@/components/password-input";
import { getUser } from "@/context/UserContext";
import { dashboardRoute } from "@/utils/routeMap";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Oval from "react-loading-icons/dist/esm/components/oval";

export default function LoginPage() {
    const [ input, setInput ] = useState({email: "victorwaribokowest@gmail.com", password: "Belema&uniben123", remember: false})
    const [ isLoading, setIsLoading ] = useState(false)
    const [ errorMessage, setErrorMessage ] = useState("")
    const [ isLoginAccurate, setLoginIsAccurate ] = useState(false)

    const router = useRouter()

    const { fetchUserData } = getUser()
    
    const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault()
        setErrorMessage("")

        try {
            setIsLoading(true)
            const res = await fetch("/api/auth/login", {
                method: "post",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: input.email,
                    password: input.password
                })
            })

            const data = await res.json()

            if(res.ok){
                router.push(dashboardRoute)
                fetchUserData()
                setIsLoading(false)
                setInput({email: "", password: "", remember: false})
                setLoginIsAccurate(true)
            } else {
                setIsLoading(false)
                setErrorMessage(data.message)
            }
        } catch (error) {
            console.log(error)
        }

    }
  return (
    <AuthFrame>
        {isLoginAccurate ? 
            <div className="flex flex-col items-center text-center space-y-5 w-2/3">
                <span><svg width="25" height="25" viewBox="0 0 53 53" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="26.4987" cy="26.5001" r="25.5968" fill="url(#paint0_linear_6057_932)"/><path d="M38.7793 18.0479L22.9107 33.9164L15.6978 26.7034" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><defs><linearGradient id="paint0_linear_6057_932" x1="4.23807" y1="85.9213" x2="95.9479" y2="75.8243" gradientUnits="userSpaceOnUse"><stop stop-color="#009689"/><stop offset="1" stop-color="#05DF72"/></linearGradient></defs></svg></span>

                <h2 className="text-2xl font-bold">Login Successful</h2>
                <p className="text-sm">Getting you in...</p>
            </div>
        : <div className="space-y-5">
            <div className="space-y-2">
                <h2 className="text-xl font-bold">Welcome Back</h2>
                <p className="text-sm">Securely access your account to manage payments.</p>                        
            </div>

            <form action="#" method="post" className="space-y-5">
                <Input label="Email" placeholder="test@test.com" value={input.email} onChange={(e) => setInput(prev => ({...prev, email: e.target.value?.trim().toLowerCase()}))} autoFocus autoComplete="email" />
                <PasswordInput label="Password" value={input.password} onChange={(e) => setInput(prev => ({...prev, password: e.target.value.trim()}))} />
                    
                <div className="text-sm flex justify-between">
                    <p onClick={(e) => setInput(prev => ({...prev, remember: !prev.remember}))} className="space-x-1 cursor-pointer"><input type="checkbox" onChange={(e) => setInput(prev => ({...prev, remember: !prev.remember}))} checked={input.remember} className={`bg-[#009689] cursor-pointer`}/><span>Remember me</span></p>
                    <Link href="/auth/login/forgot-password" className={`text-[#009689] cursor-pointer`}>Forgot Password?</Link>
                </div>

                <p className="text-red-800 text-xs">{errorMessage}</p>
                <Button className="w-full flex justify-center hover:opacity-70" onClick={(e) => handleSubmit(e)}>{isLoading ? <Oval height={20} width={20} speed={.5} /> : "Login"}</Button>
                <p className="text-sm">Don&apos;t have an account yet? <Link href="/auth/register" className={`text-[#009689]`}>Sign Up</Link></p>
            </form>
        </div> }
    </AuthFrame>
  )
}