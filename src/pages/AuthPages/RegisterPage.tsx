"use client"
import AuthFrame from "@/components/auth-frame";
import Button from "@/components/button";
import Input from "@/components/input";
import PasswordInput from "@/components/password-input";
import Link from "next/link";
import { useEffect, useState } from "react";
import Oval from "react-loading-icons/dist/esm/components/oval";
import { FaCheckCircle } from "react-icons/fa";
import { emailRegex, passwordRegex } from "@/utils/data";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { verifyOTPRoute } from "@/utils/routeMap";

export default function RegisterPage() {
    const [ input, setInput ] = useState({fullName: "West", email: "victorwaribokowest@gmail.com", password: "Belema&uniben123", passwordCheck: "Belema&uniben123", referral: "", business: "", agreement: false})
    const [ message, setMessage ] = useState({emailMessage: "", passwordMessage: "", referralMessage: ""})
    const [ formIsValid, setFormIsValid ] = useState(false)
    const [ isLoading, setIsLoading ] = useState(false)
    const [ referralCodes, setReferralCodes ] = useState<string[]>()
    const [ referralIsValid, setReferralIsValid ] = useState(false)
    const [ errorMessage, setErrorMessage ] = useState("")

    const router = useRouter()

    useEffect(() => {
        const fetchCodes = async () => {
            const res = await fetch("/api/auth/user/referral-codes")

            if (res.ok){
                const data = await res.json()
                setReferralCodes(data.codes)
            }
        }
        fetchCodes()
    }, [])

    const { setTempData } = useAuth()

    useEffect(() => {
        if (!emailRegex.test(input.email)){
            setMessage(prev => ({...prev, emailMessage: "Input a valid email"}))
        } else {
            setMessage(prev => ({...prev, emailMessage: ""}))
        }
    }, [input.email])

    useEffect(() => {
        if (input.password !== "" && !passwordRegex.test(input.password)){
            setMessage(prev => ({...prev, passwordMessage:"Must be 8+ characters include a number and special character"}))
        } else if (input.password !== input.passwordCheck) {
            setMessage(prev => ({...prev, passwordMessage:"Passwords must be the same"}))
        } else {
            setMessage(prev => ({...prev, passwordMessage:""}));
        }
    }, [input.password, input.passwordCheck])

    useEffect(() => {
        if (referralCodes?.includes(input.referral)) {
            setReferralIsValid(true);
            setMessage(prev => ({ ...prev, referralMessage: "Success! You will receive a bonus reward after signing up" }));
        } else if (input.referral !== "") {
            setReferralIsValid(false);
            setMessage(prev => ({ ...prev, referralMessage: "Invalid code. Will not reflect" }));
        } else {
            setMessage(prev => ({ ...prev, referralMessage: "" }));
        }
    }, [input.referral]);

    useEffect(() => {
        if (
            input.fullName !== "" &&
            input.agreement === true &&
            message.emailMessage === "" &&
            message.passwordMessage === "" &&
            (input.referral === "" || referralIsValid)
        ) {
            setFormIsValid(true);
        } else {
            setFormIsValid(false);
        }
    }, [input.fullName, input.agreement, message, referralIsValid]);

    
    const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault()
        if(message.passwordMessage !== "" || message.emailMessage !== "" || !input.fullName){
            return
        }

        const formData = {
            fullName: input.fullName,
            email: input.email,
            password: input.password,
            referralCode: input.referral,
            business: input.business
        }

        try {
            setIsLoading(true)
            const res = await fetch('/api/auth/register/send-otp', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            }) 

            const data = await res.json()

            if(res.ok){
                setTempData(formData)
                router.push(`${verifyOTPRoute}?email=${encodeURIComponent(input.email)}`)

                setInput({fullName: "", email: "", password: "", passwordCheck: "", referral: "", business: "", agreement: false})
                setMessage({emailMessage: "", passwordMessage: "", referralMessage: ""})
                setErrorMessage("")
                setReferralIsValid(false)
                setIsLoading(false)
            } else{
                setIsLoading(false)
                setErrorMessage(data.message)
            }
        } catch (error) {
            console.log(error);   
        }
    }

  return (
    <AuthFrame>
        <div className="space-y-5">
            <div className="space-y-2">
                <h2 className="text-xl font-bold">Create Your Account</h2>
                <p className="text-sm">Get started with ACH payments in minutes.</p>                        
            </div>

            <form action="#" method="post" className="space-y-5">                
                <Input required label="Full Name" placeholder="John Wink" value={input.fullName} onChange={(e) => setInput(prev => ({...prev, fullName: e.target.value?.trim().toLowerCase()}))} autoFocus />

                <div>
                    <Input required label="Email" placeholder="test@test.com" value={input.email} onChange={(e) => setInput(prev => ({...prev, email: e.target.value?.trim().toLowerCase()}))} />
                    <p className="text-xs text-[#037B3F]">{message.emailMessage}</p>
                </div>

                <PasswordInput required label="Password" value={input.password} onChange={(e) => setInput(prev => ({...prev, password: e.target.value.trim()}))} />
                
                <div>
                    <PasswordInput required label="Re Enter Password" value={input.passwordCheck} onChange={(e) => setInput(prev => ({...prev, passwordCheck: e.target.value.trim()}))} />
                    <p className="text-xs text-[#037B3F]">{message.passwordMessage}</p>
                </div>

                <div>
                    <Input label="Referral Code (Optional)" placeholder="Enter Referral Code" value={input.referral} onChange={(e) => setInput(prev => ({...prev, referral: e.target.value }))} icon={referralIsValid && <FaCheckCircle />} />
                    <p className="text-xs text-[#037B3F]">{message.referralMessage}</p>
                </div>

                <Input label="Business Name (If Applicable)" placeholder="Enter Business Name" value={input.business} onChange={(e) => setInput(prev => ({...prev, business: e.target.value }))} />
                    
                <div className="text-sm flex justify-between">
                    <p onClick={(e) => setInput(prev => ({...prev, agreement: !prev.agreement}))} className="space-x-1 cursor-pointer">
                        <input type="checkbox" onChange={(e) => setInput(prev => ({...prev, agreement: !prev.agreement}))} checked={input.agreement} className={`bg-[#009689] cursor-pointer`}/>
                        <span>I agree to the <span className={`text-[#009689]`}>Terms & Conditions and Privacy Policy</span></span>
                    </p>
                </div>

                <p className="text-red-800 text-xs">{errorMessage}</p>
                <Button className={`w-full flex justify-center ${formIsValid ? 'opacity-100 hover:opacity-70' : 'opacity-30 hover:opacity-30'}`} onClick={(e) => handleSubmit(e)} disabled={!formIsValid}>{isLoading ? <Oval height={20} width={20} speed={.5} /> : "Create Account"}</Button>
                <p className="text-sm">Already have an account? <Link href="/auth/login" className={`text-[#009689]`}>Log In</Link></p>
            </form>
        </div> 
    </AuthFrame>
  )
}