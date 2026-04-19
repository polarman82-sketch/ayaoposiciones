"use client";

import { useAuth } from "@/context/AuthContext";
import Header from "./Header";
import BottomNav from "./BottomNav";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();

  if (!user) {
    return <>{children}</>;
  }

  return (
    <>
      <Header />
      <main>{children}</main>
      <BottomNav />
    </>
  );
}
