import { FaArrowRight } from "react-icons/fa";
import LinearGradient from "./linear-gradient";

interface ResetContinueInterface {
    handleResetForm: React.MouseEventHandler<HTMLDivElement>, 
    handleContinueButton: React.MouseEventHandler<HTMLDivElement>
}
export default function ResetContinueButton({handleResetForm, handleContinueButton}: ResetContinueInterface){
    return(
        <div className="flex gap-3 justify-end mt-5">
            <div onClick={handleResetForm}><LinearGradient outline>Reset</LinearGradient></div>
            <div onClick={handleContinueButton}><LinearGradient className="gap-3"><p>Continue</p><FaArrowRight className=""/></LinearGradient></div>
        </div> 
    )
}