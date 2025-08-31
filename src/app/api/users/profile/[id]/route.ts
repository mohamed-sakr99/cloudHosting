import { NextRequest, NextResponse } from "next/server";
import prisma from "@/utils/db";
import { verifyToken } from "@/utils/verifyToken";
import { UpdateUserDto } from "@/utils/dtos";
import bcrypt from "bcryptjs";
import { UpdateUserSchema } from "@/utils/validationSchems";

interface RouteProps {
  params: Promise<{ id: string }>;
}

/**
 * @method DELETE
 * @route ~/api/users/profile/[id]
 * @desc DELETE a user profile
 * @access private (only user himself can delete his profile)
 */
export async function DELETE(request: NextRequest, { params }: RouteProps) {
  try {
    const { id } = await params; // ✅ await params
    const user = await prisma.user.findUnique({
      where: { id: Number(id) },
      include: { comments: true },
    });

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const userFromToken = verifyToken(request);
    if (!userFromToken) {
      return NextResponse.json({ message: "access denied" }, { status: 401 });
    }

    if (userFromToken.id !== Number(id)) {
      return NextResponse.json(
        { message: "only user himself can delete his account" },
        { status: 403 }
      );
    }

    // delete user
    await prisma.user.delete({ where: { id: Number(id) } });

    // delete comments
    const commentIds: number[] = user.comments.map((c) => c.id);
    await prisma.comments.deleteMany({
      where: { id: { in: commentIds } },
    });

    return NextResponse.json(
      { message: "User deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}

/**
 * @method GET
 * @route ~/api/users/profile/[id]
 * @desc GET a user profile
 * @access private (only user himself can get his profile)
 */
export async function GET(request: NextRequest, { params }: RouteProps) {
  try {
    const { id } = await params; // ✅ await params

    const user = await prisma.user.findUnique({
      where: { id: Number(id) },
      select: {
        id: true,
        username: true,
        email: true,
        isAdmin: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const userFromToken = verifyToken(request);
    if (!userFromToken) {
      return NextResponse.json({ message: "access denied" }, { status: 401 });
    }

    if (userFromToken.id !== Number(id)) {
      return NextResponse.json(
        { message: "only user himself can get his profile" },
        { status: 403 }
      );
    }

    return NextResponse.json(user, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}

/**
 * @method PUT
 * @route ~/api/users/profile/[id]
 * @desc Update a user profile
 * @access private (only user himself can update his profile)
 */
export async function PUT(request: NextRequest, { params }: RouteProps) {
  try {
    const { id } = await params; // ✅ await params

    const user = await prisma.user.findUnique({
      where: { id: Number(id) },
    });

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const userFromToken = verifyToken(request);
    if (!userFromToken) {
      return NextResponse.json({ message: "access denied" }, { status: 401 });
    }

    if (userFromToken.id !== Number(id)) {
      return NextResponse.json(
        { message: "only user himself can update his profile" },
        { status: 403 }
      );
    }

    const body = (await request.json()) as UpdateUserDto;
    const validation = UpdateUserSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          message: "Invalid request data",
          errors: validation.error.issues[0].message,
        },
        { status: 400 }
      );
    }

    if (body.password) {
      if (body.password.length < 6) {
        return NextResponse.json(
          { message: "Password must be at least 6 characters long" },
          { status: 400 }
        );
      }
      const salt = await bcrypt.genSalt(10);
      body.password = await bcrypt.hash(body.password, salt);
    }

    const updatedUser = await prisma.user.update({
      where: { id: Number(id) },
      data: {
        username: body.username,
        email: body.email,
        password: body.password,
      },
      select: {
        id: true,
        username: true,
        email: true,
        isAdmin: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return NextResponse.json(updatedUser, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
