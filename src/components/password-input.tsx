"use client"
import { forwardRef, InputHTMLAttributes, useState } from "react"
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";


interface CustomInputProp extends InputHTMLAttributes<HTMLInputElement>{
    label?: string,
    note?: string,
    placeholder?: string
}

const PasswordInput = forwardRef<HTMLInputElement, CustomInputProp>(({label, note, placeholder, ...props}, ref) => {
    const [ passwordIsVisible, setPassordIsVisible ] = useState(false)
    
    return(
        <div>
            <div className="space-y-2 text-sm">
                <p className="text-sm">{label}</p>
                <div className="flex items-center border border-stone-300 rounded-lg px-2 mx-auto md:m-0 text-xs md:text-base">
                    <input ref={ref} className="border-0 p-2 outline-0 w-full" type={passwordIsVisible ? "text" : "password"} name="search" placeholder="password" {...props} />
                    <span onClick={() => setPassordIsVisible(prev => !prev)} className="cursor-pointer ml-auto">{passwordIsVisible ? <FaRegEye /> : <FaRegEyeSlash />}</span>
                </div>         
            </div>       
            <div className="text-xs text-stone-400">{note}</div>      
        </div>
    )
})

PasswordInput.displayName = 'PasswordInput';

export default PasswordInput