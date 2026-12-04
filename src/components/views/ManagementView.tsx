"use client";
import type React from "react";
import { useState } from "react";
import {
  Plus, Search, Check, X, Gift, Download, SlidersHorizontal, Package, Users,
  Wallet, Recycle, Leaf, TrendingUp, ArrowUpRight, Trash2} from "lucide-react";
import {
  Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis,  YAxis,
  PieChart, Pie, Cell,} from "recharts";

import { Stat, Status } from "@/components/Widgets";
import type { Material } from "@/types";
import type { WorkspaceContext } from "@/hooks/useWorkspace";
import { Notice, Heading } from "@/components/views/ViewParts";
const materials: Material[] = ["Plastic", "Fabric", "Stationery"];

export default function ManagementView({ ctx }: { ctx: WorkspaceContext }) {
  const {  path,  isStudent,  allKg,  money,  transactions,
    donations,  shellTitle,  shellDesc,  downloadCSV,  data,  role,  current,
    submitDonation,  reviewDonation,  redeem,  updateRates,  addReward,  query,  setQuery,  message,
    setMessage,  material,  setMaterial,  weight,  setWeight,  booth,
    setBooth,
    studentId,  setStudentId,  filter,  setFilter,  rates,  setRates,
    conversion,  setConversion,  rewardName,  setRewardName,  rewardPoints,  setRewardPoints,  rewardPrice,
    setRewardPrice,   rewardCategory,   setRewardCategory,   rewardStock,   setRewardStock } = ctx;

    
  return (
    <>
      <Heading
        title="CampusLoop management"
        desc="Manage the demo catalogue and explore the campus partner ecosystem."
      />
      <div className="grid gap-5 lg:grid-cols-2">
        <form
          className="panel space-y-3 p-5"
          onSubmit={(e) => {
            e.preventDefault();
            addReward({
              name: rewardName,
              category: rewardCategory,
              description: "New demo reward added by admin.",
              points: Number(rewardPoints),
              price: Number(rewardPrice),
              stock: Number(rewardStock),
              emoji: "🎁",
            });
            setRewardName("");
            setMessage("New reward added to the catalogue.");
          }}>
          <h3 className="section-title">Add a reward</h3>
          <input
            className="field"
            placeholder="Reward name"
            value={rewardName}
            onChange={(e) => setRewardName(e.target.value)}
            required
          />
          <select
            className="field"
            value={rewardCategory}
            onChange={(e) => setRewardCategory(e.target.value)}>
            <option>Campus Canteen</option>
            <option>Print Shops</option>
            <option>Upcycled Products</option>
          </select>
          <div className="grid grid-cols-3 gap-2">
            <input
              className="field"
              type="number"
              placeholder="Points"
              value={rewardPoints}
              onChange={(e) => setRewardPoints(e.target.value)}
            />
            <input
              className="field"
              type="number"
              placeholder="BDT"
              value={rewardPrice}
              onChange={(e) => setRewardPrice(e.target.value)}
            />
            <input
              className="field"
              type="number"
              placeholder="Stock"
              value={rewardStock}
              onChange={(e) => setRewardStock(e.target.value)}
            />
          </div>
          <button className="btn-primary w-full">
            <Plus size={15} /> Add reward
          </button>
          {message && <Notice>{message}</Notice>}
        </form>
        <div className="panel p-5">
          <h3 className="section-title">Campus partners</h3>
          <div className="mt-4 space-y-3">
            {[
              {
                n: "Campus Canteens",
                d: "Accept reward points and offer student discounts.",
                i: "🍽️",
              },
              {
                n: "Print Shops",
                d: "Redeem points for printing and photocopy services.",
                i: "🖨️",
              },
              {
                n: "Local Artisans",
                d: "Purchase sorted material and create upcycled goods.",
                i: "🧵",
              },
              {
                n: "Eco-conscious Brands",
                d: "Sponsor campus sustainability initiatives.",
                i: "🌱",
              },
            ].map((p) => (
              <div key={p.n} className="flex gap-3 rounded-xl bg-[#f7faf6] p-3">
                <span className="text-2xl">{p.i}</span>
                <div>
                  <p className="text-xs font-bold">{p.n}</p>
                  <p className="mt-1 text-[11px] text-slate-500">{p.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
