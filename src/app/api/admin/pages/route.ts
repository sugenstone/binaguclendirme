import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const pages = await prisma.page.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(pages);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const page = await prisma.page.create({ data: body });
    return NextResponse.json(page);
  } catch {
    return NextResponse.json({ error: "Hata oluştu" }, { status: 500 });
  }
}
