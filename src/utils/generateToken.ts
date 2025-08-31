import jwt from "jsonwebtoken";
import { JWTpayload } from "./types";
import { serialize } from "cookie";


//generateToken function to create a JWT token
export function generateToken(payload: JWTpayload): string {    
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is not defined in environment variables");
    }
    
    return jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: "30d" // Token expiration time
    });
}

// set cookie with jwt

export function setCookie(jwtPayload: JWTpayload): string {
    const token = generateToken(jwtPayload);
    const Cookie = serialize("jwtToken", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: 60 * 60 * 24 * 30 // 30 days
    });
    return Cookie;
}

