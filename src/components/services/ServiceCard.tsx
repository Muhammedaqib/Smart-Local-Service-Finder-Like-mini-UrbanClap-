import Link from "next/link";
import { Star, Clock, Banknote } from "lucide-react";

interface ServiceCardProps {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  categoryName: string;
}

export const ServiceCard = ({ id, name, description, basePrice, categoryName }: ServiceCardProps) => {
  return (
    <div className="bg-white rounded-2xl border p-6 flex flex-col md:flex-row gap-6 hover:shadow-lg transition-shadow">
      <div className="flex-grow">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800">
            {categoryName}
          </span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{name}</h3>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2">{description}</p>
        
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1 text-yellow-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="font-semibold">4.8</span>
            <span className="text-gray-400 font-normal">(120+ reviews)</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>45-60 mins</span>
          </div>
        </div>
      </div>

      <div className="md:w-48 flex flex-col justify-between items-end border-l pl-6">
        <div className="text-right">
          <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Starting from</p>
          <p className="text-2xl font-bold text-gray-900 flex items-center justify-end">
            <span className="text-lg mr-1">$</span>
            {basePrice}
          </p>
        </div>
        
        <Link
          href={`/book/${id}`}
          className="w-full mt-4 bg-blue-600 text-white text-center py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
        >
          Book Now
        </Link>
      </div>
    </div>
  );
};
