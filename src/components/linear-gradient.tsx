import { themeColour } from "@/utils/data"
import { forwardRef } from "react"

interface gradientUnits {
    from?: string,
    to?: string,
    className?: string,
    outline?: boolean,
    children: React.ReactNode
}

const LinearGradient = forwardRef<HTMLDivElement, gradientUnits>(({from=themeColour, to="#05DF72", children, className, outline, ...props}, ref) => {
    return(
        <div ref={ref} className={`py-3 px-5 rounded-xl ${outline ? `text-[#009689] bg-white border-[1.5] border-[#009689]` : `text-white bg-linear-to-r from-[${from}] to-[${to}]`} ${className}`} {...props}>
            {children}
        </div>
    )
})

export default LinearGradient