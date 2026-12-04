"use client";
import type React from "react";
import { useState } from "react";
import {
  Plus,
  Search,
  Check,
  X,
  Gift,
  Download,
  SlidersHorizontal,
  Package,
  Users,
  Wallet,
  Recycle,
  Leaf,
  TrendingUp,
  ArrowUpRight,
  Trash2,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Stat, Status } from "@/components/Widgets";
import type { Material } from "@/types";
import type { WorkspaceContext } from "@/hooks/useWorkspace";
import { Notice, Heading } from "@/components/views/ViewParts";
const materials: Material[] = ["Plastic", "Fabric", "Stationery"];

export default function AnalyticsView({ ctx }: { ctx: WorkspaceContext }) {
  const {path,isStudent, allKg,  money,  transactions,  donations,  shellTitle,  shellDesc,  downloadCSV,  data,  role,  current,  submitDonation,
    reviewDonation,
    redeem, updateRates, addReward, query, setQuery, message, setMessage,
    material, setMaterial, weight,  setWeight,
    booth, setBooth,  studentId,  setStudentId,  filter,  setFilter,  rates,
    setRates,  conversion,  setConversion,  rewardName,  setRewardName,  rewardPoints,  setRewardPoints,
    rewardPrice,  setRewardPrice,  rewardCategory,  setRewardCategory,  rewardStock,  setRewardStock } = ctx;
  const revenues = [
    { name: "Materials", value: 12500 },
    { name: "Upcycled", value: 8400 },
    { name: "Sponsors", value: 15000 },
    { name: "Workshops", value: 6200 },
  ];
  const total = revenues.reduce((s, r) => s + r.value, 0);
  return (
    <>
      <Heading
        title={
          path.endsWith("finance") ? "Finance & impact" : "Campus analytics"
        }
        desc="A demonstration of CampusLoop's four revenue streams and impact measures."
        action={
          <button onClick={downloadCSV} className="btn-secondary">
            <Download size={15} /> Export donation CSV
          </button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          label="Total demo revenue"
          value={`৳${total.toLocaleString()}`}
          detail="Four business revenue streams"
          icon={Wallet}
        />
        <Stat
          label="Waste diverted"
          value={`${allKg.toFixed(1)} kg`}
          detail="Verified demo donations"
          icon={Recycle}
        />
        <Stat
          label="Artisan income supported"
          value="৳8,500"
          detail="Illustrative sample figure"
          icon={Users}
        />
        <Stat
          label="Upcycled products sold"
          value="36"
          detail="Illustrative sample figure"
          icon={Package}
        />
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div className="panel p-5">
          <h3 className="section-title">Revenue streams</h3>
          <p className="mt-1 text-[11px] text-slate-400">
            Editable-looking sample analytics · BDT
          </p>
          <div className="mt-4 h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenues}>
                <CartesianGrid
                  stroke="#edf2eb"
                  strokeDasharray="3 3"
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip />
                <Bar dataKey="value" fill="#328555" radius={[7, 7, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="panel p-5">
          <h3 className="section-title">Impact measurement</h3>
          <p className="mt-1 text-[11px] text-slate-400">
            Measures identified in the CampusLoop business plan
          </p>
          <div className="mt-5 space-y-4">
            {[
              { label: "Plastic collected", value: "12.4 kg", w: "72%" },
              { label: "Fabric collected", value: "8.6 kg", w: "54%" },
              { label: "Stationery collected", value: "5.2 kg", w: "35%" },
              { label: "Active donors", value: "84", w: "68%" },
            ].map((x) => (
              <div key={x.label}>
                <div className="mb-2 flex justify-between text-xs">
                  <span className="text-slate-600">{x.label}</span>
                  <b>{x.value}</b>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#328555]"
                    style={{ width: x.w }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-xl bg-[#eaf3e6] p-4 text-[11px] leading-5 text-[#456b50]">
            Impact measures: kilograms diverted, active donors, artisan income
            supported and upcycled products sold. Sample figures are
            illustrative, not verified operational results.
          </div>
        </div>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            n: "SDG 8",
            t: "Decent work",
            d: "Affordable materials and hands-on enterprise.",
          },
          {
            n: "SDG 11",
            t: "Sustainable cities",
            d: "A cleaner campus and community.",
          },
          {
            n: "SDG 12",
            t: "Responsible consumption",
            d: "Less waste sent to landfill.",
          },
          {
            n: "SDG 13",
            t: "Climate action",
            d: "Less textile dumping and burning.",
          },
        ].map((s) => (
          <div key={s.n} className="panel p-4">
            <p className="text-[10px] font-bold text-[#328555]">{s.n}</p>
            <h3 className="mt-2 text-sm font-bold">{s.t}</h3>
            <p className="mt-1 text-[11px] leading-5 text-slate-500">{s.d}</p>
          </div>
        ))}
      </div>
    </>
  );
}
