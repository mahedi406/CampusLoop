"use client";
import type React from "react";
import { useState } from "react";
import { Plus, Search, Check, X, Gift, Download, SlidersHorizontal, Package, Users, Wallet, Recycle, Leaf,
     TrendingUp, ArrowUpRight, Trash2,} from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, PieChart, Pie, Cell,} from "recharts";
import { Stat, Status } from "@/components/Widgets";
import type { Material } from "@/types";
import type { WorkspaceContext } from "@/hooks/useWorkspace";
import { Notice, Heading } from "@/components/views/ViewParts";
const materials: Material[] = ["Plastic", "Fabric", "Stationery"];

export default function DashboardView({ ctx }: { ctx: WorkspaceContext }) {
  const {  path,  isStudent,  allKg,  money,  transactions,  donations,  shellTitle,
    shellDesc, downloadCSV, data, role, current, submitDonation, reviewDonation,
     redeem, updateRates, addReward, query, setQuery, message, setMessage,
    material, setMaterial,  weight,  setWeight,  booth,  setBooth,  studentId,  setStudentId,
    filter,  setFilter,  rates,  setRates,  conversion,  setConversion,  rewardName,  setRewardName, rewardPoints,
    setRewardPoints,  rewardPrice,
    setRewardPrice,
    rewardCategory,  setRewardCategory,  rewardStock,  setRewardStock,
  } = ctx;
  const mine = data.donations.filter((d) => d.studentId === current.studentId);
  const kg = mine
    .filter((d) => d.status === "Approved")
    .reduce((s, d) => s + d.verifiedWeight, 0);
  const earned = data.transactions
    .filter((t) => t.studentId === current.studentId && t.type === "Earned")
    .reduce((s, t) => s + t.points, 0);
  const redeemed = data.transactions
    .filter((t) => t.studentId === current.studentId && t.type === "Redeemed")
    .reduce((s, t) => s + t.points, 0);
  const pending = data.donations.filter((d) => d.status === "Pending").length;
  return (
    <>
      <Heading
        title={
          role === "admin"
            ? "CampusLoop overview"
            : role === "volunteer"
              ? "Volunteer operations"
              : "Your campus impact"
        }
        desc={`Welcome, ${current.name}. Track waste, rewards and community impact.`}
        action={
          <button onClick={downloadCSV} className="btn-secondary">
            <Download size={15} /> Export data
          </button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {role === "student" ? (
          <>
            <Stat
              label="Available points"
              value={current.points.toLocaleString()}
              detail={`৳${money(current.points)} equivalent`}
              icon={Gift}
            />
            <Stat
              label="Total earned"
              value={earned.toLocaleString()}
              detail="Points from approved donations"
              icon={TrendingUp}
            />
            <Stat
              label="Points redeemed"
              value={redeemed.toLocaleString()}
              detail="Used for campus rewards"
              icon={Wallet}
            />
            <Stat
              label="Waste diverted"
              value={`${kg.toFixed(1)} kg`}
              detail="Your verified contributions"
              icon={Recycle}
            />
          </>
        ) : (
          <>
            <Stat
              label="Total students"
              value={String(
                data.people.filter((p) => p.role === "student").length,
              )}
              detail="Sample campus community"
              icon={Users}
            />
            <Stat
              label="Pending requests"
              value={String(pending)}
              detail="Awaiting verification"
              icon={Package}
            />
            <Stat
              label="Waste collected"
              value={`${allKg.toFixed(1)} kg`}
              detail="Verified donations"
              icon={Recycle}
            />
            <Stat
              label="Points issued"
              value={data.donations
                .reduce((s, d) => s + d.points, 0)
                .toLocaleString()}
              detail="Demo ledger"
              icon={Gift}
            />
          </>
        )}
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-[1.3fr_.7fr]">
        <div className="panel p-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="section-title">Your reward balance</h3>
              <p className="mt-1 text-[11px] text-slate-400">
                Point-to-BDT conversion
              </p>
            </div>
            <Wallet className="text-[#328555]" />
          </div>
          <p className="mt-4 text-4xl font-bold text-[#173c2e]">
            ৳{money(current.points)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {current.points.toLocaleString()} points · 1 point = ৳
            {data.bdtPerPoint.toFixed(2)}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a className="btn-primary" href="/dashboard/submit">
              <Plus size={15} /> Submit waste
            </a>
            <a className="btn-secondary" href="/dashboard/rewards">
              <Gift size={15} /> Redeem points
            </a>
          </div>
        </div>
        <div className="rounded-2xl bg-[#103b2c] p-5 text-white">
          <Leaf className="text-emerald-300" />
          <h3 className="mt-3 font-bold">Waste in, value out.</h3>
          <p className="mt-2 text-xs leading-5 text-emerald-100/75">
            Drop sorted waste, let volunteers verify it, redeem points and
            support local makers.
          </p>
          <div className="mt-4 grid grid-cols-4 gap-1 text-center text-[9px]">
            {["Drop", "Weigh", "Redeem", "Sell"].map((x, i) => (
              <div key={x} className="rounded-lg bg-white/10 p-2">
                <b className="block text-emerald-200">0{i + 1}</b>
                {x}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="panel mt-5">
        <div className="flex items-center justify-between p-5">
          <div>
            <h3 className="section-title">Recent donations</h3>
            <p className="mt-1 text-[11px] text-slate-400">
              Latest activity in your demo account
            </p>
          </div>
          <a
            href="/dashboard/history"
            className="text-xs font-semibold text-[#237c4b]">
            View history <ArrowUpRight className="inline" size={14} />
          </a>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Donation ID</th>
                <th>Material</th>
                <th>Weight</th>
                <th>Points</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {mine.slice(0, 5).map((d) => (
                <tr key={d.id}>
                  <td className="font-semibold">{d.id}</td>
                  <td>{d.material}</td>
                  <td>
                    {d.status === "Approved"
                      ? d.verifiedWeight
                      : d.estimatedWeight}{" "}
                    kg
                  </td>
                  <td>{d.points}</td>
                  <td>
                    <Status status={d.status} />
                  </td>
                  <td>{d.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
