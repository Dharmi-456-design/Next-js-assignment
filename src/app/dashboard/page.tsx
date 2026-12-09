"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { formatINR, formatDate, getInitials } from "../../lib/utils";
import { StatusBadge } from "../../components/shared/StatusBadge";
import { Button } from "../../components/shared/Button";
import { Dialog } from "../../components/shared/Dialog";
import { Input } from "../../components/shared/Input";
import { Select } from "../../components/shared/Select";
import { EmptyState } from "../../components/shared/EmptyState";
import { MetricCard } from "../../components/dashboard/MetricCard";
import {
  IProjectData,
  IPaymentData,
  ITaskData,
  IActivityData,
  IClientData,
} from "../../types";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  TrendingUp,
  AlertCircle,
  Briefcase,
  CheckCircle2,
  Clock,
  ArrowRight,
  Plus,
  CreditCard,
  Calendar,
  Sparkles,
  BarChart3,
} from "lucide-react";

interface DashboardData {
  metrics: {
    revenueReceived: number;
    outstandingPayments: number;
    activeProjectsCount: number;
    completedProjectsCount: number;
    totalProjectsCount: number;
  };
  activeProjects: IProjectData[];
  recentPayments: IPaymentData[];
  upcomingDeadlines: ITaskData[];
  overdueTasks: ITaskData[];
  recentActivities: IActivityData[];
  statusDistribution: { status: string; count: number }[];
  revenueTrend: { month: string; amount: number }[];
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning.";
  if (hour < 17) return "Good afternoon.";
  return "Good evening.";
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [clients, setClients] = useState<IClientData[]>([]);
  const [formError, setFormError] = useState<string | null>(null);
  const [seedingDemo, setSeedingDemo] = useState(false);

  // Project form state
  const [newProject, setNewProject] = useState({
    title: "",
    clientId: "",
    budget: "",
    status: "Planning",
    priority: "Medium",
    deadline: "",
    description: "",
  });

  // Client form state
  const [newClient, setNewClient] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError(null);
      const [res, cRes] = await Promise.all([
        fetch("/api/dashboard"),
        fetch("/api/clients"),
      ]);

      if (res.ok) {
        const json = await res.json();
        setData(json);
      } else {
        const errJson = await res.json().catch(() => ({}));
        setError(errJson.error || "Failed to load dashboard data");
      }

