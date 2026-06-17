import { Navigate, Outlet } from "react-router-dom";
import { useAppStore } from "@/store/useAppStore";
import { Sidebar } from "./Sidebar";
import { BottomNav } from "./BottomNav";
import { TopBar } from "./TopBar";
import { MoreMenu } from "./MoreMenu";

/**
 * Authenticated shell: desktop sidebar (md+) / mobile bottom-nav (<md), with a
 * mobile top bar. Guards the portal — unauthenticated visitors go to /login.
 */
export function AppShell() {
  const currentUserId = useAppStore((s) => s.currentUserId);
  if (!currentUserId) return <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen bg-paper md:flex">
      <Sidebar className="hidden md:flex" />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar className="md:hidden" />
        <main className="flex-1 px-page-x-mobile py-6 pb-24 md:px-8 md:py-8 md:pb-12 lg:px-12">
          <div className="mx-auto w-full max-w-5xl">
            <Outlet />
          </div>
        </main>
      </div>
      <BottomNav className="md:hidden" />
      <MoreMenu />
    </div>
  );
}
