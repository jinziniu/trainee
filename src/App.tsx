import { AuthProvider } from "./pages/AuthContext";
import ThemeProvider from "./providers/ThemeProvider";
import AppRouter from "./Router";

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </ThemeProvider>
  );
}
