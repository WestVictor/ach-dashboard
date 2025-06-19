"use client"
import { createContext, useContext, useState } from "react";

const UserContext = createContext<any>(null)

interface userData {
    name: string,
    role: userRoles,
    balance: number,
    imageUrl: string
}

enum userRoles{
    "Admin" = "Admin",
    "User" = "User"
}

export const UserProvider = ({ children }: any) => {
    const [ userData, setUserData ] = useState<userData>({ name: "John Wink", role: userRoles.Admin, balance: 25_000, imageUrl: "/profile.png" })

    return(
        <UserContext.Provider value={{ userData, setUserData }}>
            { children }
        </UserContext.Provider>
    )
}

export const getUser = () => useContext(UserContext)