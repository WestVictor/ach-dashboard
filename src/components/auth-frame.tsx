import Image from "next/image";


export default function AuthFrame({children}: {children: React.ReactNode}){

    return(
        <div className="flex justify-between p-10 px-20 bg-white text-black">
            <div className="w-1/2"><Image className="rounded-2xl" src="/auth-images/hero.png" alt="Auth Hero" width={420} height={420}/></div>
            <div className="w-1/2 flex flex-col">
                <Image className="ml-auto" src="/auth-images/logo.png" alt="Logo" height={150} width={150} />
                <div className="flex-1 flex items-center">
                    {children}
                </div>
            </div>
        </div>
    )
}