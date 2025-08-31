import { NextRequest, NextResponse } from "next/server";
import prisma from "@/utils/db";


/**
 * @method GET 
 * @route ~/api/articles/count
 * @desc Get the count of articles
 * @access public
 */

export async function GET(request: NextRequest) {
    try {
        const count = await prisma.article.count();
        return NextResponse.json({ count }, { status: 200 });
    } catch (error) {
        console.log(error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}
