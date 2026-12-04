"use client";
import type React from "react";
import { useState } from "react";
import { Plus, Search,  Check,  X,  Gift,  Download,  SlidersHorizontal,  Package,
  Users,  Wallet,  Recycle,  Leaf,  TrendingUp,  ArrowUpRight,  Trash2} from "lucide-react";
import {
  Bar, BarChart, CartesianGrid,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
  PieChart, Pie, Cell,} from "recharts";
import { Stat, Status } from "@/components/Widgets";
import type { Material } from "@/types";
import type { WorkspaceContext } from "@/hooks/useWorkspace";
import { Notice, Heading } from "@/components/views/ViewParts";
const materials: Material[] = ["Plastic", "Fabric", "Stationery"];

export default function HistoryView({ ctx }: { ctx: WorkspaceContext }) {
  const {  path,  isStudent,  allKg,  money,  transactions,  donations,
    shellTitle,  shellDesc,  downloadCSV,  data,  role,  current,  submitDonation,  
    reviewDonation,  redeem,  updateRates,  addReward,  query,
    setQuery,
    message, setMessage, material, setMaterial, weight, setWeight,
    booth, setBooth, studentId, setStudentId, filter,
    setFilter, rates, setRates, conversion, setConversion, rewardName, setRewardName,
    rewardPoints, setRewardPoints, rewardPrice, setRewardPrice, rewardCategory, setRewardCategory, rewardStock, setRewardStock,} = ctx;
 
 
    return (
    <>
      <Heading
        title="Your activity history"
        desc="Track your waste submissions, earned points and redemptions."
        action={
          <button onClick={downloadCSV} className="btn-secondary">
            <Download size={15} /> Export CSV
          </button>
        }
      />
      <div className="mb-4 flex flex-wrap gap-2">
        {["All", "Earned", "Redeemed"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-2 text-xs font-semibold ${filter === f ? "bg-[#237c4b] text-white" : "border border-slate-200 bg-white text-slate-500"}`}>
            {f}
          </button>
        ))}
      </div>
      <div className="panel">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Transaction</th>
                <th>Description</th>
                <th>Type</th>
                <th>Points</th>
                <th>BDT value</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t.id}>
                  <td className="font-semibold">{t.id}</td>
                  <td>{t.description}</td>
                  <td>
                    <span
                      className={
                        t.type === "Earned"
                          ? "text-emerald-700"
                          : "text-rose-600"
                      }>
                      {t.type}
                    </span>
                  </td>
                  <td className="font-bold">
                    {t.type === "Earned" ? "+" : "−"}
                    {t.points}
                  </td>
                  <td>৳{money(t.points)}</td>
                  <td>{t.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <Stat
          label="Total earned"
          value={data.transactions
            .filter(
              (t) => t.studentId === current.studentId && t.type === "Earned",
            )
            .reduce((s, t) => s + t.points, 0)
            .toLocaleString()}
          detail="Points credited"
          icon={Gift}
        />
        <Stat
          label="Total redeemed"
          value={data.transactions
            .filter(
              (t) => t.studentId === current.studentId && t.type === "Redeemed",
            )
            .reduce((s, t) => s + t.points, 0)
            .toLocaleString()}
          detail="Points used"
          icon={Wallet}
        />
        <Stat
          label="Current value"
          value={`৳${money(current.points)}`}
          detail="Available reward value"
          icon={TrendingUp}
        />
      </div>
    </>
  );
}
