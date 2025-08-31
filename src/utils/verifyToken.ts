import Jwt from "jsonwebtoken";
import { NextRequest } from "next/server";
import { JWTpayload } from "@/utils/types";

// verify token from request cookies
export function verifyToken(request: NextRequest): JWTpayload | null {
    try {
        const jwtToken = request.cookies.get("jwtToken")?.value as string;
        if (!jwtToken) {
            return null; // No token found
        }
        const decoded = Jwt.verify(jwtToken, process.env.JWT_SECRET as string) as JWTpayload;
        return decoded; // Return the decoded payload
    } catch (error) {
        console.log(error)
        return null
    }
}

// verify token from page (for server component)                
export function verifyTokenForPage(token: string): JWTpayload | null {
    try {
        const privateKey = process.env.JWT_SECRET as string;
        const userPayload = Jwt.verify(token, privateKey) as JWTpayload;
       if(!userPayload){
        return null
       }    
        return userPayload; // Return the decoded payload
    } catch (error) {
        console.log(error)
        return null
    }
}