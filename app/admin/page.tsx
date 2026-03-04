import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import DashboardCard from "@/components/dashboard/DashboardCard";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user || session.user.role !== "admin") {
    redirect("/login");
  }

  const { name = "Admin", role = "admin" } = session.user;

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-4xl font-bold text-gray-900">Welcome, {name}</h1>
      <p className="mt-2 text-lg text-gray-700">
        You are logged in as <span className="font-semibold">{role}</span>.
      </p>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <DashboardCard
          title="Manage Listings"
          description="Manage listings, images, and affiliate links."
        />
        <DashboardCard
          title="User Management"
          description="View registered users and assign roles."
        />
        <DashboardCard
          title="Settings"
          description="Configure site preferences and integrations."
        />
      </section>
    </main>
  );
}