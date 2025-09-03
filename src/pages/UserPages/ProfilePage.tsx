"use client"
import DashboardFrame from "@/components/dashboard-frame";
import ImageUpload from "@/components/image-upload";
import TitleInputBox from "@/components/title-input-box";
import { getUser } from "@/context/UserContext";
import { themeColour } from "@/utils/data";
import { formatCurrency } from "@/utils/helpers";
import { dashboardRoute } from "@/utils/routeMap";
import { Types } from "mongoose";
import Image from "next/image";
import { redirect } from "next/navigation";
import { FaChevronLeft } from "react-icons/fa";

export default function ProfilePage({id}: {id:Types.ObjectId | string}){
    const { userData } = getUser()

    return(
        <DashboardFrame routeMap={[{ name: "Profile", path: ""}]}>
            <div className="mt-10 space-y-5">
                <div className="text-xl flex items-center gap-2">
                    <div onClick={() => redirect(dashboardRoute)} className="bg-white p-3 flex items-center justify-center cursor-pointer hover:opacity-85"><FaChevronLeft /></div>
                    <h2 className="font-semibold text-2xl">Back to Dashboard</h2>
                </div>
                <div className="mb-20 w-96">
                    <div className="bg-white p-5 rounded-lg space-y-5">
                        <h2 className="font-semibold w-full">Profile for {userData?.fullName}</h2>
                        <div className="flex flex-col items-center rounded-full gap-5">
                            <div className="relative w-15 h-15">
                                <Image className="rounded-full object-cover" src={userData?.imageUrl ?? "/profile.png"} fill alt={`Profile for ${userData?.fullName}`}  />
                            </div>
                            <div className="text-xs cursor-pointer" style={{ color: themeColour}}>
                                <ImageUpload id={id}/>
                            </div>
                        </div>
                        <div className={`space-y-2 mt-3`}>
                            <TitleInputBox title="Name" input={userData?.fullName}/>
                            <TitleInputBox title="Email" input={userData?.email} capitalize={false} />
                            <TitleInputBox title="Role" input={userData?.role} />
                            <TitleInputBox title="Balance" input={formatCurrency(userData?.balance)}/>
                            <TitleInputBox title="Business" input={userData?.business !== "" ? userData?.business : "Unavailable"} />
                        </div>
                    </div>
                </div>
            </div>            
        </DashboardFrame>
    )
}