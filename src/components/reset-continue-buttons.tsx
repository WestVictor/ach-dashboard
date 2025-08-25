import { FaArrowRight } from "react-icons/fa";
import LinearGradient from "./linear-gradient";
import { ReactNode } from "react";

interface ResetContinueInterface {
    handleResetFormButton: React.MouseEventHandler<HTMLDivElement>, 
    handleContinueButton: React.MouseEventHandler<HTMLDivElement>,
    outlineName?:string,
    buttonName?:ReactNode
}
export default function ResetContinueButton({handleResetFormButton, handleContinueButton, outlineName, buttonName}: ResetContinueInterface){
    return(
        <div className="flex gap-3 justify-end mt-5">
            <div onClick={handleResetFormButton}><LinearGradient outline>{outlineName ? outlineName : "Reset"}</LinearGradient></div>
            <div onClick={handleContinueButton}><LinearGradient className="gap-3"><p>{buttonName ? buttonName : "Continue"}</p><FaArrowRight className=""/></LinearGradient></div>
        </div> 
    )
}