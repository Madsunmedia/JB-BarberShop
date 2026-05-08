import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const posts = await prisma.blogPost.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json({ posts });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch blog posts" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { title, slug, metaDesc, content, category, coverImage, isPublished } = await req.json();

    const post = await prisma.blogPost.create({
      data: {
        title,
        slug,
        metaDesc,
        content,
        category,
        coverImage,
        isPublished,
        publishedAt: isPublished ? new Date() : null,
      }
    });

    return NextResponse.json({ success: true, post });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create post" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { id, title, slug, metaDesc, content, category, coverImage, isPublished } = await req.json();

    const existingPost = await prisma.blogPost.findUnique({ where: { id } });

    const post = await prisma.blogPost.update({
      where: { id },
      data: {
        title,
        slug,
        metaDesc,
        content,
        category,
        coverImage,
        isPublished,
        // Set publishedAt if transitioning from draft to published
        publishedAt: isPublished && !existingPost?.isPublished ? new Date() : existingPost?.publishedAt,
      }
    });

    return NextResponse.json({ success: true, post });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update post" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { id } = await req.json();
    await prisma.blogPost.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete post" }, { status: 500 });
  }
}
