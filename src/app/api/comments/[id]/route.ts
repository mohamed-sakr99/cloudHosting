import { NextRequest, NextResponse } from "next/server";
import prisma from "@/utils/db";
import { verifyToken } from "@/utils/verifyToken";
import { UpdateCommentDto } from "@/utils/dtos";

interface Props {
  params: Promise<{ id: string }>;
}

/**
 * @method UPDATE
 * @route ~/api/comments/[id]
 * @desc Update a comment by ID (only the owner can update)
 * @access private
 */
export async function PUT(request: NextRequest, { params }: Props) {
  try {
    const { id } = await params; // ✅ params is a Promise in Next.js 15
    const userFromToken = verifyToken(request);

    if (!userFromToken) {
      return NextResponse.json({ message: "access denied" }, { status: 401 });
    }

    const body = (await request.json()) as UpdateCommentDto;

    const comment = await prisma.comments.findUnique({
      where: { id: Number(id) },
    });

    if (!comment) {
      return NextResponse.json({ message: "Comment not found" }, { status: 404 });
    }

    if (comment.userId !== userFromToken.id) {
      return NextResponse.json(
        { message: "You are not authorized to update this comment" },
        { status: 403 }
      );
    }

    const updatedComment = await prisma.comments.update({
      where: { id: Number(id) },
      data: { text: body.text },
    });

    return NextResponse.json(updatedComment, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}

/**
 * @method DELETE
 * @route ~/api/comments/[id]
 * @desc Delete a comment by ID (only the owner or ADMIN can delete)
 * @access private
 */
export async function DELETE(request: NextRequest, { params }: Props) {
  try {
    const { id } = await params; // ✅ params resolved here
    const userFromToken = verifyToken(request);

    if (!userFromToken) {
      return NextResponse.json({ message: "access denied" }, { status: 401 });
    }

    const comment = await prisma.comments.findUnique({
      where: { id: Number(id) },
    });

    if (!comment) {
      return NextResponse.json({ message: "Comment not found" }, { status: 404 });
    }

    if (!userFromToken.isAdmin && comment.userId !== userFromToken.id) {
      return NextResponse.json(
        { message: "You are not authorized to delete this comment" },
        { status: 403 }
      );
    }

    await prisma.comments.delete({
      where: { id: Number(id) },
    });

    return NextResponse.json({ message: "Comment deleted successfully" }, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
