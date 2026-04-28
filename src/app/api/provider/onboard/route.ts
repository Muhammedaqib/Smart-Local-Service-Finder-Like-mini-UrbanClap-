import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || (session.user as any).role !== "PROVIDER") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { bio, address, services } = await req.json();

    const providerProfile = await prisma.providerProfile.create({
      data: {
        userId: (session.user as any).id,
        bio,
        address,
        services: {
          connect: services.map((id: string) => ({ id })),
        },
      },
    });

    return NextResponse.json(providerProfile, { status: 201 });
  } catch (error) {
    console.error("Onboarding error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
