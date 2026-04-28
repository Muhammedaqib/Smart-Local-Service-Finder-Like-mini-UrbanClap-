"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Calendar, Clock, User, CheckCircle2, XCircle, Clock4, Check } from "lucide-react";

export default function ProviderDashboard() {
  const { data: session, status } = useSession();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    if (status === "authenticated") {
      fetch("/api/bookings?role=PROVIDER")
        .then(res => res.json())
        .then(data => {
          setBookings(data);
          setLoading(false);
        });
    }
  }, [status, router]);

  const updateStatus = async (bookingId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/bookings/${bookingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setBookings(prev => 
          prev.map(b => b.id === bookingId ? { ...b, status: newStatus } : b)
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="p-20 text-center">Loading your provider dashboard...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Provider Dashboard</h1>
          <p className="text-gray-500">Manage your incoming service requests and jobs</p>
        </div>
        <div className="bg-blue-50 px-6 py-3 rounded-2xl border border-blue-100">
          <p className="text-xs text-blue-500 uppercase font-bold mb-1">Total Earnings</p>
          <p className="text-2xl font-black text-blue-700">
            ${bookings.filter(b => b.status === "COMPLETED").reduce((acc: number, curr: any) => acc + curr.totalPrice, 0)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {bookings.length > 0 ? (
          bookings.map((booking) => (
            <div key={booking.id} className="bg-white rounded-2xl border p-6 shadow-sm">
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-grow">
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                      booking.status === "PENDING" ? "bg-yellow-100 text-yellow-700" :
                      booking.status === "CONFIRMED" ? "bg-blue-100 text-blue-700" :
                      booking.status === "COMPLETED" ? "bg-green-100 text-green-700" :
                      "bg-red-100 text-red-700"
                    }`}>
                      {booking.status}
                    </span>
                    <span className="text-gray-300">|</span>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      {new Date(booking.scheduledAt).toLocaleDateString()}
                      <Clock className="w-4 h-4 ml-2" />
                      {new Date(booking.scheduledAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2">{booking.service.name}</h3>
                  <div className="flex items-center gap-2 text-gray-600 mb-6">
                    <User className="w-4 h-4" />
                    <span className="text-sm font-medium">Customer: {booking.customer.name}</span>
                    <span className="text-gray-300 mx-2">•</span>
                    <span className="text-sm">{booking.customer.email}</span>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {booking.status === "PENDING" && (
                      <>
                        <button
                          onClick={() => updateStatus(booking.id, "CONFIRMED")}
                          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-blue-700 transition-all"
                        >
                          <Check className="w-4 h-4" />
                          Accept Job
                        </button>
                        <button
                          onClick={() => updateStatus(booking.id, "CANCELLED")}
                          className="flex items-center gap-2 bg-white text-red-600 border border-red-200 px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-red-50 transition-all"
                        >
                          <XCircle className="w-4 h-4" />
                          Reject
                        </button>
                      </>
                    )}
                    {booking.status === "CONFIRMED" && (
                      <button
                        onClick={() => updateStatus(booking.id, "COMPLETED")}
                        className="flex items-center gap-2 bg-green-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-green-700 transition-all"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Mark as Completed
                      </button>
                    )}
                  </div>
                </div>

                <div className="lg:w-48 flex flex-col justify-center items-end lg:border-l lg:pl-6 border-t lg:border-t-0 pt-6 lg:pt-0">
                  <p className="text-gray-400 text-xs uppercase mb-1">Price</p>
                  <p className="text-3xl font-black text-gray-900">${booking.totalPrice}</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-24 bg-gray-50 rounded-3xl border-2 border-dashed">
            <h3 className="text-lg font-bold text-gray-900 mb-2">No jobs yet</h3>
            <p className="text-gray-400">Wait for customers to book your services.</p>
          </div>
        )}
      </div>
    </div>
  );
}
