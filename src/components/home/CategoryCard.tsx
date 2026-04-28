import Link from "next/link";
import { Hammer, Zap, Droplets, Paintbrush, ShieldCheck, Home } from "lucide-react";

const iconMap: Record<string, any> = {
  Plumbing: Droplets,
  Electrical: Zap,
  Cleaning: Home,
  Painting: Paintbrush,
};

interface CategoryCardProps {
  id: string;
  name: string;
  description: string | null;
}

export const CategoryCard = ({ id, name, description }: CategoryCardProps) => {
  const Icon = iconMap[name] || Hammer;

  return (
    <Link
      href={`/services?category=${id}`}
      className="group bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md hover:border-blue-400 transition-all duration-300"
    >
      <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 mb-4">
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{name}</h3>
      <p className="text-gray-500 text-sm">{description}</p>
    </Link>
  );
};
