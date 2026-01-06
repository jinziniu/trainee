import { api } from "./cilent";

export type AuthUser = {
  uid: string;
  email: string;
  name?: string;
  
  picture?: string;
  role: "admin" | "user";
};

export type AuthResponse = {
  authenticated: boolean;
  user: AuthUser | null;
};

export async function fetchAuth(): Promise<AuthUser | null> {
  const res = await api.get<AuthResponse>("/auth");

  if (!res.data.authenticated) return null;

  return res.data.user;
}
