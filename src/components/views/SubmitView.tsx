"use client";
import type React from "react";
import { useState } from "react";
import {
  Plus,  Search,Check, X, Gift, Download, SlidersHorizontal, Package, Users,
  Wallet,
  Recycle, Leaf,TrendingUp,ArrowUpRight,Trash2,} from "lucide-react";
import {
  Bar,BarChart,CartesianGrid,ResponsiveContainer,Tooltip,XAxis,YAxis,PieChart,Pie, Cell} from "recharts";
import { Stat, Status } from "@/components/Widgets";
import type { Material } from "@/types";
import type { WorkspaceContext } from "@/hooks/useWorkspace";
import { Notice, Heading } from "@/components/views/ViewParts";
const materials: Material[] = ["Plastic", "Fabric", "Stationery"];

export default function SubmitView({ ctx }: { ctx: WorkspaceContext }) {
  const {
    path,isStudent, allKg, money, transactions, donations, shellTitle, shellDesc, downloadCSV, data, role, current, submitDonation,
    reviewDonation,
    redeem,
    updateRates, addReward, query, setQuery, message, setMessage, material, setMaterial, weight, setWeight, booth, setBooth, studentId, setStudentId,
    filter,
    setFilter,
    rates,  setRates,  conversion,  setConversion,
  rewardName,
    setRewardName,
    rewardPoints,
    setRewardPoints,
    rewardPrice,setRewardPrice,rewardCategory,
setRewardCategory,
    rewardStock,
    setRewardStock,
  } = ctx;
  return (
    <>
      <Heading
        title="Submit a waste donation"
        desc="Drop sorted campus waste and let a volunteer verify its weight."
      />
      <div className="grid gap-5 xl:grid-cols-[1.2fr_.8fr]">
        <form
          className="panel space-y-4 p-5"
          onSubmit={(e) => {
            e.preventDefault();
            submitDonation({
              studentId,
              material,
              estimatedWeight: Number(weight),
              booth,
            });
            setMessage(
              "Donation request submitted. It is now waiting for volunteer verification.",
            );
          }}>
          <div>
            <label className="mb-1.5 block text-xs font-semibold">
              Student ID
            </label>
            <input
              className="field"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              required
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold">
                Material category
              </label>
              <select
                className="field"
                value={material}
                onChange={(e) => setMaterial(e.target.value as Material)}>
                {materials.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold">
                Estimated weight (KG)
              </label>
              <input
                className="field"
                type="number"
                min="0.1"
                step="0.1"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                required
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold">
              Collection booth
            </label>
            <select
              className="field"
              value={booth}
              onChange={(e) => setBooth(e.target.value)}>
              <option>Central Library Booth</option>
              <option>Main Gate Booth</option>
            </select>
          </div>
          <div className="rounded-xl bg-[#f2f7f0] p-4">
            <p className="text-xs font-semibold text-[#315842]">
              Estimated points (subject to verified weight)
            </p>
            <p className="mt-1 text-2xl font-bold text-[#237c4b]">
              {Math.round(
                Number(weight || 0) * data.rates[material],
              ).toLocaleString()}{" "}
              pts
            </p>
            <p className="mt-1 text-[10px] text-slate-500">
              Pending submissions do not earn points. A volunteer must verify
              your donation first.
            </p>
          </div>
          {message && <Notice>{message}</Notice>}
          <button className="btn-primary w-full">
            <Plus size={15} /> Submit donation request
          </button>
        </form>
        <div className="space-y-4">
          <div className="panel p-5">
            <h3 className="section-title">Current reward rates</h3>
            <p className="mt-1 text-[11px] text-slate-400">
              Demo rates configured by the admin
            </p>
            <div className="mt-4 space-y-3">
              {materials.map((m) => (
                <div
                  key={m}
                  className="flex justify-between border-b border-slate-100 pb-3 text-xs">
                  <span>{m}</span>
                  <b className="text-[#237c4b]">{data.rates[m]} pts / kg</b>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-lg bg-[#fff4df] p-3 text-[11px] leading-5 text-[#8b6a36]">
              Final points are calculated from the verified weight entered by
              the volunteer.
            </div>
          </div>
          <div className="rounded-2xl bg-[#103b2c] p-5 text-white">
            <Recycle size={24} className="text-emerald-300" />
            <h3 className="mt-3 font-bold">Waste becomes value.</h3>
            <p className="mt-2 text-xs leading-5 text-emerald-100/75">
              Your sorted plastic, fabric and stationery can support local
              makers and help build a cleaner campus.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
