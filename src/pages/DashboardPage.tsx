import { AppShell } from "@/components/layout/AppShell";
import { DashboardOverview } from "@/features/dashboard";

export default function DashboardPage() {
  return (
    <AppShell>
      <DashboardOverview />
    </AppShell>
  );
}
