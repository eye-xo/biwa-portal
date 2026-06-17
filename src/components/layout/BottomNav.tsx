import { NavLink } from "react-router-dom";
import { cn } from "@/lib/cn";
import { PRIMARY_NAV } from "./navItems";

/** Mobile bottom tab bar (<md). Fixed to the viewport bottom. */
export function BottomNav({ className }: { className?: string }) {
  return (
    <nav
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-line-ink bg-ink",
        className,
      )}
    >
      <ul className="mx-auto flex max-w-md items-stretch justify-around">
        {PRIMARY_NAV.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.to} className="flex-1">
              <NavLink
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "flex flex-col items-center gap-1 py-2.5 text-[0.625rem] font-medium transition-colors",
                    isActive ? "text-gold" : "text-mist hover:text-cream",
                  )
                }
              >
                <Icon className="size-5" aria-hidden="true" />
                {item.label}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
