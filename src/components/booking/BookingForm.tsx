"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, Clock, User, CheckCircle2 } from "lucide-react";

interface BookingFormProps {
  service: any;
  providers: any[];
}

export const BookingForm = ({ service, providers }: BookingFormProps) => {
  const [selectedProvider, setSelectedProvider] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: service.id,
          providerProfileId: selectedProvider,
          scheduledAt: `${date}T${time}:00Z`,
          totalPrice: service.basePrice,
        }),
      });

      if (res.ok) {
        router.push("/dashboard/customer?booked=true");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Provider Selection */}
      <div>
        <label className="block text-lg font-bold text-gray-900 mb-4">
          Select a Professional
        </label>
        <div className="grid grid-cols-1 gap-4">
          {providers.length > 0 ? (
            providers.map((provider) => (
              <div
                key={provider.id}
                onClick={() => setSelectedProvider(provider.id)}
                className={`flex items-center p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  selectedProvider === provider.id
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-100 bg-white hover:border-gray-200"
                }`}
              >
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold mr-4">
                  {provider.user.name?.[0] || "P"}
                </div>
                <div className="flex-grow">
                  <h4 className="font-bold">{provider.user.name}</h4>
                  <p className="text-xs text-gray-500">{provider.bio?.substring(0, 60)}...</p>
                </div>
                {selectedProvider === provider.id && (
                  <CheckCircle2 className="text-blue-600 w-6 h-6" />
                )}
              </div>
            ))
          ) : (
            <div className="p-8 text-center bg-gray-50 rounded-2xl border border-dashed text-gray-400">
              No providers available for this service right now.
            </div>
          )}
        </div>
      </div>

      {/* Date and Time */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">
            Select Date
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
            <input
              type="date"
              required
              min={new Date().toISOString().split("T")[0]}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-100 outline-none"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">
            Select Time
          </label>
          <div className="relative">
            <Clock className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
            <select
              required
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-100 outline-none appearance-none"
            >
              <option value="">Choose a time</option>
              <option value="09:00">09:00 AM</option>
              <option value="10:00">10:00 AM</option>
              <option value="11:00">11:00 AM</option>
              <option value="12:00">12:00 PM</option>
              <option value="13:00">01:00 PM</option>
              <option value="14:00">02:00 PM</option>
              <option value="15:00">03:00 PM</option>
              <option value="16:00">04:00 PM</option>
              <option value="17:00">05:00 PM</option>
            </select>
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading || !selectedProvider || !date || !time}
        className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200 disabled:opacity-50"
      >
        {loading ? "Confirming..." : "Confirm Booking"}
      </button>
    </form>
  );
};
