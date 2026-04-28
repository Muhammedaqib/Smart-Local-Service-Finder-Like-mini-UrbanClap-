import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const services = await prisma.service.findMany({
      include: { category: true },
    });
    return NextResponse.json(services);
  } catch (error) {
    return NextResponse.json({ message: "Error fetching services" }, { status: 500 });
  }
}
