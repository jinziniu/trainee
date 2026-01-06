// src/pages/AuthContext.tsx
import {
  createContext,
  useState,
  useEffect,
  type ReactNode,
  useContext,
} from "react";
import { auth } from "../firebase/firebase";
import {
  type User as FirebaseUser,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";

// User 就是 Firebase 的 User
type User = FirebaseUser | null;

type AuthContextType = {
  user: User;
  isAuthenticated: boolean;
  isLoading: boolean; // ✅ 不要再用 ?，必须有
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  register: (
    name: string,
    email: string,
    password: string,
    phone?: string,
    dob?: string
  ) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>(null);
  const [isLoading, setIsLoading] = useState(true); // ✅ 默认在“检测中”

  // 监听 Firebase 登录状态（支持刷新后保持登录）
  useEffect(() => {
    const unsub = onAuthStateChanged(
      auth,
      (fbUser) => {
        setUser(fbUser);
        setIsLoading(false); // ✅ 第一次拿到结果，结束 loading
      },
      () => {
        // 失败也要结束 loading
        setUser(null);
        setIsLoading(false);
      }
    );
    return unsub;
  }, []);

  // 真·登录：调用 Firebase
  const login = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
    // user 会由 onAuthStateChanged 自动更新
  };

  // 真·注册：调用 Firebase
  const register = async (
    name: string,
    email: string,
    password: string,
    _phone?: string,
    _dob?: string
  ) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    if (name) {
      await updateProfile(cred.user, { displayName: name });
    }
  };

  // 真·登出：调用 Firebase
  const logout = async () => {
    await signOut(auth);
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider
      value={{ user, login, logout, register, isAuthenticated, isLoading }} // ✅ 把 isLoading 丢进去
    >
      {children}
    </AuthContext.Provider>
  );
}

// 保持你的 useAuth API 不变
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
