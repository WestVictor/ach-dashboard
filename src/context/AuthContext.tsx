"use client"
import { createContext, useContext, useState } from "react";

const AuthContext = createContext<any>(null)

export const AuthProvider = ({ children }: any) => {
    const [ tempData, setTempData ] = useState(null)

    return(
        <AuthContext.Provider value={{ tempData, setTempData }}>
            { children }
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)