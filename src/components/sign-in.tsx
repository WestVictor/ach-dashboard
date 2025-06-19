"use client"
import { loginWithEmail, loginWithGoogle } from "@/lib/actions/auth";

export function SignInWithGoogle(){
    return <button onClick={() => loginWithGoogle()}>Sign in with Google</button>
}

export function SignInWithEmail(){
    return <button onClick={() => loginWithEmail()}>Sign in with Email</button>
}