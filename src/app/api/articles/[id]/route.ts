import { NextRequest, NextResponse } from "next/server";
import { UpdateArticleDto } from "@/utils/dtos";
import prisma from "@/utils/db";
import { verifyToken } from "@/utils/verifyToken";

interface Props {
  params: Promise<{ id: string }>;
}

/**
 * @method GET
 * @route ~/api/articles/:id
 * @desc Get single Article by id
 * @access public
 */
export async function GET(request: NextRequest, { params }: Props) {
  try {
    const { id } = await params;

    const article = await prisma.article.findUnique({
      where: { id: Number(id) },
      include: {
        comments: {
          include: { user: { select: { username: true } } },
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!article) {
      return NextResponse.json({ message: "article not found" }, { status: 404 });
    }

    return NextResponse.json(article, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}

/**
 * @method PUT
 * @route ~/api/articles/:id
 * @desc Update single Article by id (admin only)
 * @access private
 */
export async function PUT(request: NextRequest, { params }: Props) {
  try {
    const { id } = await params;
    const userFromToken = verifyToken(request);

    if (!userFromToken || userFromToken.isAdmin === false) {
      return NextResponse.json({ message: "access denied no token" }, { status: 403 });
    }

    const article = await prisma.article.findUnique({
      where: { id: Number(id) },
    });

    if (!article) {
      return NextResponse.json({ message: "article not found" }, { status: 404 });
    }

    const body = (await request.json()) as UpdateArticleDto;

    const updatedArticle = await prisma.article.update({
      where: { id: Number(id) },
      data: {
        title: body.title,
        description: body.description,
      },
    });

    return NextResponse.json(updatedArticle, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}

/**
 * @method DELETE
 * @route ~/api/articles/:id
 * @desc DELETE single Article by id
 * @access private (admin only)
 */
export async function DELETE(request: NextRequest, { params }: Props) {
  try {
    const { id } = await params;
    const userFromToken = verifyToken(request);

    if (!userFromToken || userFromToken.isAdmin === false) {
      return NextResponse.json({ message: "access denied no token" }, { status: 403 });
    }

    const article = await prisma.article.findUnique({
      where: { id: Number(id) },
      include: { comments: true },
    });

    if (!article) {
      return NextResponse.json({ message: "article not found" }, { status: 404 });
    }

    // delete the article
    await prisma.article.delete({
      where: { id: Number(id) },
    });

    // delete comments associated with the article
    const commentIds: number[] = article.comments.map((comment) => comment.id);
    await prisma.comments.deleteMany({
      where: { id: { in: commentIds } },
    });

    return NextResponse.json({ message: "article Deleted" }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
