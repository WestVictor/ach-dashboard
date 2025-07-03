import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { dashboardRoute, paymentsPageRoute } from "./utils/routeMap";


export default async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl

    const token = request.cookies.get("token")?.value
    const otpAccess = request.cookies.get('otp-access')?.value
    const createAccess = request.cookies.get('create-access')?.value


    // Public pages
    const publicRoutes = ['/auth/login', '/auth/register', '/auth/login/forgot-password']
    if (publicRoutes.some(route => route === pathname)){
        return NextResponse.next()
    }

    // Protected pages
    const protectedRoutes = [dashboardRoute, paymentsPageRoute]
    const isProtected = protectedRoutes.some(route => pathname.startsWith(route))
    if (isProtected && !token){
        return NextResponse.redirect(new URL("/auth/login", request.url))
    }

    // Guarded pages
    const guardedRoutes = ["/auth/register/verify-otp", "/auth/login/create-password"]
    if (guardedRoutes.some(route => route === pathname)){
        if (otpAccess || createAccess){
            return NextResponse.next()
        }
        return NextResponse.redirect(new URL("/auth/register", request.url))
    }

    return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/auth/register/verify-otp/:path*', '/auth/login/create-password/:path*', '/auth/login', '/auth/register'],
}
