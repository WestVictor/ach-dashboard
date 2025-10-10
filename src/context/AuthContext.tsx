"use client"
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext<any>(null)

export const AuthProvider = ({ children }: any) => {
    const [ tempData, setTempData ] = useState(null)
    const [ isMobile, setIsMobile ] = useState(false)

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
    
    return(
        <AuthContext.Provider value={{ tempData, setTempData,
                                        isMobile, setIsMobile
                                    }}>
            { children }
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)