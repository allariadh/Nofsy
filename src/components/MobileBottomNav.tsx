import { Link, useLocation } from "@tanstack/react-router";
import { Home, Calendar, Settings, User } from "lucide-react";
import { useAuth } from "@/lib/auth";

export function MobileBottomNav() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  if (!user) return null;

  const items = [
    { to: "/dashboard" as const, icon: Home, label: "الرئيسية" },
    { to: "/settings" as const, icon: Calendar, label: "مواعيدي" },
    { to: "/settings" as const, icon: Settings, label: "الإعدادات" },
    { to: "/settings" as const, icon: User, label: "ملفي" },
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t bg-card md:hidden">
      <ul className="flex justify-around">
        {items.map((it, i) => {
          const active = pathname === it.to;
          const Icon = it.icon;
          return (
            <li key={i} className="flex-1">
              <Link
                to={it.to}
                className={`flex flex-col items-center gap-1 py-3 text-xs ${active ? "text-primary" : "text-muted-foreground"}`}
              >
                <Icon className="h-5 w-5" />
                {it.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
