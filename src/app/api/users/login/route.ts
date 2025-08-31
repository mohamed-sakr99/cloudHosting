import prisma from "@/utils/db";
import { LoginUserDto } from "@/utils/dtos";
import { setCookie } from "@/utils/generateToken";
import { loginUserSchema } from "@/utils/validationSchems";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
/**
 * @method POST
 * @route ~/api/users/login
 * @desc Login an existing user (sign in or login)
 * @access public
 */

export async function POST(request: NextRequest) {
    try {
        const body = await request.json() as LoginUserDto;
        // Validate the request body
        const validation = loginUserSchema.safeParse(body);
        if (!validation.success) {
            return NextResponse.json({ message: validation.error.issues[0].message }, { status: 400 });
        }
        const user = await prisma.user.findUnique({
            where: { email: body.email }
        });
        if (!user) {
            return NextResponse.json({ message: "Invalid email or password" }, { status: 404 });
        }

        const isMatch = await bcrypt.compare(body.password, user.password);
        if (!isMatch) {
            return NextResponse.json({ message: "Invalid email or password" }, { status: 401 });
        }

        const Cookie = setCookie({
            username: user.username,
            id: user.id,
            isAdmin: user.isAdmin
        });

        return NextResponse.json({ message: "Authenticated" }, { status: 200, headers: { "Set-Cookie": Cookie } });
    } catch (error) {
        console.log(error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}