import { Suspense, type ReactNode } from "react";
import { NavigationGuardProvider } from "@/components/dashboard/navigation-guard";
import { Sidebar } from "@/components/dashboard/sidebar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <NavigationGuardProvider>
      <div className="flex min-h-screen flex-col lg:flex-row">
        <Suspense>
          <Sidebar />
        </Suspense>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </NavigationGuardProvider>
  );
}
