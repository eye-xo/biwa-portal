import { Link } from "react-router-dom";
import { Bell, Menu } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { useNotifications } from "@/hooks/useNotifications";
import { Brand } from "./Brand";

/** Mobile top bar (<md): logo + notifications bell + hamburger. */
export function TopBar({ className }: { className?: string }) {
  const setMoreMenuOpen = useAppStore((s) => s.setMoreMenuOpen);
  const { data: notifications } = useNotifications();
  const unread = notifications?.filter((n) => !n.read).length ?? 0;

  return (
    <header
      className={`sticky top-0 z-40 flex h-14 items-center justify-between border-b border-line-ink bg-ink px-4 ${className ?? ""}`}
    >
      <Link to="/" aria-label="Home">
        <Brand />
      </Link>
      <div className="flex items-center gap-1">
        <Link
          to="/notifications"
          aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`}
          className="relative rounded-input p-2 text-mist hover:text-cream"
        >
          <Bell className="size-5" />
          {unread > 0 && (
            <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-gold" />
          )}
        </Link>
        <button
          type="button"
          onClick={() => setMoreMenuOpen(true)}
          aria-label="Open menu"
          className="rounded-input p-2 text-mist hover:text-cream"
        >
          <Menu className="size-5" />
        </button>
      </div>
    </header>
  );
}
