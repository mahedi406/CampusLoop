"use client";
import type React from "react";
import { useState } from "react";
import {
  Plus, Search, Check, X, Gift,  Download,  SlidersHorizontal,
  Package, Users, Wallet, Recycle, Leaf, TrendingUp, ArrowUpRight, Trash2} from "lucide-react";
import {
  Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, PieChart,
  Pie,Cell} from "recharts";

import { Stat, Status } from "@/components/Widgets";
import type { Material } from "@/types";
import type { WorkspaceContext } from "@/hooks/useWorkspace";
import { Notice, Heading } from "@/components/views/ViewParts";
const materials: Material[] = ["Plastic", "Fabric", "Stationery"];

export default function SettingsView({ ctx }: { ctx: WorkspaceContext }) {
  const {   path,
    isStudent,  allKg,  money,  transactions,  donations,  shellTitle,  shellDesc,  downloadCSV,  data,  role,  current,  submitDonation,  reviewDonation,
    redeem,updateRates, addReward,  query,  setQuery,  message,  setMessage,
    material,  setMaterial,  weight,  setWeight,  booth,  setBooth,  studentId,  setStudentId,  filter,  setFilter,
    rates,
    setRates,  conversion,  setConversion,  rewardName,  setRewardName,  rewardPoints,  setRewardPoints,  rewardPrice,
    setRewardPrice,  rewardCategory,  setRewardCategory,  rewardStock,  setRewardStock } = ctx;
    
  return (
    <>
      <Heading
        title="System settings"
        desc="Configure point rates and point-to-BDT conversion for this browser demo."
      />
      <div className="grid gap-5 lg:grid-cols-2">
        <form
          className="panel space-y-4 p-5"
          onSubmit={(e) => {
            e.preventDefault();
            updateRates(rates, Number(conversion));
            setMessage("Point rates and conversion settings saved.");
          }}>
          <h3 className="section-title">Reward point configuration</h3>
          {materials.map((m) => (
            <div key={m}>
              <label className="mb-1.5 block text-xs font-semibold">
                {m} · points per KG
              </label>
              <input
                className="field"
                type="number"
                min="0"
                value={rates[m]}
                onChange={(e) =>
                  setRates((old) => ({ ...old, [m]: Number(e.target.value) }))
                }
              />
            </div>
          ))}
          <div>
            <label className="mb-1.5 block text-xs font-semibold">
              BDT value per point
            </label>
            <input
              className="field"
              type="number"
              min="0"
              step="0.01"
              value={conversion}
              onChange={(e) => setConversion(e.target.value)}
            />
          </div>
          <button className="btn-primary w-full">Save configuration</button>
          {message && <Notice>{message}</Notice>}
        </form>
        <div className="panel p-5">
          <h3 className="section-title">Live calculation preview</h3>
          <p className="mt-1 text-[11px] text-slate-400">
            Illustrative example using current form values.
          </p>
          {materials.map((m) => (
            <div
              key={m}
              className="mt-4 flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <p className="text-xs font-semibold">1 KG {m}</p>
                <p className="text-[10px] text-slate-400">{rates[m]} points</p>
              </div>
              <b className="text-[#237c4b]">
                ৳{(rates[m] * Number(conversion)).toFixed(2)}
              </b>
            </div>
          ))}
          <div className="mt-5 rounded-xl bg-[#eaf3e6] p-4 text-xs leading-5 text-[#456b50]">
            The business plan requires points to redeem below the price of
            collected material and partner discounts to be capped. These rates
            are demo placeholders, not confirmed business rules.
          </div>
        </div>
      </div>
    </>
  );
}
