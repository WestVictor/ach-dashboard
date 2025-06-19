import { forwardRef, InputHTMLAttributes } from "react"

interface CustomInputProp extends InputHTMLAttributes<HTMLInputElement>{
    label?: string,
    note?: string,
    placeholder?: string,
    icon?: React.ReactNode
}

const Input = forwardRef<HTMLInputElement, CustomInputProp>(({label, note, placeholder, icon, ...props}, ref) =>{
    return(
        <div>
            <div className="space-y-2 text-sm">
                <p className="text-sm">{label}</p>
                <div className="flex items-center border border-stone-300 px-2 z-10 bg-white text-black rounded-lg">
                    <input ref={ref} className="border-0 p-2 outline-0 w-full" type="text" placeholder={placeholder || "Type something here"} {...props} />
                    <span className="text-[#037B3F]">{icon}</span>
                </div>           
            </div>       
            <div className="text-xs text-stone-400">{note}</div>      
        </div>
    )
})

Input.displayName = 'Input';

export default Input