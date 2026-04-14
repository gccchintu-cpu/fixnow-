"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AppProvider, useApp } from "@/lib/app-context";
import { Header } from "@/components/header";
import { CustomerDashboard } from "@/components/dashboard/customer-dashboard";
import { WorkerDashboard } from "@/components/dashboard/worker-dashboard";

function DashboardContent() {
  const router = useRouter();
  const { currentUser, isAuthenticated } = useApp();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated || !currentUser) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8">
        {currentUser.role === "customer" ? <CustomerDashboard /> : <WorkerDashboard />}
      </main>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <AppProvider>
      <DashboardContent />
    </AppProvider>
  );
}
