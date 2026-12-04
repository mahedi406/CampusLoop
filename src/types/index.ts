export type Role = "student" | "volunteer" | "admin";
export type Material = "Plastic" | "Fabric" | "Stationery";
export type Status = "Pending" | "Approved" | "Rejected";
export interface Person {
  id: string;
  name: string;
  studentId: string;
  role: Role;
  points: number;
}
export interface Donation {
  id: string;
  studentId: string;
  studentName: string;
  material: Material;
  estimatedWeight: number;
  verifiedWeight: number;
  booth: string;
  status: Status;
  points: number;
  date: string;
}
export interface Reward {
  id: string;
  name: string;
  category: string;
  description: string;
  points: number;
  price: number;
  stock: number;
  emoji: string;
}
export interface Transaction {
  id: string;
  studentId: string;
  description: string;
  type: "Earned" | "Redeemed";
  points: number;
  date: string;
}
export interface AppData {
  people: Person[];
  donations: Donation[];
  rewards: Reward[];
  transactions: Transaction[];
  rates: Record<Material, number>;
  bdtPerPoint: number;
}
