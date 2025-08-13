import { MouseEventHandler } from "react";
import Oval from "react-loading-icons/dist/esm/components/oval";

export default function RemoveCustomerNotification({ onClick, isLoading }:{onClick: MouseEventHandler<HTMLDivElement> | undefined, isLoading?:boolean}){
    return  <div className="flex items-center justify-center gap-3 bg-transparent text-black w-fit p-3">
        <div>
            <svg width="43" height="44" viewBox="0 0 43 44" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="21.2559" cy="21.8555" r="21.2559" fill="#D92D20" fill-opacity="0.08"/><path d="M25.2559 15.8555V15.0555C25.2559 13.9354 25.2559 13.3753 25.0379 12.9475C24.8461 12.5712 24.5402 12.2652 24.1638 12.0735C23.736 11.8555 23.176 11.8555 22.0559 11.8555H20.4559C19.3358 11.8555 18.7757 11.8555 18.3479 12.0735C17.9716 12.2652 17.6656 12.5712 17.4738 12.9475C17.2559 13.3753 17.2559 13.9354 17.2559 15.0555V15.8555M19.2559 21.3555V26.3555M23.2559 21.3555V26.3555M12.2559 15.8555H30.2559M28.2559 15.8555V27.0555C28.2559 28.7356 28.2559 29.5757 27.9289 30.2174C27.6413 30.7819 27.1823 31.2409 26.6178 31.5285C25.9761 31.8555 25.136 31.8555 23.4559 31.8555H19.0559C17.3757 31.8555 16.5356 31.8555 15.8939 31.5285C15.3294 31.2409 14.8705 30.7819 14.5828 30.2174C14.2559 29.5757 14.2559 28.7356 14.2559 27.0555V15.8555" stroke="#D92D20" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>   
        </div>
        <div className="space-y-2">
            <p className="font-semibold capitalize">Are you sure</p>
            <p>Removing this customer will delete all associated records and tokens and this action cannot be undone.</p>

            <div className="bg-[#D92D20] rounded-md p-2 text-white text-sm font-semibold cursor-pointer" onClick={onClick}>{isLoading ? <Oval height={20} width={20} speed={.5} /> : "Yes, Remove Customer"}</div>
        </div>
    </div>
}