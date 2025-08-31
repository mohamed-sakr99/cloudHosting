import { NextRequest, NextResponse } from "next/server";
export function middleware(request: NextRequest) {
    // const authToken = request.headers.get("authToken");

    const jwtToken = request.cookies.get("jwtToken")?.value;
    const token = jwtToken as string;
    if (!token) {
        if (request.nextUrl.pathname.startsWith('/api/users/profile/')) {
            return NextResponse.json({ message: "not token provided ,Access denied , message from middleware" }, { status: 401 });
        }

    } else {
        // redirect from login or register if token exists
        if (request.nextUrl.pathname === '/login' || request.nextUrl.pathname === '/register') {
            return NextResponse.redirect(new URL('/', request.url));
        }
    }
    // You can add more middleware logic here, such as token verification
    return NextResponse.next();
}

export const config = {
    matcher: [
        '/api/users/profile/:path*', "/login", "/register" // Apply middleware to user profile routes
    ]
};