import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import { BookingForm } from "@/components/booking/BookingForm";

export const dynamic = "force-dynamic";

export default async function BookServicePage({
  params,
}: {
  params: Promise<{ serviceId: string }>;
}) {
  const session = await getServerSession(authOptions);
  const { serviceId } = await params;

  if (!session) {
    redirect(`/login?callbackUrl=/book/${serviceId}`);
  }

  const service = await prisma.service.findUnique({
    where: { id: serviceId },
    include: {
      category: true,
      providers: {
        include: { user: true },
        where: { isVerified: true }, // Only show verified providers
      },
    },
  });

  if (!service) {
    return <div className="p-20 text-center">Service not found.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Book {service.name}</h1>
        <p className="text-gray-500">{service.category.name} Service</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <BookingForm service={service} providers={service.providers} />
        </div>

        <div className="bg-gray-50 p-6 rounded-2xl border h-fit">
          <h2 className="font-bold mb-4">Service Details</h2>
          <p className="text-sm text-gray-600 mb-4">{service.description}</p>
          <div className="border-t pt-4">
            <div className="flex justify-between mb-2">
              <span className="text-gray-500">Base Price</span>
              <span className="font-bold">${service.basePrice}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-400">
              <span>Tax & Fee</span>
              <span>$0.00</span>
            </div>
            <div className="border-t mt-4 pt-4 flex justify-between">
              <span className="font-bold">Total</span>
              <span className="text-xl font-extrabold text-blue-600">${service.basePrice}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
