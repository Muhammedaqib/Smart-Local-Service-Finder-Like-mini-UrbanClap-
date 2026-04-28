import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Users, Briefcase, Calendar, CheckCircle } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);

  if (!session || (session.user as any).role !== "ADMIN") {
    // For this prototype, if you want to test admin, you can comment this redirect 
    // or manually set a user to ADMIN in the database
    // redirect("/");
  }

  const stats = {
    users: await prisma.user.count(),
    providers: await prisma.providerProfile.count(),
    bookings: await prisma.booking.count(),
    verified: await prisma.providerProfile.count({ where: { isVerified: true } }),
  };

  const pendingProviders = await prisma.providerProfile.findMany({
    where: { isVerified: false },
    include: { user: true },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-10">Admin Control Panel</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <StatCard icon={<Users />} label="Total Users" value={stats.users} color="bg-blue-500" />
        <StatCard icon={<Briefcase />} label="Providers" value={stats.providers} color="bg-purple-500" />
        <StatCard icon={<Calendar />} label="Bookings" value={stats.bookings} color="bg-green-500" />
        <StatCard icon={<CheckCircle />} label="Verified" value={stats.verified} color="bg-orange-500" />
      </div>

      <div className="bg-white rounded-3xl border shadow-sm overflow-hidden">
        <div className="px-8 py-6 border-b bg-gray-50">
          <h2 className="font-bold text-xl">Pending Provider Verifications</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-400 text-xs uppercase tracking-wider border-b">
                <th className="px-8 py-4">Name</th>
                <th className="px-8 py-4">Email</th>
                <th className="px-8 py-4">Address</th>
                <th className="px-8 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {pendingProviders.map((provider: any) => (
                <tr key={provider.id} className="hover:bg-gray-50">
                  <td className="px-8 py-5 font-medium">{provider.user.name}</td>
                  <td className="px-8 py-5 text-gray-500">{provider.user.email}</td>
                  <td className="px-8 py-5 text-gray-500">{provider.address}</td>
                  <td className="px-8 py-5">
                    <button className="text-blue-600 font-bold hover:text-blue-700">
                      Verify
                    </button>
                  </td>
                </tr>
              ))}
              {pendingProviders.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-8 py-10 text-center text-gray-400">
                    No pending verifications
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color }: any) {
  return (
    <div className="bg-white p-6 rounded-3xl border shadow-sm flex items-center gap-6">
      <div className={`${color} p-4 rounded-2xl text-white shadow-lg`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-400 font-medium">{label}</p>
        <p className="text-3xl font-black text-gray-900">{value}</p>
      </div>
    </div>
  );
}
