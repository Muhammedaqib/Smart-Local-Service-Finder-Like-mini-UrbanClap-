import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: (session.user as any).id },
    include: { providerProfile: true },
  });

  if (user?.role === "PROVIDER") {
    if (!user.providerProfile) {
      redirect("/onboarding");
    }
    redirect("/dashboard/provider");
  }

  redirect("/dashboard/customer");
}
