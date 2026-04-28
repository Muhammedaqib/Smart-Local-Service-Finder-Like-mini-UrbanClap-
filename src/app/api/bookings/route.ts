import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { serviceId, providerProfileId, scheduledAt, totalPrice } = await req.json();

    const booking = await prisma.booking.create({
      data: {
        customerId: (session.user as any).id,
        serviceId,
        providerProfileId,
        scheduledAt: new Date(scheduledAt),
        totalPrice,
        status: "PENDING",
      },
    });

    return NextResponse.json(booking, { status: 201 });
  } catch (error) {
    console.error("Booking error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const role = searchParams.get("role");

    if (role === "PROVIDER") {
      const provider = await prisma.providerProfile.findUnique({
        where: { userId: (session.user as any).id },
      });

      if (!provider) return NextResponse.json([], { status: 404 });

      const bookings = await prisma.booking.findMany({
        where: { providerProfileId: provider.id },
        include: { customer: true, service: true },
        orderBy: { scheduledAt: "asc" },
      });
      return NextResponse.json(bookings);
    } else {
      const bookings = await prisma.booking.findMany({
        where: { customerId: (session.user as any).id },
        include: { providerProfile: { include: { user: true } }, service: true },
        orderBy: { scheduledAt: "asc" },
      });
      return NextResponse.json(bookings);
    }
  } catch (error) {
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
