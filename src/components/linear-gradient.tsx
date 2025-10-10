import { themeColour } from "@/utils/data"
import { forwardRef } from "react"

interface gradientUnits {
    from?: string,
    to?: string,
    className?: string,
    outline?: boolean,
    href?: string,
    children: React.ReactNode
}

const LinearGradient = forwardRef<HTMLDivElement, gradientUnits>(({from=themeColour, to="#05DF72", children, className, outline, href, ...props}, ref) => {
    return(
        <div
            ref={ref}
            className={`${className} whitespace-nowrap flex items-center justify-center 
                py-3 px-5 md:py-3 md:px-5 sm:py-2 sm:px-3 
                rounded-xl cursor-pointer hover:opacity-85 
                text-sm sm:text-base 
                ${outline 
                    ? 'text-[#009689] bg-white border-[1.5px] border-[#009689]' 
                    : `text-white bg-gradient-to-r from-[${from}] to-[${to}]`
                }`}
                {...props}
            >
            {children}
        </div>  
    )
})

export default LinearGradient