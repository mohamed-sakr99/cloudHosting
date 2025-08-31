import prisma from "@/utils/db";
import { RegisterUserDto } from "@/utils/dtos";
import { setCookie } from "@/utils/generateToken";
import { RegisterUserSchema } from "@/utils/validationSchems";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
/**
 * @method POST
 * @route ~/api/users/register
 * @desc Register a new user (sign up or register)
 * @access public
 */

export async function POST(request: NextRequest) {
    try {
        const body = await request.json() as RegisterUserDto;
        const validation = RegisterUserSchema.safeParse(body);
        if (!validation.success) {
            const errorMessage = validation.error.issues[0].message;
            return NextResponse.json({ message: errorMessage }, { status: 400 });
        }
        const user = await prisma.user.findUnique({
            where: { email: body.email }
        })
        if(user) {
            return NextResponse.json({ message: "User already exists" }, { status: 400 });  
        }
        const salt = await bcrypt.genSalt(10);
        const HashedPassword = await bcrypt.hash(body.password, salt);
        const newUser = await prisma.user.create({
            data: {
                username: body.username,
                email: body.email,
                password: HashedPassword,
            },select : {
                id: true,   
                username: true,
                isAdmin: true,
            }
        })
        const Cookie = setCookie({
            username: newUser.username,
            id: newUser.id,
            isAdmin: newUser.isAdmin

        });
        return NextResponse.json({...newUser,message : "User registered successfully" }, { status: 201, headers: { "Set-Cookie": Cookie } });
    } catch (error) {
        console.log(error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}