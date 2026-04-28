"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Calendar, Clock, MapPin, CheckCircle2, XCircle, Clock4, MessageSquare } from "lucide-react";
import { ReviewModal } from "@/components/booking/ReviewModal";

export default function CustomerDashboard() {
  const { data: session, status } = useSession();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState<any>(null);
  const router = useRouter();

  const fetchBookings = () => {
    fetch("/api/bookings?role=CUSTOMER")
      .then(res => res.json())
      .then(data => {
        setBookings(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    if (status === "authenticated") {
      fetchBookings();
    }
  }, [status, router]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "PENDING": return <Clock4 className="text-yellow-500 w-5 h-5" />;
      case "CONFIRMED": return <CheckCircle2 className="text-blue-500 w-5 h-5" />;
      case "COMPLETED": return <CheckCircle2 className="text-green-500 w-5 h-5" />;
      case "CANCELLED": return <XCircle className="text-red-500 w-5 h-5" />;
      default: return null;
    }
  };

  if (loading) return <div className="p-20 text-center">Loading your dashboard...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Bookings</h1>
        <p className="text-gray-500">Track and manage your service appointments</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {bookings.length > 0 ? (
          bookings.map((booking) => (
            <div key={booking.id} className="bg-white rounded-2xl border p-6 flex flex-col md:flex-row gap-6 shadow-sm">
              <div className="flex-grow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 text-sm font-medium">
                    {getStatusIcon(booking.status)}
                    <span className="capitalize">{booking.status.toLowerCase()}</span>
                  </div>
                  <span className="text-gray-300">|</span>
                  <span className="text-sm text-gray-500">
                    ID: #{booking.id.substring(0, 8)}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-4">{booking.service.name}</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="flex items-center gap-3 text-gray-600">
                    <Calendar className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="text-xs text-gray-400 uppercase">Date</p>
                      <p className="font-semibold">{new Date(booking.scheduledAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Clock className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="text-xs text-gray-400 uppercase">Time</p>
                      <p className="font-semibold">{new Date(booking.scheduledAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="text-xs text-gray-400 uppercase">Provider</p>
                      <p className="font-semibold">{booking.providerProfile.user.name}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="md:w-48 flex flex-col justify-center items-end border-l pl-6">
                <p className="text-gray-400 text-xs uppercase mb-1">Total Paid</p>
                <p className="text-2xl font-bold text-gray-900">${booking.totalPrice}</p>
                
                {booking.status === "COMPLETED" && (
                  <button
                    onClick={() => setSelectedBooking(booking)}
                    className="mt-4 flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-lg font-bold text-sm hover:bg-blue-100 transition-all"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Rate Service
                  </button>
                )}
                
                <button className="mt-2 text-sm font-bold text-blue-600 hover:text-blue-700">
                  View Receipt
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-24 bg-gray-50 rounded-3xl border-2 border-dashed">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="text-gray-300 w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">No bookings yet</h3>
            <p className="text-gray-400 mb-8">You haven't booked any services yet.</p>
            <button
              onClick={() => router.push("/services")}
              className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all"
            >
              Explore Services
            </button>
          </div>
        )}
      </div>

      {selectedBooking && (
        <ReviewModal
          booking={selectedBooking}
          onClose={() => setSelectedBooking(null)}
          onSuccess={fetchBookings}
        />
      )}
    </div>
  );
}
