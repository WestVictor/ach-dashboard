"use client"
import DashboardFrame from "@/components/dashboard-frame";
import { dashboardRoute } from "@/utils/routeMap";
import Image from "next/image";
import { redirect } from "next/navigation";
import { FaChevronLeft } from "react-icons/fa";

export default function Settings(){
    return(
        <DashboardFrame routeMap={[{ name: "Profile", path: ""}]}>
            <div className="mt-10 space-y-5">
                <div className="text-xl flex items-center gap-2">
                    <div onClick={() => redirect(dashboardRoute)} className="bg-white p-3 flex items-center justify-center cursor-pointer hover:opacity-85"><FaChevronLeft /></div>
                    <h2 className="font-semibold text-2xl">Settings</h2>
                </div>
                <div className="flex justify-center items-center">
                    <Image 
                        src="https://cdn.dribbble.com/userupload/25181188/file/original-a1792cb59d0ef5d7f6d5a04367572477.png?resize=2048x1536&vertical=center"
                        width={900}
                        height={200}
                        alt="Under construction"
                    />
                </div>
            </div>
        </DashboardFrame>
    )
}