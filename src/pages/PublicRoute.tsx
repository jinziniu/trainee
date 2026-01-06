import { useAuth } from "./AuthContext";
import { Navigate, Outlet } from "react-router-dom";
import { FullPageLoader } from "../components/ui/Layout/FullPageLoader";

export default function PublicRoute() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <FullPageLoader />;
  }
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
