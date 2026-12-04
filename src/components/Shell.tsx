"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Recycle,
  LayoutDashboard,
  PackagePlus,
  Gift,
  History,
  Users,
  ClipboardCheck,
  Settings,
  ChartNoAxesCombined,
  Wallet,
  Leaf,
  Menu,
  X,
  LogOut,
  ChevronDown,
  RotateCcw,
  Store,
  Handshake,
} from "lucide-react";
import { useStore } from "@/lib/store";
const nav = [
  {
    label: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
    roles: ["student", "volunteer", "admin"],
  },
  {
    label: "Submit waste",
    href: "/dashboard/submit",
    icon: PackagePlus,
    roles: ["student"],
  },
  {
    label: "Rewards",
    href: "/dashboard/rewards",
    icon: Gift,
    roles: ["student"],
  },
  {
    label: "My activity",
    href: "/dashboard/history",
    icon: History,
    roles: ["student"],
  },
  {
    label: "Donation queue",
    href: "/volunteer",
    icon: ClipboardCheck,
    roles: ["volunteer", "admin"],
  },
  { label: "Students", href: "/admin/students", icon: Users, roles: ["admin"] },
  {
    label: "Rewards & partners",
    href: "/admin/rewards",
    icon: Store,
    roles: ["admin"],
  },
  {
    label: "Finance & impact",
    href: "/admin/finance",
    icon: Wallet,
    roles: ["admin"],
  },
  {
    label: "Analytics",
    href: "/admin/analytics",
    icon: ChartNoAxesCombined,
    roles: ["admin"],
  },
  {
    label: "Settings",
    href: "/admin/settings",
    icon: Settings,
    roles: ["admin"],
  },
];
export default function Shell({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  const path = usePathname();
  const { role, current, setRole, reset, data, switchPerson } = useStore();
  const [open, setOpen] = useState(false);
  const links = nav.filter((n) => n.roles.includes(role));
  return (
    <div className="min-h-screen bg-[#f5f8f3] md:flex">
      <aside
        className={`${open ? "fixed inset-0 z-50 flex" : "hidden"} md:flex md:w-[258px] md:shrink-0 md:flex-col bg-[#103b2c] text-white`}>
        <div className="flex h-full flex-col p-5">
          <div className="flex items-center justify-between">
            <Link href="/dashboard" className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#2f8b55]">
                <Recycle size={23} />
              </span>
              <span>
                <b className="block text-lg tracking-tight">CampusLoop</b>
                <small className="text-[10px] tracking-[.18em] text-emerald-200">
                  SMART CAMPUS LOOP
                </small>
              </span>
            </Link>
            <button className="md:hidden" onClick={() => setOpen(false)}>
              <X />
            </button>
          </div>
          <div className="mt-9 rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="text-[10px] uppercase tracking-widest text-emerald-200">
              Workspace
            </p>
            <p className="mt-1 font-semibold capitalize">{role} portal</p>
            <p className="mt-1 truncate text-xs text-emerald-100/70">
              {current.name}
            </p>
          </div>
          <nav className="mt-7 flex-1 space-y-1">
            {links.map((item) => {
              const Icon = item.icon;
              const active = path === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${active ? "bg-[#28764a] text-white shadow-lg" : "text-emerald-100/75 hover:bg-white/10 hover:text-white"}`}>
                  <Icon size={18} />
                  {item.label}
                  {active && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#f2b34d]" />
                  )}
                </Link>
              );
            })}
          </nav>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="flex items-center gap-2">
              <Leaf size={17} className="text-emerald-300" />
              <span className="text-xs font-medium">
                Small actions, big impact.
              </span>
            </div>
            <p className="mt-2 text-[11px] leading-5 text-emerald-100/60">
              Turning campus waste into value for the community.
            </p>
          </div>
          <button
            onClick={reset}
            className="mt-3 flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-emerald-100/70 hover:bg-white/10">
            <RotateCcw size={14} /> Reset demo data
          </button>
        </div>
      </aside>
      <main className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#e5ece3] bg-white/90 px-4 backdrop-blur md:px-8">
          <div className="flex items-center gap-3">
            <button
              className="rounded-lg p-2 hover:bg-gray-100 md:hidden"
              onClick={() => setOpen(true)}>
              <Menu size={20} />
            </button>
            <div>
              <h1 className="text-lg font-bold text-[#173c2e] md:text-xl">
                {title}
              </h1>
              <p className="hidden text-xs text-slate-500 sm:block">
                {subtitle}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-xs font-semibold text-slate-700">
                {current.name}
              </p>
              <p className="text-[10px] capitalize text-slate-400">
                {role} · Demo account
              </p>
            </div>
            <div className="relative">
              <select
                aria-label="Switch demo role"
                value={current.id}
                onChange={(e) => switchPerson(e.target.value)}
                className="max-w-[130px] rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs font-medium text-slate-700 outline-none sm:max-w-none">
                {data.people.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.role.toUpperCase()} · {p.name}
                  </option>
                ))}
              </select>
            </div>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#e5f1e5] text-sm font-bold text-[#237c4b]">
              {current.name.charAt(0)}
            </span>
          </div>
        </header>
        <div className="mx-auto max-w-[1500px] p-4 md:p-8">
          {children}
          <footer className="mt-10 flex flex-col justify-between gap-2 border-t border-[#e4ebe2] py-5 text-[11px] text-slate-400 sm:flex-row">
            <span>
              © 2026 CampusLoop · Team Impact_X · Jagannath University
            </span>
            <span>
              Frontend demonstration · Data saved in this browser only
            </span>
          </footer>
        </div>
      </main>
    </div>
  );
}
