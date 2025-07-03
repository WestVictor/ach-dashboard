import { forwardRef, InputHTMLAttributes } from "react"

interface CustomInputProp extends InputHTMLAttributes<HTMLInputElement>{
    label?: string,
    note?: string,
    placeholder?: string,
    icon?: React.ReactNode,
    space?: boolean,
    labelClassName?: string,
    innerDivClassname?: string,
    className?: string
}

const Input = forwardRef<HTMLInputElement, CustomInputProp>(({label, note, placeholder, icon, className, space, labelClassName, innerDivClassname, ...props}, ref) =>{
    return(
        <div>
            <div className={`${space && "space-y-2" }`}>
                <p className={`${!labelClassName && "text-sm"} ${labelClassName}`}>{label}</p>
                <div className={`flex items-center border border-stone-300 px-2 z-10 bg-white text-black rounded-lg ${icon && "gap-2"} ${innerDivClassname}`}>
                    <span className="text-[#037B3F]">{icon}</span>
                    <input ref={ref} className={`border-0 p-2 outline-0 w-full ${className}`} type="text" placeholder={placeholder || "Type something here"} {...props} />
                </div>           
            </div>       
            <div className="text-xs text-stone-400">{note}</div>      
        </div>
    )
})

Input.displayName = 'Input';

export default Input