"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";
import type { Material } from "@/types";
const materials: Material[] = ["Plastic", "Fabric", "Stationery"];
export function useWorkspace() {
  const path = usePathname();
  const {
    data,
    role,
    current,
    submitDonation,
    reviewDonation,
    redeem,
    updateRates,
    addReward,
  } = useStore();
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const [material, setMaterial] = useState<Material>("Plastic");
  const [weight, setWeight] = useState("1");
  const [booth, setBooth] = useState("Central Library Booth");
  const [studentId, setStudentId] = useState(current.studentId);
  const [filter, setFilter] = useState("All");
  const [rates, setRates] = useState(data.rates);
  const [conversion, setConversion] = useState(String(data.bdtPerPoint));
  const [rewardName, setRewardName] = useState("");
  const [rewardPoints, setRewardPoints] = useState("300");
  const [rewardPrice, setRewardPrice] = useState("30");
  const [rewardCategory, setRewardCategory] = useState("Upcycled Products");
  const [rewardStock, setRewardStock] = useState("10");
  const isStudent = role === "student";
  const allKg = data.donations
    .filter((d) => d.status === "Approved")
    .reduce((s, d) => s + d.verifiedWeight, 0);
  const money = (p: number) =>
    (p * data.bdtPerPoint).toLocaleString("en-BD", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  const transactions = data.transactions
    .filter((t) => (isStudent ? t.studentId === current.studentId : true))
    .filter((t) => filter === "All" || t.type === filter);
  const donations = data.donations
    .filter((d) =>
      role === "student" ? d.studentId === current.studentId : true,
    )
    .filter((d) => filter === "All" || d.status === filter)
    .filter((d) =>
      `${d.id} ${d.studentName} ${d.studentId} ${d.material}`
        .toLowerCase()
        .includes(query.toLowerCase()),
    );
  const shellTitle = path.includes("submit")
    ? "Submit waste"
    : path.includes("rewards")
      ? "Reward marketplace"
      : path.includes("history")
        ? "Activity history"
        : path.includes("volunteer")
          ? "Donation verification"
          : path.includes("students")
            ? "Student directory"
            : path.includes("finance")
              ? "Finance & impact"
              : path.includes("analytics")
                ? "Analytics"
                : path.includes("settings")
                  ? "System settings"
                  : "Rewards & partners";
  const shellDesc = "CampusLoop · Team Impact_X · Jagannath University";
  function downloadCSV() {
    const rows = [
      [
        "ID",
        "Student",
        "Student ID",
        "Material",
        "Weight",
        "Points",
        "Status",
        "Date",
      ],
      ...data.donations.map((d) => [
        d.id,
        d.studentName,
        d.studentId,
        d.material,
        d.status === "Approved" ? d.verifiedWeight : d.estimatedWeight,
        d.points,
        d.status,
        d.date,
      ]),
    ];
    const csv = rows
      .map((r) =>
        r.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(","),
      )
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "campusloop-donations.csv";
    a.click();
    URL.revokeObjectURL(url);
  }
  return {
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
  };
}

export type WorkspaceContext = ReturnType<typeof useWorkspace>;
