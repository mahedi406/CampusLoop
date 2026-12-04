"use client";
import type React from "react";
import { useState } from "react";
import { Plus, Search, Check, X, Gift, Download, SlidersHorizontal, Package, Users, Wallet,
  Recycle,
  Leaf,  TrendingUp,  ArrowUpRight,  Trash2,} from "lucide-react";
import {
  Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis,
  YAxis, PieChart, Pie, Cell,} from "recharts";
import { Stat, Status } from "@/components/Widgets";
import type { Material } from "@/types";
import type { WorkspaceContext } from "@/hooks/useWorkspace";
import { Notice, Heading } from "@/components/views/ViewParts";
const materials: Material[] = ["Plastic", "Fabric", "Stationery"];

export default function StudentsView({ ctx }: { ctx: WorkspaceContext }) {
  const {
    path,  isStudent,  allKg,  money,  transactions,  donations,  shellTitle,  shellDesc,  downloadCSV,
    data,
    role,   current,   submitDonation,   reviewDonation,   redeem,   updateRates,   addReward,   query,   setQuery,
    message,
    setMessage,   material,   setMaterial,weight,setWeight,booth,setBooth,studentId,setStudentId,filter,
    setFilter,
    rates,setRates,conversion,setConversion,rewardName,setRewardName,rewardPoints,setRewardPoints,rewardPrice,setRewardPrice,
    rewardCategory,setRewardCategory,rewardStock,setRewardStock} = ctx;
    
  return (
    <>
      <Heading
        title="Student directory"
        desc="Explore the sample campus donor community."
      />
      <div className="mb-4 relative">
        <Search className="absolute left-3 top-3 text-slate-400" size={16} />
        <input
          className="field pl-9"
          placeholder="Search by name or student ID"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="panel">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Student ID</th>
                <th>Available points</th>
                <th>BDT value</th>
                <th>Approved donations</th>
              </tr>
            </thead>
            <tbody>
              {data.people
                .filter(
                  (p) =>
                    p.role === "student" &&
                    `${p.name} ${p.studentId}`
                      .toLowerCase()
                      .includes(query.toLowerCase()),
                )
                .map((p) => (
                  <tr key={p.id}>
                    <td className="font-semibold text-slate-700">{p.name}</td>
                    <td>{p.studentId}</td>
                    <td className="font-bold">{p.points.toLocaleString()}</td>
                    <td>৳{money(p.points)}</td>
                    <td>
                      {
                        data.donations.filter(
                          (d) =>
                            d.studentId === p.studentId &&
                            d.status === "Approved",
                        ).length
                      }
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
