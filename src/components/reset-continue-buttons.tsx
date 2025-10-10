import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import LinearGradient from "./linear-gradient";
import { ReactNode } from "react";
import { useAuth } from "@/context/AuthContext";

interface ResetContinueInterface {
    handleResetFormButton: React.MouseEventHandler<HTMLDivElement>, 
    handleContinueButton: React.MouseEventHandler<HTMLDivElement>,
    handlePreviousButton?: React.MouseEventHandler<HTMLDivElement>,
    outlineName?:string,
    buttonName?:ReactNode
}
export default function ResetContinueButton({handleResetFormButton, handleContinueButton, handlePreviousButton, outlineName, buttonName}: ResetContinueInterface){
    const { isMobile } = useAuth()
    return(
        <div className="flex gap-3 justify-end items-center mt-5">
            <div onClick={handleResetFormButton}><LinearGradient outline>{outlineName ? outlineName : "Reset"}</LinearGradient></div>
            {isMobile && handlePreviousButton && <div onClick={handlePreviousButton} className="p-2 bg-[#009689] text-white rounded-md"><FaArrowLeft /></div>}
            <div onClick={handleContinueButton}>{isMobile ? <div className="p-2 bg-[#009689] text-white rounded-md"><FaArrowRight /></div> : <LinearGradient className="gap-3"><p>{buttonName ? buttonName : "Continue"}</p><FaArrowRight /></LinearGradient>}</div>
        </div> 
    )
}