"use client"
import { logout } from "@/lib/actions/auth";

export default function SignOut(){
    return <button onClick={() => logout()}>Sign out</button>
}