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

export default function VolunteerView({ ctx }: { ctx: WorkspaceContext }) {
  const {
    path,
    isStudent,
    allKg,
    money,
    transactions,
    donations,
    shellTitle,
    shellDesc,
    downloadCSV,
    data,
    role,
    current,
    submitDonation,
    reviewDonation,
    redeem,
    updateRates,
    addReward,
    query,
    setQuery,
    message,
    setMessage,
    material,
    setMaterial,
    weight,
    setWeight,
    booth,
    setBooth,
    studentId,
    setStudentId,
    filter,
    setFilter,
    rates,
    setRates,
    conversion,
    setConversion,
    rewardName,
    setRewardName,
    rewardPoints,
    setRewardPoints,
    rewardPrice,
    setRewardPrice,
    rewardCategory,
    setRewardCategory,
    rewardStock,
    setRewardStock,
  } = ctx;
  return (
    <>
      <Heading
        title="Donation verification queue"
        desc="Search student requests, verify actual weight and approve or reject donations."
        action={
          <button onClick={downloadCSV} className="btn-secondary">
            <Download size={15} /> Export
          </button>
        }
      />
      <div className="mb-4 grid gap-3 sm:grid-cols-[1fr_auto]">
        <div className="relative">
          <Search className="absolute left-3 top-3 text-slate-400" size={16} />
          <input
            className="field pl-9"
            placeholder="Search student, ID, material or donation..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select
          className="field sm:w-40"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          <option>Pending</option>
          <option>Approved</option>
          <option>Rejected</option>
        </select>
      </div>
      <div className="panel">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Request</th>
                <th>Student</th>
                <th>Material</th>
                <th>Est. weight</th>
                <th>Verified weight</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {donations.map((d) => (
                <tr key={d.id}>
                  <td className="font-bold">{d.id}</td>
                  <td>
                    <b className="block text-slate-700">{d.studentName}</b>
                    <small>{d.studentId}</small>
                  </td>
                  <td>{d.material}</td>
                  <td>{d.estimatedWeight} kg</td>
                  <td>
                    {d.status === "Approved" ? `${d.verifiedWeight} kg` : "—"}
                  </td>
                  <td>
                    <Status status={d.status} />
                  </td>
                  <td>
                    {d.status === "Pending" ? (
                      <div className="flex items-center gap-2">
                        <input
                          aria-label="Verified weight"
                          className="field w-20 !px-2 !py-2"
                          type="number"
                          min="0.1"
                          step="0.1"
                          defaultValue={d.estimatedWeight}
                          id={`weight-${d.id}`}
                        />
                        <button
                          title="Approve"
                          onClick={() => {
                            const input = document.getElementById(
                              `weight-${d.id}`,
                            ) as HTMLInputElement;
                            reviewDonation(
                              d.id,
                              "Approved",
                              Number(input.value),
                            );
                            setMessage(
                              `${d.id} approved. Points credited to ${d.studentName}.`,
                            );
                          }}
                          className="rounded-lg bg-emerald-100 p-2 text-emerald-700">
                          <Check size={15} />
                        </button>
                        <button
                          title="Reject"
                          onClick={() => {
                            reviewDonation(d.id, "Rejected", 0);
                            setMessage(`${d.id} rejected.`);
                          }}
                          className="rounded-lg bg-rose-100 p-2 text-rose-600">
                          <X size={15} />
                        </button>
                      </div>
                    ) : (
                      <span className="text-[10px] text-slate-400">
                        Reviewed
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {message && (
        <div className="mt-4">
          <Notice>{message}</Notice>
        </div>
      )}
      <p className="mt-3 text-[10px] text-slate-400">
        Demo only: volunteer approvals update this browser's local data.
      </p>
    </>
  );
}
