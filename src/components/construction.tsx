import Image from "next/image";
import DashboardFrame from "./dashboard-frame";
import { redirect } from "next/navigation";
import { dashboardRoute } from "@/utils/routeMap";
import { FaChevronLeft } from "react-icons/fa6";

export default function ConstructionPage({ title }: { title: string }){
    return  <DashboardFrame routeMap={[{ name: "Profile", path: ""}]}>
            <div className="mt-10 space-y-5">
                <div className="text-xl flex items-center gap-2">
                    <div onClick={() => redirect(dashboardRoute)} className="bg-white p-3 flex items-center justify-center cursor-pointer hover:opacity-85"><FaChevronLeft /></div>
                    <h2 className="font-semibold text-2xl">{title}</h2>
                </div>
                <div className="flex flex-col gap-5 justify-center items-center">
                    <Image 
                        src="https://cdn.dribbble.com/userupload/25181188/file/original-a1792cb59d0ef5d7f6d5a04367572477.png?resize=2048x1536&vertical=center"
                        width={900}
                        height={200}
                        alt="Under construction"
                    />
                    <p className="uppercase font-bold">Under Construction</p>
                </div>
            </div>
        </DashboardFrame>
}