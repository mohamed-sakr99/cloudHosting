import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
/**
 * @method GET
 * @route ~/api/users/logout
 * @desc signout an existing user (logout)
 * @access public
 */


export async function GET(request: NextRequest) {
    try {
        const cookieStore = await cookies();
        cookieStore.delete("jwtToken");
        return NextResponse.json({ message: "User logged out successfully" }, { status: 200 });
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}