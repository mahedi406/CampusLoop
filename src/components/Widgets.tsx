"use client";
import {
  ArrowDownRight,
  ArrowUpRight,
  Recycle,
  Wallet,
  Users,
  Gift,
  Weight,
  Leaf,
  Package,
  CheckCircle2,
  Clock3,
  AlertCircle,
} from "lucide-react";
export function Stat({
  label,
  value,
  detail,
  icon: Icon,
  trend,
}: {
  label: string;
  value: string;
  detail: string;
  icon: React.ElementType;
  trend?: string;
}) {
  return (
    <div className="panel p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">{label}</p>
          <p className="mt-3 text-2xl font-bold tracking-tight text-[#173c2e]">
            {value}
          </p>
        </div>
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#e9f3e8] text-[#237c4b]">
          <Icon size={20} />
        </span>
      </div>
      <div className="mt-3 flex items-center gap-1 text-[11px] text-slate-400">
        {trend && (
          <span className="flex items-center text-emerald-600">
            <ArrowUpRight size={13} />
            {trend}
          </span>
        )}
        {detail}
      </div>
    </div>
  );
}
export function Status({ status }: { status: string }) {
  const styles =
    status === "Approved"
      ? "bg-emerald-50 text-emerald-700"
      : status === "Pending"
        ? "bg-amber-50 text-amber-700"
        : "bg-rose-50 text-rose-600";
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${styles}`}>
      {status === "Approved" ? (
        <CheckCircle2 size={12} />
      ) : status === "Pending" ? (
        <Clock3 size={12} />
      ) : (
        <AlertCircle size={12} />
      )}
      {status}
    </span>
  );
}
export const icons = { Recycle, Wallet, Users, Gift, Weight, Leaf, Package };
