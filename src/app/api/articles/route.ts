import { CreateArticleDto } from "@/utils/dtos"
import { createArticlesScema } from "@/utils/validationSchems"
import { NextRequest, NextResponse } from "next/server"
import { Article, } from "@/generated/prisma"
import prisma from "@/utils/db";
import { ARTICLE_PER_PAGE } from "@/utils/constants";
import { verifyToken } from "@/utils/verifyToken";



/**
 * @method GET 
 * @route ~/api/articles
 * @desc Get All Article by page number
 * @access public
 */

export async function GET(request: NextRequest) {
    try {
        const pageNumber = request.nextUrl.searchParams.get("pageNumber") || "1";
        console.log(`Page Number: ${pageNumber}`);
        const articles: Article[] = await prisma.article.findMany({
            skip: (Number(pageNumber) - 1) * ARTICLE_PER_PAGE,
            take: ARTICLE_PER_PAGE,
            orderBy: { createdAt: 'desc' }
        });
        return NextResponse.json(articles, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 })
    }
}

/**
 * @method POST
 * @route ~/api/articles
 * @desc Create New Article 
 * @access private
 */
export async function POST(request: NextRequest) {
    try {
        const userFromToken = verifyToken(request);
        if (!userFromToken || userFromToken.isAdmin === false || userFromToken === null) {
            return NextResponse.json({ message: "access denied no token" }, { status: 401 });
        }

        const body = (await request.json()) as CreateArticleDto;

        const validation = createArticlesScema.safeParse(body);

        if (!validation.success) {
            // ✅ use issues instead of errors
            const errorMessage = validation.error.issues[0].message;
            return NextResponse.json({ message: errorMessage }, { status: 400 });
        }

        const newArticle: Article = await prisma.article.create({
            data: {
                title: body.title,
                description: body.description,
            },
        });

        return NextResponse.json(newArticle, { status: 201 });
    }
    catch (error) {
        console.log(error)
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}