import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { User, Role } from "@/types";
import { seedUsers } from "@/lib/seed";

interface AuthState {
  user: User | null;
  users: User[];
  signIn: (email: string, password: string) => { ok: boolean; error?: string };
  signUp: (name: string, email: string, password: string) => { ok: boolean; error?: string };
  signOut: () => void;
  enroll: (courseId: string) => void;
  isEnrolled: (courseId: string) => boolean;
  hasRole: (role: Role) => boolean;
}

const AuthContext = createContext<AuthState | null>(null);

const USERS_KEY = "cl.users";
const SESSION_KEY = "cl.session";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>(() => {
    const raw = localStorage.getItem(USERS_KEY);
    if (raw) return JSON.parse(raw);
    localStorage.setItem(USERS_KEY, JSON.stringify(seedUsers));
    return seedUsers;
  });
  const [user, setUser] = useState<User | null>(() => {
    const id = localStorage.getItem(SESSION_KEY);
    if (!id) return null;
    const raw = localStorage.getItem(USERS_KEY);
    const list: User[] = raw ? JSON.parse(raw) : seedUsers;
    return list.find((u) => u.id === id) ?? null;
  });

  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    if (user) {
      const fresh = users.find((u) => u.id === user.id);
      if (fresh && fresh !== user) setUser(fresh);
    }
  }, [users]);

  const signIn = (email: string, password: string) => {
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!found) return { ok: false, error: "Invalid email or password" };
    setUser(found);
    localStorage.setItem(SESSION_KEY, found.id);
    return { ok: true };
  };

  const signUp = (name: string, email: string, password: string) => {
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, error: "Email already in use" };
    }
    const newUser: User = {
      id: `u-${Date.now()}`,
      name,
      email,
      password,
      role: "user",
      enrolledCourseIds: [],
    };
    setUsers((p) => [...p, newUser]);
    setUser(newUser);
    localStorage.setItem(SESSION_KEY, newUser.id);
    return { ok: true };
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  const enroll = (courseId: string) => {
    if (!user) return;
    setUsers((prev) =>
      prev.map((u) =>
        u.id === user.id && !u.enrolledCourseIds.includes(courseId)
          ? { ...u, enrolledCourseIds: [...u.enrolledCourseIds, courseId] }
          : u,
      ),
    );
  };

  const isEnrolled = (courseId: string) => !!user?.enrolledCourseIds.includes(courseId);
  const hasRole = (role: Role) => user?.role === role;

  return (
    <AuthContext.Provider value={{ user, users, signIn, signUp, signOut, enroll, isEnrolled, hasRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
