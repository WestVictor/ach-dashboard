import Image from "next/image";


export default function AuthFrame({children}: {children: React.ReactNode}){

    return(
        <div className="flex justify-between p-10 md:px-20 bg-white text-black">
            <div className="w-1/2 hidden md:inline"><Image className="rounded-2xl" src="/auth-images/hero.png" alt="Auth Hero" width={420} height={420}/></div>
            <div className="md:w-1/2 flex flex-col gap-5 md:gap-0">
                <Image className="mx-auto md:ml-auto" src="/auth-images/logo.png" alt="Logo" height={150} width={150} />
                <div className="flex-1 flex items-center">
                    {children}
                </div>
            </div>
        </div>
    )
}