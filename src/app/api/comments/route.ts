import { NextRequest, NextResponse } from "next/server";
import prisma from "@/utils/db";
import { verifyToken } from "@/utils/verifyToken";
import { CreateCommentDto } from "@/utils/dtos";
import { CreateCommentSchema } from "@/utils/validationSchems";


// interface props {
//     params: {
//         id: string;
//     }
// }

/**
 * @method POST
 * @route ~/api/users/profile/[id]
 * @desc Create a new comment
 * @access private (only logged in users can create comments)
 */


export async function POST(request: NextRequest) {
    try {
        const userFromToken = verifyToken(request);
        if (!userFromToken) {
            return NextResponse.json({ message: "access denied" }, { status: 401 });
        }

        const body = await request.json() as CreateCommentDto;
        const validation = CreateCommentSchema.safeParse(body);
        if (!validation.success) {
            return NextResponse.json({ message: validation.error.issues[0].message }, { status: 400 });
        }
     

        // Assuming you have a Comment model in your Prisma schema
        const newComment = await prisma.comments.create({
            data: {
                text: body.text,
                articleId: body.articleId ,// Assuming you pass articleId in the request body
                userId: userFromToken.id,
            }
        });

        return NextResponse.json(newComment, { status: 201 });
    } catch (error) {
        console.log(error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}


/**
 * @method GET
 * @route ~/api/users/profile/[id]
 * @desc Get user profile
 * @access private (only logged in users can access their profile  )
 */

export async function GET(request: NextRequest) {
    try {
        const userFromToken = verifyToken(request);
        if (!userFromToken || userFromToken.isAdmin === false) {
            return NextResponse.json({ message: "access denied" }, { status: 401 });
        }

        const comments = await prisma.comments.findMany({
            where: {
                userId: userFromToken.id
            },
            include: {
                article: true // Assuming you want to include article details
            }
        });

        return NextResponse.json(comments, { status: 200 });
    } catch (error) {
        console.log(error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }       
}