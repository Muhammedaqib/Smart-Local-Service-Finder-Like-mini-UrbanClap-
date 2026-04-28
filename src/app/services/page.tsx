import { prisma } from "@/lib/prisma";
import { ServiceCard } from "@/components/services/ServiceCard";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  const categories = await prisma.category.findMany();
  
  const services = await prisma.service.findMany({
    where: category ? { categoryId: category } : {},
    include: { category: true },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar Filters */}
        <div className="md:w-64 flex-shrink-0">
          <h2 className="text-lg font-bold mb-6">Categories</h2>
          <div className="space-y-2">
            <Link
              href="/services"
              className={`block px-4 py-2 rounded-lg transition-colors ${
                !category ? "bg-blue-600 text-white font-semibold" : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              All Services
            </Link>
            {categories.map((cat: any) => (
              <Link
                key={cat.id}
                href={`/services?category=${cat.id}`}
                className={`block px-4 py-2 rounded-lg transition-colors ${
                  category === cat.id ? "bg-blue-600 text-white font-semibold" : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Service List */}
        <div className="flex-grow">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {category ? (categories.find((c: any) => c.id === category) as any)?.name : "All Services"}
            </h1>
            <p className="text-gray-500">
              {services.length} services available
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {services.map((service: any) => (
              <ServiceCard
                key={service.id}
                id={service.id}
                name={service.name}
                description={service.description}
                basePrice={service.basePrice}
                categoryName={service.category.name}
              />
            ))}
            {services.length === 0 && (
              <div className="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed">
                <p className="text-gray-400">No services found in this category.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
