
export type AdminStatus = "Active" | "Disabled";
export type WorkType = "Remote" | "In Person";

export interface Person {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

export interface Admin extends Person {
  totalEarnings: number; 
  totalProjects: number;
  status: AdminStatus;
  workType: WorkType;
}

export type DealStatus = "In Negotiation" | "Closed - Won" | "Closed - Lost";

export interface UserProject extends Person {
  projectName: string;
  revenue: number;
  status: DealStatus;
}
