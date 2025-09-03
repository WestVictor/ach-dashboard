"use client"
import { Types } from "mongoose";
import { createContext, useContext, useEffect, useState } from "react";

const UserContext = createContext<any>(null)

export interface User {
    _id: Types.ObjectId | string,
    fullName: string,
    email: string,
    role: UserRoles,
    balance: number,
    imageUrl: string,
    business: string,
}

export const userRolesOptions = ["admin", "user"] as const
type UserRoles = typeof userRolesOptions[number]

export const UserProvider = ({ children }: any) => {
    const [ userData, setUserData ] = useState<User>()
    const [ activeNavItem, setActiveNavItem ] = useState(0)
    
    const fetchUserData = async() => {
        try {
            const res = await fetch("/api/auth/user/get-user")

            if (res.ok){
                const data = await res.json()
                setUserData(data.user) 
            } 
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        fetchUserData()
    }, [])
    return(
        <UserContext.Provider value={{  userData, setUserData, 
                                        activeNavItem, setActiveNavItem,
                                        fetchUserData
                                    }}>
            { children }
        </UserContext.Provider>
    )
}

export const getUser = () => useContext(UserContext)