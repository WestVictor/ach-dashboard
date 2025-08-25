import Image from "next/image";
import { ReactNode } from "react";

export default function InfoCard({ header, children }: { header: ReactNode, children: ReactNode  }){
    return <div className="rounded-lg bg-white relative">
        <h2 className="font-semibold p-5 border-b border-stone-300">{ header }</h2>
        <div className="px-5 **:py-2">{ children }</div>
        <Image src="/logo-fade.png" width={50} height={50} alt="Merchly Logo" className="absolute top-0 right-0" />
    </div>
}