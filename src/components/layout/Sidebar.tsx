import { NavLink } from "react-router-dom";
import { LogOut } from "lucide-react";
import { cn } from "@/lib/cn";
import { useAppStore } from "@/store/useAppStore";
import { useCurrentUser } from "@/hooks/useMembers";
import { Avatar } from "@/components/ui/Avatar";
import { Brand } from "./Brand";
import { MORE_NAV, PRIMARY_NAV } from "./navItems";

/** Desktop / tablet left sidebar (md+). Hidden on mobile (bottom-nav instead). */
export function Sidebar({ className }: { className?: string }) {
  const signOut = useAppStore((s) => s.signOut);
  const { data: me } = useCurrentUser();

  return (
    <aside
      className={cn(
        "sticky top-0 flex h-screen w-64 shrink-0 flex-col bg-ink text-cream",
        className,
      )}
    >
      <div className="flex h-16 items-center border-b border-line-ink px-5">
        <Brand />
      </div>

      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
        {PRIMARY_NAV.map((item) => (
          <NavItemLink key={item.to} item={item} />
        ))}
        <div className="my-2 h-px bg-line-ink" />
        {MORE_NAV.map((item) => (
          <NavItemLink key={item.to} item={item} />
        ))}
      </nav>

      <div className="border-t border-line-ink p-3">
        {me && (
          <NavLink
            to="/profile"
            className="flex items-center gap-3 rounded-input p-2 transition-colors hover:bg-ink-3"
          >
            <Avatar name={me.name} src={me.avatarUrl} size="md" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-small font-semibold text-cream">
                {me.name}
              </span>
              <span className="block truncate text-small text-mist">
                {me.classification}
              </span>
            </span>
          </NavLink>
        )}
        <button
          type="button"
          onClick={signOut}
          className="mt-1 flex w-full items-center gap-3 rounded-input px-2 py-2 text-small text-mist transition-colors hover:bg-ink-3 hover:text-cream"
        >
          <LogOut className="size-4" />
          Sign out
        </button>
      </div>
    </aside>
  );
}

function NavItemLink({ item }: { item: (typeof PRIMARY_NAV)[number] }) {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      end={item.to === "/"}
      className={({ isActive }) =>
        cn(
          "relative flex items-center gap-3 rounded-input px-3 py-2.5 text-small font-medium transition-colors",
          isActive
            ? "bg-ink-3 text-cream"
            : "text-mist hover:bg-ink-2 hover:text-cream",
        )
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-gold" />
          )}
          <Icon className="size-[18px]" aria-hidden="true" />
          {item.label}
        </>
      )}
    </NavLink>
  );
}
