import React from "react";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import AdminSidebar from "@/components/admin/AdminSidebar";

export const metadata = {
  title: "Admin Dashboard | JB Barbershop",
  robots: "noindex, nofollow",
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  // If there's no session, middleware allowed this request because it's the login page.
  // We simply inject the raw content without the Admin Sidebar shell.
  if (!session) {
    return <>{children}</>;
  }

  return (
    <div className="flex h-screen bg-bg overflow-hidden text-white font-body selection:bg-gold/30">
      <AdminSidebar userName={session.user?.name || "Admin"} />
      <main className="flex-1 overflow-y-auto bg-bg p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