      if (cRes.ok) {
        const cJson = await cRes.json();
        setClients(cJson);
        if (cJson.length > 0 && !newProject.clientId) {
          setNewProject((prev) => ({ ...prev, clientId: cJson[0]._id }));
        }
      }
    } catch (err) {
      console.error(err);
      setError("Network error connecting to backend API");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleLoadDemo = async () => {
    setSeedingDemo(true);
    try {
      const res = await fetch("/api/seed");
      if (res.ok) {
        await fetchDashboard();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSeedingDemo(false);
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!newProject.title.trim() || !newProject.clientId || !newProject.budget) {
      setFormError("Please fill in title, client, and budget.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProject),
      });
      if (res.ok) {
        setIsProjectModalOpen(false);
        setNewProject({
          title: "",
          clientId: clients[0]?._id || "",
          budget: "",
          status: "Planning",
          priority: "Medium",
          deadline: "",
          description: "",
        });
        fetchDashboard();
      } else {
        const err = await res.json().catch(() => ({}));
        setFormError(err.error || "Failed to create project.");
      }
    } catch (err) {
      console.error(err);
      setFormError("Network error creating project.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCreateClient = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!newClient.name.trim() || !newClient.email.trim()) {
      setFormError("Client name and email are required.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/clients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newClient),
      });
      if (res.ok) {
        setIsClientModalOpen(false);
        setNewClient({ name: "", company: "", email: "", phone: "" });
        fetchDashboard();
      } else {
        const err = await res.json().catch(() => ({}));
        setFormError(err.error || "Failed to create client.");
      }
    } catch (err) {
      console.error(err);
      setFormError("Network error creating client.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-[#E5E7E2]/60 rounded-md animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 bg-white border border-[#E5E7E2] rounded-xl animate-pulse" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 h-72 bg-white border border-[#E5E7E2] rounded-xl animate-pulse" />
          <div className="h-72 bg-white border border-[#E5E7E2] rounded-xl animate-pulse" />
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="p-8 text-center bg-white rounded-xl border border-[#E5E7E2] shadow-xs space-y-3">
        <AlertCircle className="w-8 h-8 text-[#B94B45] mx-auto" />
        <h3 className="text-sm font-semibold text-[#20231F]">Unable to load dashboard</h3>
        <p className="text-xs text-[#747970]">{error}</p>
        <Button size="sm" onClick={fetchDashboard}>
          Retry
        </Button>
      </div>
    );
  }

  const metrics = data?.metrics || {
    revenueReceived: 0,
    outstandingPayments: 0,
    activeProjectsCount: 0,
    completedProjectsCount: 0,
    totalProjectsCount: 0,
  };

  const totalStatuses = (data?.statusDistribution || []).reduce((acc, s) => acc + s.count, 0);

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Dashboard Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-[#E5E7E2]/80">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-bold text-[#20231F] tracking-tight">
            {getGreeting()}
          </h1>
          <p className="text-xs sm:text-sm text-[#747970] mt-1">
            Here&apos;s a live snapshot of your freelance studio, deliverables, and INR cashflow.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {metrics.totalProjectsCount === 0 && (
            <Button
              variant="secondary"
              size="md"
              isLoading={seedingDemo}
              icon={<Sparkles className="w-3.5 h-3.5 text-[#426B50]" />}
              onClick={handleLoadDemo}
            >
              Load demo data
            </Button>
          )}
          <Button
            variant="outline"
            size="md"
            icon={<Plus className="w-3.5 h-3.5 text-[#747970]" />}
            onClick={() => {
              setFormError(null);
              setIsClientModalOpen(true);
            }}
          >
            Add client
          </Button>
          <Button
            variant="primary"
            size="md"
            icon={<Plus className="w-3.5 h-3.5" />}
            onClick={() => {
              setFormError(null);
              setIsProjectModalOpen(true);
            }}
          >
            Create project
          </Button>
        </div>
      </div>

      {/* 4 Core Business Overview Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <MetricCard
          label="Revenue Received"
          value={formatINR(metrics.revenueReceived)}
          description="Confirmed payments received"
          icon={<TrendingUp className="w-4 h-4" />}
          iconColorClass="text-[#3F7954]"
          iconBgClass="bg-[#3F7954]/10"
        />

        <MetricCard
          label="Outstanding Payments"
          value={formatINR(metrics.outstandingPayments)}
          description="Pending client balance across projects"
          icon={<AlertCircle className="w-4 h-4" />}
          iconColorClass="text-[#B78035]"
          iconBgClass="bg-[#B78035]/10"
        />

        <MetricCard
          label="Active Projects"
          value={metrics.activeProjectsCount}
          description="Currently in flight or planning"
          icon={<Briefcase className="w-4 h-4" />}
          iconColorClass="text-[#426B50]"
          iconBgClass="bg-[#426B50]/10"
        />

        <MetricCard
          label="Completed Projects"
          value={metrics.completedProjectsCount}
          description="Successfully delivered"
          icon={<CheckCircle2 className="w-4 h-4" />}
          iconColorClass="text-[#587B91]"
          iconBgClass="bg-[#587B91]/10"
        />
      </div>

      {/* Revenue Velocity & Pipeline Breakdown Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-[#E5E7E2] shadow-[0_1px_2px_rgba(32,35,31,0.04)] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-[#20231F] flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-[#426B50]" />
                <span>6-Month Revenue Velocity</span>
              </h3>
              <p className="text-[11px] text-[#747970] mt-0.5">
                Cleared client payouts across recent months
              </p>
            </div>
            <Link
              href="/reports"
              className="text-xs font-medium text-[#426B50] hover:text-[#34573F] flex items-center gap-1"
            >
              <span>Full reports</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data?.revenueTrend || []}>
                <defs>
                  <linearGradient id="revenueAreaFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#426B50" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#426B50" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F2EE" vertical={false} />
                <XAxis
                  dataKey="month"
                  stroke="#92978F"
                  fontSize={11}
                  tickLine={false}
                  axisLine={{ stroke: "#E5E7E2" }}
                />
                <YAxis
                  stroke="#92978F"
                  fontSize={11}
                  tickLine={false}
                  axisLine={{ stroke: "#E5E7E2" }}
                  tickFormatter={(val) => (val === 0 ? "₹0" : `₹${Math.round(val / 1000)}k`)}
                />
                <Tooltip
                  formatter={(val: any) => [formatINR(val), "Revenue"]}
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    borderColor: "#E5E7E2",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="amount"
                  stroke="#426B50"
                  strokeWidth={2}
                  fill="url(#revenueAreaFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-[#E5E7E2] shadow-[0_1px_2px_rgba(32,35,31,0.04)] p-5 space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-[#20231F]">Pipeline Health</h3>
            <p className="text-[11px] text-[#747970] mt-0.5">
              Distribution across {totalStatuses} {totalStatuses === 1 ? "project" : "projects"}
            </p>
          </div>

          <div className="space-y-3 pt-1">
            {(data?.statusDistribution || []).map((item) => {
              const pct = totalStatuses > 0 ? Math.round((item.count / totalStatuses) * 100) : 0;
              return (
                <div key={item.status} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#20231F] font-medium">{item.status}</span>
                    <span className="text-[#747970] tabular-nums">
                      {item.count} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-[#F1F2EE] rounded-full overflow-hidden">
                    <div
                      className="h-1.5 rounded-full bg-[#426B50] transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Two-Column Dashboard Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Primary Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-[#E5E7E2] shadow-[0_1px_2px_rgba(32,35,31,0.04)] overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E5E7E2] bg-[#F7F7F4]/50">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#426B50]" />
                <h3 className="text-sm font-semibold text-[#20231F]">Active Projects</h3>
              </div>
              <Link
                href="/projects"
                className="text-xs font-medium text-[#426B50] hover:text-[#34573F] flex items-center gap-1"
              >
                <span>View all ({metrics.totalProjectsCount})</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            {data?.activeProjects && data.activeProjects.length > 0 ? (
              <div className="divide-y divide-[#E5E7E2]">
                {data.activeProjects.map((project) => {
                  const clientObj = typeof project.clientId === "object" ? project.clientId : undefined;
                  const clientLabel = clientObj?.company || clientObj?.name || "Client";
                  return (
                    <div
                      key={project._id}
                      className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F7F7F4]/60 transition-colors"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-[#426B50]/10 text-[#426B50] text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5">
                          {getInitials(clientLabel)}
                        </div>
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <Link
                              href={`/projects/${project._id}`}
                              className="text-sm font-semibold text-[#20231F] hover:text-[#426B50] transition-colors truncate"
                            >
                              {project.title}
                            </Link>
                            <StatusBadge status={project.status} />
                          </div>
                          <p className="text-xs text-[#747970] truncate">
                            {clientObj?.company
                              ? `${clientObj.company} (${clientObj.name})`
                              : clientObj?.name || "Client"}
                            {" • "}
                            Deadline: {formatDate(project.deadline)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-5 shrink-0">
                        <div className="text-right">
                          <span className="text-xs font-semibold text-[#20231F] tabular-nums">
                            {formatINR(project.budget)}
                          </span>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="w-20 bg-[#F1F2EE] rounded-full h-1.5 overflow-hidden">
                              <div
                                className="bg-[#426B50] h-1.5 rounded-full"
                                style={{ width: `${project.progress || 0}%` }}
                              />
                            </div>
                            <span className="text-[10px] text-[#747970] font-medium tabular-nums">
                              {project.progress || 0}%
                            </span>
                          </div>
                        </div>

                        <Link
                          href={`/projects/${project._id}`}
                          aria-label={`Open ${project.title}`}
                          className="p-1.5 rounded-lg text-[#747970] hover:text-[#20231F] hover:bg-[#F1F2EE] transition-colors"
                        >
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-8">
                <EmptyState
                  title="No active projects"
                  description="Start by creating your first client project or loading sample studio records."
                  action={
                    <Button
                      size="sm"
                      onClick={() => {
                        setFormError(null);
                        setIsProjectModalOpen(true);
                      }}
                      icon={<Plus className="w-3.5 h-3.5" />}
                    >
                      Create project
                    </Button>
                  }
                />
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl border border-[#E5E7E2] shadow-[0_1px_2px_rgba(32,35,31,0.04)] overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E5E7E2] bg-[#F7F7F4]/50">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[#426B50]" />
                <h3 className="text-sm font-semibold text-[#20231F]">Recent Transactions</h3>
              </div>
              <Link
                href="/payments"
                className="text-xs font-medium text-[#426B50] hover:text-[#34573F] flex items-center gap-1"
              >
                <span>All payments</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            {data?.recentPayments && data.recentPayments.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F7F7F4]/60 text-[#747970] font-medium border-b border-[#E5E7E2]">
                    <tr>
                      <th className="py-2.5 px-4">Client &amp; Project</th>
                      <th className="py-2.5 px-4">Date</th>
                      <th className="py-2.5 px-4">Method</th>
                      <th className="py-2.5 px-4">Amount</th>
                      <th className="py-2.5 px-4 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7E2]">
                    {data.recentPayments.map((p) => (
                      <tr key={p._id} className="hover:bg-[#F7F7F4]/50 transition-colors">
                        <td className="py-2.5 px-4">
                          <div className="font-medium text-[#20231F]">{p.clientId?.name || "Client"}</div>
                          <div className="text-[11px] text-[#747970]">{p.projectId?.title || "General"}</div>
                        </td>
                        <td className="py-2.5 px-4 text-[#747970]">{formatDate(p.paymentDate)}</td>
                        <td className="py-2.5 px-4 text-[#747970]">{p.method}</td>
                        <td className="py-2.5 px-4 font-semibold text-[#20231F] tabular-nums">
                          {formatINR(p.amount)}
                        </td>
                        <td className="py-2.5 px-4 text-right">
                          <StatusBadge status={p.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-8 text-center text-xs text-[#747970]">
                No payment transactions recorded yet.
              </div>
            )}
          </div>
        </div>

        {/* Secondary Column */}
        <div className="space-y-6">
          {data?.overdueTasks && data.overdueTasks.length > 0 && (
            <div className="p-4 rounded-xl bg-[#B94B45]/5 border border-[#B94B45]/25 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-[#B94B45]">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <h3 className="text-xs font-semibold uppercase tracking-wider">
                  Overdue Tasks ({data.overdueTasks.length})
                </h3>
              </div>
              <div className="space-y-2">
                {data.overdueTasks.map((t) => (
                  <div
                    key={t._id}
                    className="p-2.5 rounded-lg bg-white border border-[#B94B45]/20 text-xs flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-[#20231F] truncate">{t.title}</p>
                      <p className="text-[11px] text-[#B94B45]">
                        Due {formatDate(t.dueDate)}
                      </p>
                    </div>
                    <Link
                      href="/tasks"
                      className="text-[11px] font-semibold text-[#B94B45] hover:underline shrink-0"
                    >
                      Update
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-white rounded-xl border border-[#E5E7E2] shadow-[0_1px_2px_rgba(32,35,31,0.04)] p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between pb-2.5 border-b border-[#E5E7E2]">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#426B50]" />
                <h3 className="text-xs font-semibold text-[#20231F]">Upcoming Deadlines</h3>
              </div>
              <Link href="/tasks" className="text-[11px] font-medium text-[#426B50] hover:underline">
                View all
              </Link>
            </div>

            {data?.upcomingDeadlines && data.upcomingDeadlines.length > 0 ? (
              <div className="space-y-2.5">
                {data.upcomingDeadlines.map((item) => (
                  <div key={item._id} className="flex items-start justify-between gap-2 text-xs">
                    <div className="min-w-0">
                      <p className="font-medium text-[#20231F] truncate">{item.title}</p>
                      <p className="text-[11px] text-[#747970] truncate">
                        {item.projectId?.title || "Project"}
                      </p>
                    </div>
                    <span className="text-[11px] font-medium text-[#747970] shrink-0">
                      {formatDate(item.dueDate)}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#747970] py-2">No deadlines due in the next 14 days.</p>
            )}
          </div>

          <div className="bg-white rounded-xl border border-[#E5E7E2] shadow-[0_1px_2px_rgba(32,35,31,0.04)] p-4 sm:p-5 space-y-3">
            <div className="flex items-center gap-1.5 pb-2.5 border-b border-[#E5E7E2]">
              <Calendar className="w-4 h-4 text-[#426B50]" />
              <h3 className="text-xs font-semibold text-[#20231F]">Recent Activity</h3>
            </div>

            {data?.recentActivities && data.recentActivities.length > 0 ? (
              <div className="space-y-3">
                {data.recentActivities.map((act) => (
                  <div key={act._id} className="flex items-start gap-2.5 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#426B50] mt-1.5 shrink-0" />
                    <div>
                      <p className="text-[#20231F] leading-tight font-medium">{act.title}</p>
                      <p className="text-[11px] text-[#747970] mt-0.5 leading-snug">{act.description}</p>
                      <span className="text-[10px] text-[#92978F]">{formatDate(act.createdAt)}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#747970] py-2">No recent audit log entries.</p>
            )}
          </div>
        </div>
      </div>

      {/* Modal: Create Project */}
      <Dialog
        isOpen={isProjectModalOpen}
        onClose={() => setIsProjectModalOpen(false)}
        title="Create New Project"
        description="Add a new client engagement with clear budget, scope, and deadlines."
      >
        <form onSubmit={handleCreateProject} className="space-y-4">
          {formError && (
            <div className="p-2.5 rounded-lg bg-[#B94B45]/10 border border-[#B94B45]/25 text-xs text-[#B94B45]">
              {formError}
            </div>
          )}

          {clients.length === 0 ? (
            <div className="p-4 rounded-lg bg-[#F7F7F4] border border-[#E5E7E2] text-xs text-[#747970] space-y-2">
              <p>You need at least one client before creating a project.</p>
              <Button
                type="button"
                size="sm"
                onClick={() => {
                  setIsProjectModalOpen(false);
                  setFormError(null);
                  setIsClientModalOpen(true);
                }}
              >
                Add a client first
              </Button>
            </div>
          ) : (
            <>
              <Input
                label="Project Title"
                placeholder="e.g. Design System & Frontend Revamp"
                required
                value={newProject.title}
                onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Select
                  label="Client"
                  required
                  value={newProject.clientId}
                  onChange={(e) => setNewProject({ ...newProject, clientId: e.target.value })}
                >
                  {clients.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.company ? `${c.name} (${c.company})` : c.name}
                    </option>
                  ))}
                </Select>

                <Input
                  label="Budget (₹ INR)"
                  type="number"
                  min="0"
                  placeholder="e.g. 75000"
                  required
                  value={newProject.budget}
                  onChange={(e) => setNewProject({ ...newProject, budget: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Select
                  label="Status"
                  value={newProject.status}
                  onChange={(e) => setNewProject({ ...newProject, status: e.target.value })}
                >
                  <option value="Planning">Planning</option>
                  <option value="In Progress">In Progress</option>
                  <option value="On Hold">On Hold</option>
                  <option value="Completed">Completed</option>
                </Select>

                <Select
                  label="Priority"
                  value={newProject.priority}
                  onChange={(e) => setNewProject({ ...newProject, priority: e.target.value })}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </Select>

                <Input
                  label="Target Deadline"
                  type="date"
                  value={newProject.deadline}
                  onChange={(e) => setNewProject({ ...newProject, deadline: e.target.value })}
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#20231F]">Scope Description</label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-1.5 text-sm bg-white border border-[#E5E7E2] rounded-md text-[#20231F] focus:outline-none focus:ring-2 focus:ring-[#426B50]/20 focus:border-[#426B50]"
                  placeholder="Brief summary of expected outcomes and client deliverables..."
                  value={newProject.description}
                  onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#E5E7E2]">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsProjectModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="primary" isLoading={submitting}>
                  Create project
                </Button>
              </div>
            </>
          )}
        </form>
      </Dialog>

      {/* Modal: Add Client */}
      <Dialog
        isOpen={isClientModalOpen}
        onClose={() => setIsClientModalOpen(false)}
        title="Add New Client"
        description="Register a company or individual client contact."
      >
        <form onSubmit={handleCreateClient} className="space-y-4">
          {formError && (
            <div className="p-2.5 rounded-lg bg-[#B94B45]/10 border border-[#B94B45]/25 text-xs text-[#B94B45]">
              {formError}
            </div>
          )}

          <Input
            label="Contact Name"
            placeholder="e.g. Alice Johnson"
            required
            value={newClient.name}
            onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
          />

          <Input
            label="Company Name"
            placeholder="e.g. Design Co. Ltd."
            value={newClient.company}
            onChange={(e) => setNewClient({ ...newClient, company: e.target.value })}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Email Address"
              type="email"
              placeholder="alice@designco.com"
              required
              value={newClient.email}
              onChange={(e) => setNewClient({ ...newClient, email: e.target.value })}
            />

            <Input
              label="Phone Number"
              placeholder="+91 98765 43210"
              value={newClient.phone}
              onChange={(e) => setNewClient({ ...newClient, phone: e.target.value })}
            />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-[#E5E7E2]">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsClientModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" isLoading={submitting}>
              Save client
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
