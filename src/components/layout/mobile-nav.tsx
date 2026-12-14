import { NavLink } from "react-router-dom";
import { navGroups } from "@/config/nav";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/stores/ui-store";

export function MobileNav() {
  const setOpen = useUiStore((s) => s.setMobileNavOpen);

  return (
    <nav className="flex flex-col gap-5 pb-6" aria-label="Mobile navigation">
      {navGroups.map((group) => (
        <div key={group.title}>
          <p className="mb-1 px-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            {group.title}
          </p>
          <ul className="space-y-0.5">
            {group.items.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                      isActive
                        ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
                        : "hover:bg-muted",
                    )
                  }
                >
                  <item.icon className="h-[18px] w-[18px]" aria-hidden />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
