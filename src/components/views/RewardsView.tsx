"use client";
import type React from "react";
import { useState } from "react";
import {Plus,
  Search, Check,
  X,
  Gift, Download, SlidersHorizontal, Package, Users, Wallet, Recycle, Leaf, TrendingUp, ArrowUpRight, Trash2,} from "lucide-react";
import {
  Bar, BarChart, CartesianGrid,
  ResponsiveContainer,  Tooltip, XAxis, YAxis, PieChart, Pie, Cell} from "recharts";
import { Stat, Status } from "@/components/Widgets";
import type { Material } from "@/types";
import type { WorkspaceContext } from "@/hooks/useWorkspace";
import { Notice, Heading } from "@/components/views/ViewParts";
const materials: Material[] = ["Plastic", "Fabric", "Stationery"];

export default function RewardsView({ ctx }: { ctx: WorkspaceContext }) {
  const {
    path, isStudent,  allKg,  money, transactions, donations, shellTitle, shellDesc, downloadCSV, data,
    role,
    current,  submitDonation,  reviewDonation,  redeem,  updateRates,  addReward,  query,  setQuery,  message,
    setMessage,  material,  setMaterial,  weight,  setWeight,  booth,  setBooth,  studentId,  setStudentId,  filter,
    setFilter,
    rates,   setRates,   conversion,   setConversion,   rewardName,   setRewardName,   rewardPoints,   setRewardPoints,
    rewardPrice, setRewardPrice, rewardCategory, setRewardCategory, rewardStock, setRewardStock,} = ctx;

    
  return (
    <>
      <Heading
        title={
          path.includes("/admin")
            ? "Rewards & partner catalogue"
            : "Redeem your points"
        }
        desc={
          path.includes("/admin")
            ? "Manage the demo reward catalogue and inventory."
            : "Use your points at campus canteens, print shops and for upcycled products."
        }
      />
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="rounded-xl bg-[#103b2c] px-4 py-3 text-white">
          <p className="text-[10px] uppercase tracking-widest text-emerald-200">
            {isStudent ? "Your balance" : "Demo student balance"}
          </p>
          <p className="mt-1 text-xl font-bold">
            {current.points.toLocaleString()}{" "}
            <span className="text-xs font-normal">
              pts · ৳{money(current.points)}
            </span>
          </p>
        </div>
        <span className="text-xs text-slate-500">
          {data.rewards.length} available rewards
        </span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {data.rewards.map((r) => (
          <div key={r.id} className="panel overflow-hidden">
            <div className="flex h-36 items-center justify-center bg-gradient-to-br from-[#eaf3e6] to-[#f8f5e9] text-6xl">
              {r.emoji}
            </div>
            <div className="p-5">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#398455]">
                {r.category}
              </p>
              <h3 className="mt-2 font-bold text-[#173c2e]">{r.name}</h3>
              <p className="mt-1 min-h-9 text-[11px] leading-5 text-slate-500">
                {r.description}
              </p>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="text-lg font-bold text-[#237c4b]">
                    {r.points.toLocaleString()} pts
                  </p>
                  <p className="text-[10px] text-slate-400">
                    ৳{r.price} value · {r.stock} left
                  </p>
                </div>
                <button
                  disabled={r.stock < 1 || current.points < r.points}
                  onClick={() =>
                    setMessage(
                      redeem(r.id)
                        ? `Success! Demo redemption code: CL-${Date.now().toString().slice(-6)}`
                        : "Not enough points or item out of stock.",
                    )
                  }
                  className="btn-primary disabled:cursor-not-allowed disabled:opacity-40">
                  Redeem
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {message && (
        <div className="mt-4">
          <Notice>{message}</Notice>
        </div>
      )}
    </>
  );
}
