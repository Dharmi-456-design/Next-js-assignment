"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn, formatDate, getInitials } from "../../lib/utils";
import {
  Layers,
  LayoutDashboard,
  Briefcase,
  Users,
  CheckSquare,
  FileCheck,
  CreditCard,
  BarChart3,
  Menu,
  X,
  Bell,
  Sparkles,
  AlertCircle,
  Clock,
  CheckCircle2,
  LogOut,
  LogIn,
  ArrowRight,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Projects", href: "/projects", icon: Briefcase },
  { label: "Clients", href: "/clients", icon: Users },
  { label: "Tasks", href: "/tasks", icon: CheckSquare },
  { label: "Deliverables", href: "/deliverables", icon: FileCheck },
  { label: "Payments", href: "/payments", icon: CreditCard },
  { label: "Reports", href: "/reports", icon: BarChart3 },
];

interface AlertItem {
  _id: string;
  title: string;
  dueDate?: string;
}

interface AuthUser {
  id: string;
  name: string;
  email: string;
  studioName?: string;
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const isPublicPage = pathname === "/" || pathname === "/login" || pathname === "/signup";

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);
  const [seedLabel, setSeedLabel] = useState("Demo Data");
  const [notifOpen, setNotifOpen] = useState(false);
  const [overdueAlerts, setOverdueAlerts] = useState<AlertItem[]>([]);
  const [upcomingAlerts, setUpcomingAlerts] = useState<AlertItem[]>([]);
  const [user, setUser] = useState<AuthUser | null>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setNotifOpen(false);
  }, [pathname]);

  // Fetch session user & workspace alerts
  useEffect(() => {
    const loadSessionAndAlerts = async () => {
      try {
        const authRes = await fetch("/api/auth/me");
        if (authRes.ok) {
          const authJson = await authRes.json();
          setUser(authJson.user || null);
        }

        if (!isPublicPage) {
          const dashRes = await fetch("/api/dashboard");
          if (dashRes.ok) {
            const dashJson = await dashRes.json();
            setOverdueAlerts(dashJson.overdueTasks || []);
            setUpcomingAlerts(dashJson.upcomingDeadlines || []);
          }
        }
      } catch {
        // Silent fallback
      }
    };
    loadSessionAndAlerts();
  }, [pathname, isPublicPage]);

  // Close notifications on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSeed = async () => {
    setIsSeeding(true);
    try {
      const res = await fetch("/api/seed", { credentials: "omit" });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        const already = typeof data.message === "string" && data.message.includes("already");
        setSeedLabel(already ? "Already Ready" : "Seeded!");
        if (!already) {
          window.location.reload();
        } else {
          setTimeout(() => setSeedLabel("Demo Data"), 2500);
        }
      } else {
        setSeedLabel("Seed Failed");
        setTimeout(() => setSeedLabel("Demo Data"), 2500);
      }
    } catch (e) {
      console.error(e);
      setSeedLabel("Seed Failed");
      setTimeout(() => setSeedLabel("Demo Data"), 2500);
    } finally {
      setIsSeeding(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      router.push("/login");
      router.refresh();
    } catch (err) {
      console.error(err);
    }
  };

  // Public Landing / Auth Header
  if (isPublicPage) {
    return (
      <header className="sticky top-0 z-40 w-full border-b border-[#E5E7E2] bg-white/95 backdrop-blur-md">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <div className="flex h-15 items-center justify-between gap-4">
            <Link
              href="/"
              className="flex items-center gap-2.5 transition-opacity hover:opacity-90 select-none"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#426B50] to-[#2B4734] flex items-center justify-center text-white shadow-xs">
                <Layers className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold tracking-tight text-[#20231F] leading-none">
                  ReserveX
                </span>
                <span className="text-[10px] text-[#747970] leading-tight font-medium mt-0.5">
                  Freelance Platform
                </span>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-[#747970]">
              <Link href="/#features" className="hover:text-[#20231F] transition-colors">
                Features
              </Link>
              <Link href="/#workflow" className="hover:text-[#20231F] transition-colors">
                How It Works
              </Link>
              <Link href="/dashboard" className="hover:text-[#20231F] transition-colors">
                Workspace Preview
              </Link>
            </nav>

            <div className="flex items-center gap-2.5">
              {user ? (
                <>
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#426B50] text-white text-xs font-semibold hover:bg-[#34573F] transition-colors shadow-xs"
                  >
                    <span>Open Workspace</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E5E7E2] bg-white text-xs font-medium text-[#747970] hover:text-[#20231F] hover:bg-[#F7F7F4] cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Sign Out</span>
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className={cn(
                      "px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors",
                      pathname === "/login"
                        ? "bg-[#F1F2EE] text-[#426B50]"
                        : "text-[#20231F] hover:bg-[#F7F7F4]"
                    )}
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/signup"
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#426B50] text-white text-xs font-semibold hover:bg-[#34573F] transition-colors shadow-xs"
                  >
                    <span>Get Started Free</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>
    );
  }

  const totalAlerts = overdueAlerts.length + upcomingAlerts.length;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E5E7E2] bg-white/95 backdrop-blur-md">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="flex h-14 items-center justify-between gap-4">
          {/* Left: Brand Identity */}
          <div className="flex items-center gap-6">
            <Link
              href="/dashboard"
              className="flex items-center gap-2.5 transition-opacity hover:opacity-90 select-none"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#426B50] to-[#2B4734] flex items-center justify-center text-white shadow-xs">
                <Layers className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold tracking-tight text-[#20231F] leading-none">
                  ReserveX
                </span>
                <span className="text-[10px] text-[#747970] leading-tight font-medium mt-0.5">
                  {user?.studioName || "Studio Workspace"}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150",
                      isActive
                        ? "bg-[#426B50]/10 text-[#426B50] font-semibold shadow-[inset_0_0_0_1px_rgba(66,107,80,0.18)]"
                        : "text-[#747970] hover:text-[#20231F] hover:bg-[#F7F7F4]"
                    )}
                  >
                    <item.icon
                      className={cn(
                        "w-3.5 h-3.5",
                        isActive ? "text-[#426B50]" : "text-[#92978F]"
                      )}
                    />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            {/* Quick Demo Seed Button */}
            <button
              type="button"
              onClick={handleSeed}
              disabled={isSeeding}
              title="Populate sample studio records"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-[#E5E7E2] bg-[#F7F7F4] text-[#747970] hover:text-[#426B50] hover:border-[#426B50]/40 hover:bg-[#426B50]/5 transition-all cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#426B50]" />
              <span>{isSeeding ? "Seeding..." : seedLabel}</span>
            </button>

            {/* Notifications Popover */}
            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => setNotifOpen((prev) => !prev)}
                aria-label="Notifications"
                aria-expanded={notifOpen}
                className="p-2 rounded-lg text-[#747970] hover:text-[#20231F] hover:bg-[#F1F2EE] transition-colors cursor-pointer relative"
              >
                <Bell className="w-4 h-4" />
                {totalAlerts > 0 && (
                  <span
                    className={cn(
                      "w-2 h-2 rounded-full absolute top-1.5 right-1.5 ring-2 ring-white",
                      overdueAlerts.length > 0 ? "bg-[#B94B45]" : "bg-[#426B50]"
                    )}
                  />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl border border-[#E5E7E2] shadow-xl z-50 overflow-hidden animate-scale-in">
                  <div className="px-4 py-3 border-b border-[#E5E7E2] bg-[#F7F7F4]/70 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#20231F]">
                      Workspace Alerts
                    </span>
                    <span className="text-[11px] text-[#747970] font-medium">
                      {totalAlerts} {totalAlerts === 1 ? "item" : "items"}
                    </span>
                  </div>

                  <div className="max-h-72 overflow-y-auto divide-y divide-[#E5E7E2]">
                    {totalAlerts === 0 ? (
                      <div className="p-6 text-center space-y-1.5">
                        <CheckCircle2 className="w-5 h-5 text-[#3F7954] mx-auto" />
                        <p className="text-xs font-medium text-[#20231F]">All caught up</p>
                        <p className="text-[11px] text-[#747970]">
                          No overdue tasks or urgent deadlines.
                        </p>
                      </div>
                    ) : (
                      <>
                        {overdueAlerts.map((item) => (
                          <Link
                            key={item._id}
                            href="/tasks"
                            className="flex items-start gap-2.5 px-4 py-2.5 hover:bg-[#F7F7F4] transition-colors"
                          >
                            <AlertCircle className="w-3.5 h-3.5 text-[#B94B45] mt-0.5 shrink-0" />
                            <div className="min-w-0">
                              <p className="text-xs font-medium text-[#20231F] truncate">
                                {item.title}
                              </p>
                              <p className="text-[11px] text-[#B94B45]">
                                Overdue • Due {formatDate(item.dueDate)}
                              </p>
                            </div>
                          </Link>
                        ))}
                        {upcomingAlerts.map((item) => (
                          <Link
                            key={item._id}
                            href="/tasks"
                            className="flex items-start gap-2.5 px-4 py-2.5 hover:bg-[#F7F7F4] transition-colors"
                          >
                            <Clock className="w-3.5 h-3.5 text-[#426B50] mt-0.5 shrink-0" />
                            <div className="min-w-0">
                              <p className="text-xs font-medium text-[#20231F] truncate">
                                {item.title}
                              </p>
                              <p className="text-[11px] text-[#747970]">
                                Due {formatDate(item.dueDate)}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* User Session Badge / Sign In */}
            {user ? (
              <div className="flex items-center gap-2 pl-2 border-l border-[#E5E7E2]">
                <div className="w-7 h-7 rounded-full bg-[#426B50]/10 border border-[#426B50]/20 flex items-center justify-center text-xs font-semibold text-[#426B50]">
                  {getInitials(user.name)}
                </div>
                <span className="hidden md:inline-block text-xs font-medium text-[#20231F] max-w-[110px] truncate">
                  {user.name}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  title="Sign out"
                  aria-label="Sign out"
                  className="p-1.5 rounded-lg text-[#747970] hover:text-[#B94B45] hover:bg-[#B94B45]/10 transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 pl-2 border-l border-[#E5E7E2]">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E5E7E2] bg-white text-xs font-medium text-[#20231F] hover:bg-[#F7F7F4] transition-colors"
                >
                  <LogIn className="w-3.5 h-3.5 text-[#426B50]" />
                  <span className="hidden sm:inline">Sign In</span>
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 rounded-lg text-[#747970] hover:text-[#20231F] hover:bg-[#F1F2EE] transition-colors cursor-pointer ml-1"
              aria-label="Toggle navigation"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div id="mobile-nav" className="lg:hidden py-3 border-t border-[#E5E7E2] space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/dashboard"
                  ? pathname === "/dashboard"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors",
                    isActive
                      ? "bg-[#426B50]/10 text-[#426B50] font-semibold"
                      : "text-[#747970] hover:text-[#20231F] hover:bg-[#F7F7F4]"
                  )}
                >
                  <item.icon
                    className={cn(
                      "w-4 h-4",
                      isActive ? "text-[#426B50]" : "text-[#92978F]"
                    )}
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <div className="pt-2 border-t border-[#E5E7E2] flex items-center gap-2">
              <button
                type="button"
                onClick={handleSeed}
                disabled={isSeeding}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium rounded-lg border border-[#E5E7E2] bg-[#F7F7F4] text-[#426B50]"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isSeeding ? "Seeding..." : seedLabel}</span>
              </button>
              {!user && (
                <Link
                  href="/login"
                  className="px-3 py-2 text-xs font-semibold rounded-lg bg-[#426B50] text-white"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
