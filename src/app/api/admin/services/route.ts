import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const services = await prisma.service.findMany({ orderBy: { order: "asc" } });
  return NextResponse.json(services);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const service = await prisma.service.create({ data: body });
    return NextResponse.json(service);
  } catch {
    return NextResponse.json({ error: "Hata oluştu" }, { status: 500 });
  }
}
