import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export type BackendUser = {
  uid: string;
  email: string | null;
  name?: string | null;
  picture?: string | null;
  role: "admin" | "user";
};

async function fetchAuthFromBackend(): Promise<BackendUser | null> {
  try {
    const res = await axios.get("http://localhost:8000/auth_me/");
    return res.data?.user ?? null;
  } catch (error: any) {
    if (error.response?.status === 401) {
      return null;
    }
    throw error;
  }
}

export function useAuthBackend() {
  const { data, isLoading, refetch } = useQuery({
    queryKey: ["auth-backend"],
    queryFn: fetchAuthFromBackend,
    retry: false,
  });

  return {
    backendUser: data ?? null,
    isLoading,
    isAuthenticated: !!data,
    refetch,
  };
}
