"use client"
import Image from "next/image";

import { RxDashboard } from "react-icons/rx";
import { TbUserDollar, TbFileInvoice } from "react-icons/tb";
import { PiInvoice, PiSignOut } from "react-icons/pi";
import { HiOutlineTrendingUp } from "react-icons/hi";
import { HiOutlineSlash } from "react-icons/hi2";
import { FaRegThumbsUp, FaEye, FaEyeSlash } from "react-icons/fa";
import { TfiTimer } from "react-icons/tfi";
import { IoSettingsOutline, IoChevronBackOutline, IoChevronDownOutline, IoChevronUpOutline } from "react-icons/io5";
import { IoMdNotificationsOutline } from "react-icons/io";
import { CiUser, CiMenuBurger } from "react-icons/ci";

import LinearGradient from "./linear-gradient";
import Link from "next/link";
import { getUser } from "@/context/UserContext";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { dashboardRoute, userProfileRoute } from "@/utils/routeMap";
import TransactionDetails from "./transaction-details";
import { transactionContextUse } from "@/context/TransactionContext";
import VoidTransaction from "./void-transaction";
import RefundTransaction from "./refund-transaction";
import ToastNotification from "./toast-notification";
import TransactionNotification from "./transaction-notification";
import { customerContextUse } from "@/context/CustomerContext";
import CustomerDetailsModal from "./customer-details-modal";
import { formatCurrency } from "@/utils/helpers";

interface RouteMap{
    name: string,
    path: string
}

