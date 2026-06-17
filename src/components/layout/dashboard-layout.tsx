"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, ChevronLeft, HelpCircle, Menu, Search, Settings, ShieldCheck, Stethoscope, UserRound, Wifi, X, type LucideIcon } from "lucide-react";
import { ReactNode, useState } from "react";
import { navigations, roleRoutes } from "@/config/navigation";
import { cn } from "@/lib/utils";

type Role = "super-admin" | "admin" | "receptionist" | "doctor";

const roleLabels: Record<Role, string> = {
  "super-admin": "Super Admin",
  admin: "Clinic Admin",
  receptionist: "Receptionist",
  doctor: "Doctor",
};

const names: Record<Role, string> = {
  "super-admin": "Aarav Sharma",
  admin: "Clinic Admin",
  receptionist: "Priya Desai",
  doctor: "Dr. Sarah Mehta",
};

export function DashboardLayout({ role, children }: { role: Role; children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const sidebar = (
    <aside className={cn("sidebar-gradient flex h-full flex-col text-white", collapsed ? "w-[76px]" : "w-[250px]")} style={role === "super-admin" ? { background: "linear-gradient(180deg, #082f49 0%, #0f4c75 100%)" } : undefined}>
      <div className="flex h-[72px] items-center gap-3 px-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-blue-700">
          <Stethoscope className="h-5 w-5" />
        </div>
        {!collapsed && (
          <div>
            <p className="text-base font-bold">CareRecall AI</p>
            <p className="text-xs text-white/70">{role === "super-admin" ? "Platform Console" : "Sahyadri Clinic"}</p>
          </div>
        )}
      </div>

      <div className="mx-3 mb-3 flex items-center gap-3 rounded-lg bg-white/10 p-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-blue-800">{names[role].slice(0, 1)}</div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{names[role]}</p>
            <p className="text-xs text-white/70">{roleLabels[role]}</p>
          </div>
        )}
        <button aria-label="Collapse sidebar" onClick={() => setCollapsed((value) => !value)} className="ml-auto hidden rounded-md p-1 hover:bg-white/10 lg:block">
          <ChevronLeft className={cn("h-4 w-4", collapsed && "rotate-180")} />
        </button>
      </div>

      <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3 pb-4">
        {navigations[role].map((item) => {
          if ("type" in item && item.type === "section") {
            return !collapsed ? <p key={item.label} className="px-3 pt-4 pb-1 text-[11px] font-bold uppercase tracking-[0.08em] text-white/45">{item.label}</p> : <div key={item.label} className="mx-3 my-2 border-t border-white/10" />;
          }
          if (!("href" in item)) return null;
          const href = item.href ?? "/";
          const active = pathname === href;
          const Icon = item.icon as LucideIcon;
          return (
            <Link key={href} href={href} onClick={() => setMobileOpen(false)} className={cn("relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold", active ? "bg-white text-[#123a5a]" : "text-white/78 hover:bg-white/10 hover:text-white")}>
              {active && <span className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r bg-blue-500" />}
              <Icon className="h-4 w-4 shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
              {!collapsed && "badge" in item && item.badge && <span className="ml-auto rounded-full bg-blue-100 px-2 py-0.5 text-xs text-blue-700">{item.badge}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-1 border-t border-white/10 p-3">
        <Link href="/" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-white/78 hover:bg-white/10">
          <HelpCircle className="h-4 w-4" />
          {!collapsed && "Help and Support"}
        </Link>
        {role !== "super-admin" && (
          <Link href={role === "admin" ? "/admin/settings" : role === "doctor" ? "/doctor/profile" : "/receptionist/notifications"} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-white/78 hover:bg-white/10">
            <Settings className="h-4 w-4" />
            {!collapsed && "Settings"}
          </Link>
        )}
        <Link href="/" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-white/78 hover:bg-white/10">
          <UserRound className="h-4 w-4" />
          {!collapsed && "Back to Role Selection"}
        </Link>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-[var(--background)] text-slate-900">
      <div className="fixed inset-y-0 left-0 z-30 hidden lg:block">{sidebar}</div>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/45 lg:hidden">
          <div className="h-full w-[280px]">
            {sidebar}
            <button aria-label="Close menu" onClick={() => setMobileOpen(false)} className="absolute right-4 top-4 rounded-lg bg-white p-2 text-slate-700">
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      <div className={cn("min-h-screen", collapsed ? "lg:pl-[76px]" : "lg:pl-[250px]")}>
        <header className="sticky top-0 z-20 flex h-[72px] items-center gap-3 border-b border-slate-200 bg-white/95 px-4 backdrop-blur md:px-6">
          <button aria-label="Open menu" onClick={() => setMobileOpen(true)} className="rounded-lg border border-slate-200 p-2 lg:hidden">
            <Menu className="h-5 w-5" />
          </button>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-slate-400">CareRecall AI / {roleLabels[role]}</p>
            <p className="truncate text-sm font-semibold text-slate-800">{pathname.split("/").filter(Boolean).join(" / ") || "role selection"}</p>
          </div>
          <label className="relative hidden w-72 lg:block">
            <span className="sr-only">Search</span>
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-10 pr-3 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100" placeholder={role === "super-admin" ? "Search clinics, users, activity" : "Search patients, appointments"} />
          </label>
          <select aria-label="Switch dashboard role" value={role} onChange={(event) => router.push(roleRoutes[event.target.value as Role])} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700">
            <option value="super-admin">Super Admin</option>
            <option value="admin">Clinic Admin</option>
            <option value="receptionist">Receptionist</option>
            <option value="doctor">Doctor</option>
          </select>
          <div className="hidden items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700 md:flex">
            <Wifi className="h-3.5 w-3.5" />
            {role === "super-admin" ? "All Systems Operational" : "WhatsApp Connected"}
          </div>
          <div className="hidden items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 xl:flex">
            <ShieldCheck className="h-3.5 w-3.5" />
            {role === "super-admin" ? "Platform Monitoring" : "Storage Active"}
          </div>
          <button aria-label="Open notifications" className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50">
            <Bell className="h-5 w-5" />
          </button>
          <div className="relative">
            <button aria-label="Open profile menu" onClick={() => setProfileOpen((value) => !value)} className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-800">
              {names[role].slice(0, 1)}
            </button>
            {profileOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-lg border border-slate-200 bg-white p-2 text-sm shadow-xl">
                <Link href="/patients/patient-001" className="block rounded-md px-3 py-2 hover:bg-slate-50">My Profile</Link>
                <Link href={role === "super-admin" ? "/super-admin/platform-settings" : role === "admin" ? "/admin/settings" : "/doctor/profile"} className="block rounded-md px-3 py-2 hover:bg-slate-50">Settings</Link>
                <Link href="/" className="block rounded-md px-3 py-2 hover:bg-slate-50">Back to Role Selection</Link>
              </div>
            )}
          </div>
        </header>
        <main className="p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
