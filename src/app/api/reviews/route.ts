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

    const { providerProfileId, rating, comment } = await req.json();

    const review = await prisma.review.create({
      data: {
        customerId: (session.user as any).id,
        providerProfileId,
        rating,
        comment,
      },
    });

    // Update provider rating
    const provider = await prisma.providerProfile.findUnique({
      where: { id: providerProfileId },
      include: { reviews: true },
    });

    if (provider) {
      const allReviews = await prisma.review.findMany({
        where: { providerProfileId },
      });
      const avgRating = allReviews.reduce((acc: number, curr: any) => acc + curr.rating, 0) / allReviews.length;
      
      await prisma.providerProfile.update({
        where: { id: providerProfileId },
        data: {
          rating: avgRating,
          numReviews: allReviews.length,
        },
      });
    }

    return NextResponse.json(review, { status: 201 });
  } catch (error) {
    console.error("Review error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
