import { NavLink } from "react-router-dom";
import { LogOut } from "lucide-react";
import { cn } from "@/lib/cn";
import { useAppStore } from "@/store/useAppStore";
import { useCurrentUser } from "@/hooks/useMembers";
import { Avatar } from "@/components/ui/Avatar";
import { Modal } from "@/components/ui/Modal";
import { MORE_NAV } from "./navItems";

/** Mobile "More" menu (hamburger). Bottom-sheet of secondary nav + sign-out. */
export function MoreMenu() {
  const open = useAppStore((s) => s.moreMenuOpen);
  const setOpen = useAppStore((s) => s.setMoreMenuOpen);
  const signOut = useAppStore((s) => s.signOut);
  const { data: me } = useCurrentUser();

  return (
    <Modal open={open} onClose={() => setOpen(false)} placement="bottom" title="Menu">
      {me && (
        <div className="mb-3 flex items-center gap-3 rounded-card bg-ivory/60 p-3">
          <Avatar name={me.name} src={me.avatarUrl} size="md" />
          <div className="min-w-0">
            <p className="truncate text-small font-semibold text-ink">{me.name}</p>
            <p className="truncate text-small text-body-mute">{me.classification}</p>
          </div>
        </div>
      )}
      <ul className="flex flex-col">
        {MORE_NAV.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.to}>
              <NavLink
                to={item.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 rounded-input px-2 py-3 text-body transition-colors",
                    isActive ? "text-ink" : "text-body-2 hover:bg-ivory",
                  )
                }
              >
                <Icon className="size-5 text-gold-2" aria-hidden="true" />
                {item.label}
              </NavLink>
            </li>
          );
        })}
        <li>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              signOut();
            }}
            className="flex w-full items-center gap-3 rounded-input px-2 py-3 text-body text-danger transition-colors hover:bg-danger/5"
          >
            <LogOut className="size-5" />
            Sign out
          </button>
        </li>
      </ul>
    </Modal>
  );
}
