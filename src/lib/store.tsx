"use client";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type {
  AppData,
  Donation,
  Material,
  Person,
  Reward,
  Role,
} from "@/types";
import { initialData } from "./data";
type Store = {
  data: AppData;
  role: Role;
  current: Person;
  setRole: (r: Role) => void;
  submitDonation: (
    d: Omit<
      Donation,
      "id" | "status" | "points" | "verifiedWeight" | "date" | "studentName"
    >,
  ) => void;
  reviewDonation: (
    id: string,
    status: "Approved" | "Rejected",
    weight: number,
  ) => void;
  redeem: (id: string) => boolean;
  updateRates: (rates: AppData["rates"], conversion: number) => void;
  addReward: (r: Omit<Reward, "id">) => void;
  reset: () => void;
  switchPerson: (id: string) => void;
};
const Ctx = createContext<Store | null>(null);
export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<AppData>(initialData);
  const [role, setRoleState] = useState<Role>("student");
  const [personId, setPersonId] = useState("p1");
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem("campusloop-demo-v1");
      if (raw) setData(JSON.parse(raw) as AppData);
      const savedRole = localStorage.getItem("campusloop-role") as Role | null;
      const savedPerson = localStorage.getItem("campusloop-person");
      if (savedRole) setRoleState(savedRole);
      if (savedPerson) setPersonId(savedPerson);
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem("campusloop-demo-v1", JSON.stringify(data));
  }, [data, ready]);
  const current = data.people.find((p) => p.id === personId) ?? data.people[0];
  const setRole = (r: Role) => {
    setRoleState(r);
    localStorage.setItem("campusloop-role", r);
    const next = data.people.find((p) => p.role === r);
    if (next) {
      setPersonId(next.id);
      localStorage.setItem("campusloop-person", next.id);
    }
  };
  const switchPerson = (id: string) => {
    const p = data.people.find((x) => x.id === id);
    if (p) {
      setPersonId(id);
      setRoleState(p.role);
      localStorage.setItem("campusloop-person", id);
      localStorage.setItem("campusloop-role", p.role);
    }
  };
  const submitDonation = useCallback(
    (
      input: Omit<
        Donation,
        "id" | "status" | "points" | "verifiedWeight" | "date" | "studentName"
      >,
    ) => {
      const p = data.people.find((x) => x.studentId === input.studentId);
      if (!p) return;
      setData((old) => ({
        ...old,
        donations: [
          {
            ...input,
            id: `CL-${Date.now().toString().slice(-6)}`,
            studentName: p.name,
            status: "Pending",
            points: 0,
            verifiedWeight: 0,
            date: new Date().toISOString().slice(0, 10),
          },
          ...old.donations,
        ],
      }));
    },
    [data.people],
  );
  const reviewDonation = (
    id: string,
    status: "Approved" | "Rejected",
    weight: number,
  ) =>
    setData((old) => {
      const donation = old.donations.find((d) => d.id === id);
      if (!donation || donation.status !== "Pending") return old;
      const points =
        status === "Approved"
          ? Math.round(weight * old.rates[donation.material])
          : 0;
      const nextDonation = {
        ...donation,
        status,
        verifiedWeight: status === "Approved" ? weight : 0,
        points,
      };
      return {
        ...old,
        donations: old.donations.map((d) => (d.id === id ? nextDonation : d)),
        people: old.people.map((p) =>
          p.studentId === donation.studentId
            ? { ...p, points: p.points + points }
            : p,
        ),
        transactions: points
          ? [
              {
                id: `T-${Date.now()}`,
                studentId: donation.studentId,
                description: `${donation.material} donation · ${weight} kg`,
                type: "Earned",
                points,
                date: new Date().toISOString().slice(0, 10),
              },
              ...old.transactions,
            ]
          : old.transactions,
      };
    });
  const redeem = (id: string) => {
    const reward = data.rewards.find((r) => r.id === id);
    const person = data.people.find((p) => p.id === personId);
    if (!reward || !person || person.points < reward.points || reward.stock < 1)
      return false;
    setData((old) => ({
      ...old,
      people: old.people.map((p) =>
        p.id === personId ? { ...p, points: p.points - reward.points } : p,
      ),
      rewards: old.rewards.map((r) =>
        r.id === id ? { ...r, stock: r.stock - 1 } : r,
      ),
      transactions: [
        {
          id: `T-${Date.now()}`,
          studentId: person.studentId,
          description: `${reward.name} redemption`,
          type: "Redeemed",
          points: reward.points,
          date: new Date().toISOString().slice(0, 10),
        },
        ...old.transactions,
      ],
    }));
    return true;
  };
  const updateRates = (rates: AppData["rates"], conversion: number) =>
    setData((old) => ({ ...old, rates, bdtPerPoint: conversion }));
  const addReward = (r: Omit<Reward, "id">) =>
    setData((old) => ({
      ...old,
      rewards: [...old.rewards, { ...r, id: `r-${Date.now()}` }],
    }));
  const reset = () => {
    setData(initialData);
    setPersonId("p1");
    setRoleState("student");
    localStorage.removeItem("campusloop-demo-v1");
    localStorage.setItem("campusloop-person", "p1");
    localStorage.setItem("campusloop-role", "student");
  };
  const value = useMemo(
    () => ({
      data,
      role,
      current,
      setRole,
      submitDonation,
      reviewDonation,
      redeem,
      updateRates,
      addReward,
      reset,
      switchPerson,
    }),
    [
      data,
      role,
      current,
      submitDonation,
      reviewDonation,
      redeem,
      updateRates,
      addReward,
    ],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export function useStore() {
  const value = useContext(Ctx);
  if (!value) throw new Error("useStore must be used inside StoreProvider");
  return value;
}