export default function DashboardFrame({children, routeMap}: {children: React.ReactNode, routeMap?: RouteMap[] }){
    const { userData, setUserData } = getUser()
    const { activeNavItem } = getUser()
    const router = useRouter()

    const { transactionNotification, showTransactionDetails, transactionDetails, showTransactionAction } = transactionContextUse()
    const { addNewCustomerDetails, customerDetails, showCustomerDetails, customerNotification, paymentDetails } = customerContextUse()
    
    const [ profileOpen, setProfileOpen ] = useState(false)
    const [ showBalance, setShowBalance ] = useState(false)
    const [ isMobile, setIsMobile ] = useState(false)
    const [ sideBarIsOpen, setSideBarIsOpen ] = useState(false)

    useEffect(() => {
        if(typeof window !== "undefined"){
            const handleResize = () => {
                setIsMobile(window.innerWidth < 720)
            }
            handleResize()
            window.addEventListener("resize", handleResize)
            return () => window.removeEventListener("resize", handleResize)
        }
    }, [])

    const NAV_LIST = [
        <div><RxDashboard className='text-xl' /><p>Dashboard</p></div>, 
        <div><TbUserDollar className="text-xl" /><p>Payments Page</p></div>, 
        <div><PiInvoice className="text-xl" /><p>Invoice Management</p></div>, 
        <div><TbFileInvoice className="text-xl" /><p>Transaction Management</p></div>, 
        <div><HiOutlineTrendingUp className="text-xl" /><p>Customer Management</p></div>, 
        <div><FaRegThumbsUp className="text-xl" /><p>Reporting</p></div>, 
        <div><TfiTimer className="text-xl" /><p>Fraud Control</p></div>,  
        <div><IoSettingsOutline className="text-xl" /><p>Settings</p></div>
    ]

    const handleSignOut = async () => {
        try {
            const res = await fetch("/api/auth/logout", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            })

            const data = await res.json()
            if(res.ok){
                setUserData(undefined)
                router.push("/auth/login")
            } else {
                console.log(data.message)
            }
            
        } catch (error) {
            console.log(error)
        }
    }


    return(
        <div className="text-black text-sm flex gap-5 relative px-5 md:px-0">
            {(!isMobile || sideBarIsOpen) && <div className="sticky top-0 h-screen flex-1 p-5 bg-white space-y-10 w-72">
                <div className="flex w-full justify-center"><Image src="/auth-images/logo.png" alt="Logo" width={150} height={150} /></div>

                {!isMobile && <div className="absolute top-7 -right-3 font-bold p-1 bg-white border border-gray-300 rounded-full flex items-center justify-center cursor-pointer"><IoChevronBackOutline className="text-sm" /></div>}
                
                <div className="flex flex-col gap-5 **:flex **:items-center **:gap-3 **:cursor-pointer">
                    {NAV_LIST.map((item, index) => (
                        <Link 
                            key={index} 
                            href={index === 0 ? dashboardRoute : `/dashboard/${item.props.children[1].props.children.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                        {activeNavItem === index ? (
                            <LinearGradient>{item}</LinearGradient>
                        ) : (
                            <div className="hover:text-[#009689] whitespace-nowrap">{item}</div>
                        )}
                        </Link>
                    ))}
                </div>
            </div>}
            <div className="md:flex-4 w-full">
                <div className="bg-white flex justify-between px-5 py-8 h-20 sticky top-0 z-50 shadow-xs md:shadow-md">
                    <div className="flex items-center gap-1">
                        <span className="text-xl mr-5 md:hidden"><CiMenuBurger onClick={() => setSideBarIsOpen(prev => !prev)} /></span>
                        {!isMobile && <Link href={dashboardRoute} className="hover:text-[#009689]">Dashboard</Link>}
                        {(isMobile && routeMap) && <Link href={routeMap[routeMap?.length - 1]?.path ?? ""} className="hover:text-[#009689]">{routeMap[routeMap?.length - 1]?.name}</Link> }

                        {!isMobile && routeMap?.map(({name, path}, index) => {
                            return <div key={index} className="flex items-center gap-1">
                                <HiOutlineSlash />
                                <Link href={path} className="hover:text-[#009689]">{name}</Link>
                            </div>
                        })}               
                    </div>
                    <div className="flex items-center gap-7">
                        {!isMobile && <IoMdNotificationsOutline className="text-xl cursor-pointer" />}
                        {!isMobile && <div>
                            <p className="font-light">Current Balance</p>
                            <div className="flex items-center gap-3 text-base justify-center">
                                <span className="font-bold w-20 text-center">{showBalance ? formatCurrency(userData?.balance ?? 0) : "*******"}</span>                                
                                <div onClick={() => setShowBalance(prev => !prev)} className="cursor-pointer">{showBalance ? <FaEyeSlash className="text-xs" /> : <FaEye className="text-xs" />}</div>
                            </div>
                        </div>}
                        <div className="flex items-center relative cursor-pointer p-2 gap-3 hover:bg-stone-100" 
                            onMouseEnter={() => setProfileOpen(true)} 
                            onMouseLeave={() => setProfileOpen(false)}
                            // onClick={() => setProfileOpen(prev => !prev)}
                        >
                            <div className="relative w-10 h-10">
                                <Image src={userData?.imageUrl || "/profile.png"} alt={userData?.fullname ?? ""} fill className="rounded-full object-cover" />
                            </div>
                            
                            {!isMobile && <div className="flex gap-3 items-center">
                                <div>
                                    <p>{userData ? userData?.fullName : "User"}</p>
                                    <p className="font-light">{userData ? `${userData?.role[0].toUpperCase()}${userData?.role.slice(1).toLowerCase()}` : "Guest"}</p>
                                </div>
                                {profileOpen ? <IoChevronUpOutline /> : <IoChevronDownOutline />}
                            </div>}
                            {profileOpen && <div className="absolute right-0 top-12 shadow-xl rounded-md *:flex *:items-center *:gap-2 p-5 *:my-3 w-48 bg-white z-10">
                                {isMobile && <div className="flex justify-center text-xs">
                                        <p>{userData ? userData?.fullName : "User"}</p>
                                        <p className="font-light">({userData ? `${userData?.role[0].toUpperCase()}${userData?.role.slice(1).toLowerCase()}` : "Guest"})</p>
                                    </div>
                                }
                                {isMobile && 
                                    <div className="flex items-center gap-3 text-base justify-center" onClick={() => setShowBalance(prev => !prev)}>
                                        <span className="font-bold w-fit text-center">{showBalance ? formatCurrency(userData?.balance ?? 0) : "*****"}</span>                                
                                        <div className="cursor-pointer">{showBalance ? <FaEyeSlash className="text-xs" /> : <FaEye className="text-xs" />}</div>
                                    </div>
                                }
                                <hr className={`border-1 border-[#EAEAEA]`}/>
                                <Link href={`${userProfileRoute}/${userData?._id}`} className={`hover:text-[#009689] cursor-pointer`}><CiUser className="text-xl" /><span>Profile</span></Link>
                                <hr className="border-1 border-[#EAEAEA]"/>
                                <div className={`hover:text-[#009689] cursor-pointer`}><IoSettingsOutline className="text-xl" /><span>Settings</span></div>
                                <hr className={`border-1 border-[#EAEAEA]`}/>
                                <div onClick={handleSignOut} className="text-[#D92D20] cursor-pointer hover:opacity-90"><PiSignOut className="text-xl" /><span>Sign Out</span></div>
                            </div>}
                        </div>
                    </div>
                </div>
                <div className="mt-5 md:mr-5">{children}</div>           
            </div>
            { showTransactionDetails && <TransactionDetails {...transactionDetails} /> }
            { showTransactionAction?.void && <VoidTransaction {...transactionDetails} /> }
            { showTransactionAction?.refund && <RefundTransaction {...transactionDetails} />}
            {transactionNotification?.show && (
                transactionNotification?.status === "success" ? 
                <div key={transactionNotification?.id}>
                    <ToastNotification value={<div><TransactionNotification title={`Transaction ${transactionNotification?.action}ed Sucessfully`} desc={`The Transaction has been successfully ${transactionNotification?.action}ed and will not be processed`} /></div> } />
                </div>
                :
                <div key={transactionNotification?.id}>
                    <ToastNotification value={<div><TransactionNotification failed title={`${transactionNotification?.action}ing Transaction Failed`} desc={`The Transaction could not be ${transactionNotification?.action}ed.`} /></div> } />
                </div>
            )} 
            { showCustomerDetails && <CustomerDetailsModal {...customerDetails} />}
            { (customerNotification?.show && customerNotification?.action === "edit") && (
                <div key={customerNotification?.id}>
                    <ToastNotification value={<div><TransactionNotification title="Updated Sucessfully" desc="Customer Details Updated Successfully" /></div> } />
                </div>
            )}
            { (customerNotification?.show && customerNotification?.action === "remove") && (
                <div key={customerNotification?.id}>
                    <ToastNotification value={<div><TransactionNotification title="Sucessfully Removed" desc={`${customerDetails.name} has been removed successfully.`} /></div> } />
                </div>
            )}
            { (customerNotification?.show && customerNotification?.action === "initiate-payment") && (
                <div key={customerNotification?.id}>
                    <ToastNotification value={<div><TransactionNotification title="Sent Successfully" desc={`Payment of ${formatCurrency(paymentDetails?.amount)} has been sent successfully to ${customerDetails.name}.`} /></div> } />
                </div>
            )}   
            { (customerNotification?.show && customerNotification?.action === "add-customer") && (
                <div key={customerNotification?.id}>
                    <ToastNotification value={<div><TransactionNotification title="Customer Added Successfully" desc={`${addNewCustomerDetails?.name} has been added to the list.`} /></div> } />
                </div>
            )}          
        </div>
    )
}