import { Routes, Route, Outlet, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import UsersPage from "./pages/UsersPage";
import PublicRoute from "./pages/PublicRoute";
import PrivateRoute from "./pages/PrivateRoute";
import RegisterPage from "./pages/RegisterPage";
import { Box, Flex } from "@chakra-ui/react";
import { Sidebar } from "./components/ui/Layout/Sidebar";
import { Topbar } from "./components/ui/Layout/Topbar";
import ProductsPage from "./pages/ProductsPage";
import AdminsPage from "./pages/AdminsPage";
import TodoOverview from "./pages/ToDoListPage";

function PublicLayout() {
  return (
    <>
      <Outlet />
    </>
  );
}

function PrivateLayout() {
  return (
    <Flex minH="100vh" bg="#F7F8FA">
      <Sidebar />

      <Flex direction="column" flex="1" minW={0}>
        <Box position="sticky" top="0" zIndex={1} bg="#F7F8FA">
          <Topbar />
        </Box>

        <Box flex="1" minW={0} overflowX="hidden" px="32px" py="24px">
          <Outlet />
        </Box>
      </Flex>
    </Flex>
  );
}

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route element={<PublicRoute />}>
        <Route element={<PublicLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
      </Route>

      <Route element={<PrivateRoute />}>
        <Route element={<PrivateLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/admins" element={<AdminsPage />} />
          <Route path="/todos" element={<TodoOverview />} />
        </Route>
      </Route>
    </Routes>
  );
}
