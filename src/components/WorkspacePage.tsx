"use client";
import { usePathname } from "next/navigation";
import Shell from "@/components/Shell";
import { useWorkspace } from "@/hooks/useWorkspace";
import DashboardView from "@/components/views/DashboardView";
import SubmitView from "@/components/views/SubmitView";
import RewardsView from "@/components/views/RewardsView";
import HistoryView from "@/components/views/HistoryView";
import VolunteerView from "@/components/views/VolunteerView";
import SettingsView from "@/components/views/SettingsView";
import StudentsView from "@/components/views/StudentsView";
import AnalyticsView from "@/components/views/AnalyticsView";
import ManagementView from "@/components/views/ManagementView";
export default function Workspace() {
  const path = usePathname();
  const ctx = useWorkspace();
  const shellTitle = path.includes("submit")
    ? "Submit waste"
    : path.includes("rewards")
      ? "Reward marketplace"
      : path.includes("history")
        ? "Activity history"
        : path.includes("volunteer")
          ? "Donation verification"
          : path.includes("students")
            ? "Student directory"
            : path.includes("finance")
              ? "Finance & impact"
              : path.includes("analytics")
                ? "Analytics"
                : path.includes("settings")
                  ? "System settings"
                  : "Rewards & partners";
  const shellDesc = "CampusLoop · Team Impact_X · Jagannath University";
  let view;
  if (path === "/dashboard") view = <DashboardView ctx={ctx} />;
  else if (path.endsWith("/submit")) view = <SubmitView ctx={ctx} />;
  else if (path.endsWith("/rewards") || path.endsWith("/admin/rewards"))
    view = <RewardsView ctx={ctx} />;
  else if (path.endsWith("/history")) view = <HistoryView ctx={ctx} />;
  else if (path.includes("/volunteer")) view = <VolunteerView ctx={ctx} />;
  else if (path.endsWith("/admin/settings")) view = <SettingsView ctx={ctx} />;
  else if (path.endsWith("/admin/students")) view = <StudentsView ctx={ctx} />;
  else if (path.endsWith("/admin/finance") || path.endsWith("/admin/analytics"))
    view = <AnalyticsView ctx={ctx} />;
  else view = <ManagementView ctx={ctx} />;
  return (
    <Shell title={shellTitle} subtitle={shellDesc}>
      {view}
    </Shell>
  );
}
