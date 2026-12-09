import Link from "next/link";
import {
  Briefcase,
  Users,
  CheckSquare,
  FileCheck,
  CreditCard,
  BarChart3,
  ArrowRight,
  ShieldCheck,
  Clock,
  Sparkles,
  TrendingUp,
  CheckCircle2,
  Layers,
  FolderKanban,
  ReceiptIndianRupee,
} from "lucide-react";

const FEATURES = [
  {
    title: "Projects & Milestones",
    description:
      "Track multi-phase scopes with completion percentages, timeline deadlines, stakeholder assignments, and budget reconciliation.",
    href: "/projects",
    cta: "View projects workspace",
    icon: Briefcase,
  },
  {
    title: "Client Directory & Ledger",
    description:
      "Keep company contacts, contracts, communication notes, total billed revenue, and pending accounts receivable in one ledger.",
    href: "/clients",
    cta: "Open client directory",
    icon: Users,
  },
  {
    title: "Payments & Financials",
    description:
      "Track UPI, Bank Transfers, and Card receipts in Indian Rupees (₹). Only confirmed payouts count toward verified earned revenue.",
    href: "/payments",
    cta: "Track client payments",
    icon: CreditCard,
  },
  {
    title: "Task Execution & Kanban",
    description:
      "Structured Kanban board with To Do, In Progress, and Completed stages. Immediate visual warnings for overdue deliverables.",
    href: "/tasks",
    cta: "Manage task queue",
    icon: CheckSquare,
  },
  {
    title: "Deliverables & Sign-offs",
    description:
      "Audit trail of client submissions: Pending, Submitted, Approved, or Revision Required with direct links to assets and prototypes.",
    href: "/deliverables",
    cta: "View deliverables",
    icon: FileCheck,
  },
  {
    title: "Business Performance Reports",
    description:
      "Real-time analytics on monthly revenue velocity, client value concentration, on-time completion rates, and outstanding balances.",
    href: "/reports",
    cta: "View studio analytics",
    icon: BarChart3,
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Onboard Clients & Scopes",
    description:
      "Create client profiles with contact details, then launch projects with clear INR budgets, deadlines, and phases.",
    icon: Users,
  },
  {
    step: "02",
    title: "Execute Tasks & Deliverables",
    description:
      "Organize daily work on a Kanban board, monitor overdue deadlines, and submit prototypes or files for sign-off.",
    icon: FolderKanban,
  },
  {
    step: "03",
    title: "Reconcile INR Revenue",
    description:
      "Log UPI, bank transfer, or card receipts and inspect live revenue velocity and outstanding balances in Reports.",
    icon: ReceiptIndianRupee,
  },
];

export default function HomePage() {
  return (
    <div className="space-y-16 sm:space-y-24 py-2 sm:py-6">
      {/* Light-Theme Hero Section */}
      <section className="relative overflow-hidden rounded-2xl border border-[#E5E7E2] bg-white px-6 py-12 sm:px-12 sm:py-16 shadow-[0_1px_3px_rgba(32,35,31,0.04)]">
        <div className="absolute inset-0 bg-hero-grid opacity-45 pointer-events-none" />
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[240px] rounded-full bg-[#426B50]/10 blur-3xl pointer-events-none" />

        <div className="relative text-center max-w-3xl mx-auto space-y-6">
          <div className="animate-fade-up inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#426B50]/25 bg-[#F7F7F4] text-[#426B50] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ReserveX — All-in-One Freelance Workspace</span>
          </div>

          <h1 className="animate-fade-up delay-100 text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-[#20231F] leading-[1.1]">
            Every project. Every client.{" "}
            <span className="text-[#426B50]">Everything in sync.</span>
          </h1>

          <p className="animate-fade-up delay-200 text-base sm:text-lg text-[#747970] max-w-2xl mx-auto leading-relaxed">
            A calm, light-first business platform built for freelancers and
            creative studios to manage clients, milestones, Kanban tasks,
            deliverables, and INR cashflow from one unified dashboard.
          </p>

          <div className="animate-fade-up delay-300 flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/signup"
              className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#426B50] text-white font-semibold text-sm hover:bg-[#34573F] hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-sm hover:shadow-md"
            >
              <span>Create Free Account</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-[#E5E7E2] bg-white text-[#20231F] font-semibold text-sm hover:bg-[#F7F7F4] hover:-translate-y-0.5 transition-all"
            >
              <span>Sign In</span>
            </Link>
            <Link
              href="/dashboard"
              className="group inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium text-[#426B50] hover:bg-[#426B50]/5 transition-colors"
            >
              <span>Explore Live Demo</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="animate-fade-up delay-300 flex flex-wrap items-center justify-center gap-6 pt-6 text-xs text-[#747970] border-t border-[#E5E7E2]/70 max-w-xl mx-auto">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#426B50]" />
              <span>Contracts &amp; Milestones</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#426B50]" />
              <span>Overdue Task Alerts</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CreditCard className="w-4 h-4 text-[#426B50]" />
              <span>INR (₹) Cashflow Ledger</span>
            </div>
          </div>

          {/* Interactive Workspace Preview Card */}
          <div className="pt-8 animate-fade-up delay-400">
            <div className="rounded-xl border border-[#E5E7E2] bg-[#F7F7F4]/90 p-4 sm:p-5 text-left shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E5E7E2]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#B94B45]/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#B78035]/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3F7954]/70" />
                  <span className="ml-2 text-[11px] font-medium text-[#747970]">
                    reservex.app / dashboard
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#426B50] bg-[#426B50]/10 px-2.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3F7954] animate-pulse" />
                  Live Studio Overview
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-lg bg-white border border-[#E5E7E2] hover:border-[#426B50]/35 hover:-translate-y-0.5 transition-all duration-200">
                  <div className="flex items-center justify-between text-[11px] text-[#747970]">
                    <span>Revenue Collected</span>
                    <TrendingUp className="w-3.5 h-3.5 text-[#3F7954]" />
                  </div>
                  <div className="text-lg font-bold text-[#20231F] mt-1 tabular-nums">
                    ₹4,15,000
                  </div>
                  <span className="text-[10px] text-[#3F7954] font-medium">
                    Verified settlements
                  </span>
                </div>

                <div className="p-3.5 rounded-lg bg-white border border-[#E5E7E2] hover:border-[#426B50]/35 hover:-translate-y-0.5 transition-all duration-200">
                  <div className="flex items-center justify-between text-[11px] text-[#747970]">
                    <span>Website Redesign</span>
                    <span className="text-[10px] font-semibold text-[#426B50] bg-[#426B50]/10 px-1.5 py-0.5 rounded">
                      65%
                    </span>
                  </div>
                  <div className="w-full bg-[#F1F2EE] h-1.5 rounded-full mt-3 overflow-hidden">
                    <div className="bg-[#426B50] h-1.5 rounded-full w-[65%]" />
                  </div>
                  <span className="text-[10px] text-[#747970] mt-2 block">
                    Design Co. • Milestone 2 active
                  </span>
                </div>

                <div className="p-3.5 rounded-lg bg-white border border-[#E5E7E2] hover:border-[#426B50]/35 hover:-translate-y-0.5 transition-all duration-200">
                  <div className="flex items-center justify-between text-[11px] text-[#747970]">
                    <span>Deliverable Sign-off</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#426B50]" />
                  </div>
                  <div className="text-xs font-semibold text-[#20231F] mt-2">
                    Master Design System v2
                  </div>
                  <span className="inline-block text-[10px] font-medium text-[#3F7954] bg-[#3F7954]/10 px-2 py-0.5 rounded-full mt-1.5">
                    Approved by Client
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Studios Choose ReserveX — 4 Crisp Highlights */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "ALL-IN-ONE MODULES", value: "7 Views", note: "Clients to Reports" },
          { label: "CURRENCY FOCUS", value: "₹ INR", note: "UPI, NEFT & Card tracking" },
          { label: "TASK EXECUTION", value: "Kanban + List", note: "Instant status toggles" },
          { label: "CLIENT AUDIT TRAIL", value: "Live Logs", note: "Comments & milestone history" },
        ].map((item) => (
          <div
            key={item.label}
            className="p-5 rounded-xl bg-white border border-[#E5E7E2] shadow-[0_1px_2px_rgba(32,35,31,0.04)]"
          >
            <span className="text-[10px] font-semibold tracking-wider text-[#747970] block">
              {item.label}
            </span>
            <div className="text-xl font-bold text-[#20231F] mt-1">{item.value}</div>
            <p className="text-xs text-[#747970] mt-0.5">{item.note}</p>
          </div>
        ))}
      </section>

      {/* Product Workflow Bento Grid */}
      <section id="features" className="space-y-6 scroll-mt-20">
        <div className="text-center space-y-1.5">
          <span className="inline-block px-3 py-0.5 rounded-full bg-[#426B50]/10 text-[#426B50] text-[11px] font-semibold">
            Workspace Modules
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#20231F] tracking-tight">
            One system for your entire client delivery lifecycle
          </h2>
          <p className="text-xs sm:text-sm text-[#747970] max-w-xl mx-auto">
            From kickoff to final invoice reconciliation — without switching between five different spreadsheets and apps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((feature) => (
            <div
              key={feature.href}
              className="group p-6 rounded-xl bg-white border border-[#E5E7E2] shadow-[0_1px_2px_rgba(32,35,31,0.04)] hover:border-[#426B50]/40 hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#426B50]/10 flex items-center justify-center text-[#426B50] group-hover:bg-[#426B50] group-hover:text-white transition-colors">
                  <feature.icon className="w-4 h-4" />
                </div>
                <h3 className="text-base font-semibold text-[#20231F]">
                  {feature.title}
                </h3>
                <p className="text-xs text-[#747970] leading-relaxed">
                  {feature.description}
                </p>
              </div>
              <div className="pt-1">
                <Link
                  href={feature.href}
                  className="text-xs font-semibold text-[#426B50] hover:underline inline-flex items-center gap-1"
                >
                  <span>{feature.cta}</span>
                  <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works — 3-Step Workflow */}
      <section id="workflow" className="space-y-6 scroll-mt-20">
        <div className="text-center space-y-1.5">
          <span className="inline-block px-3 py-0.5 rounded-full bg-[#426B50]/10 text-[#426B50] text-[11px] font-semibold">
            Simple 3-Step Flow
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#20231F] tracking-tight">
            Built for clarity from day one
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {WORKFLOW_STEPS.map((item) => (
            <div
              key={item.step}
              className="p-6 rounded-xl bg-white border border-[#E5E7E2] shadow-[0_1px_2px_rgba(32,35,31,0.04)] hover:border-[#426B50]/35 hover:shadow-md hover:-translate-y-1 transition-all duration-200 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#426B50] bg-[#426B50]/10 px-2.5 py-1 rounded-md">
                  Step {item.step}
                </span>
                <item.icon className="w-4 h-4 text-[#747970]" />
              </div>
              <h3 className="text-base font-semibold text-[#20231F]">{item.title}</h3>
              <p className="text-xs text-[#747970] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Light-Theme Bottom CTA */}
      <section className="p-8 sm:p-12 rounded-2xl bg-gradient-to-br from-white via-[#F7F7F4] to-[#EBF2ED] border border-[#E5E7E2] text-center space-y-5 max-w-4xl mx-auto shadow-xs">
        <div className="w-10 h-10 rounded-xl bg-[#426B50]/10 text-[#426B50] flex items-center justify-center mx-auto">
          <Layers className="w-5 h-5" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#20231F] tracking-tight">
          Ready to organize your freelance studio?
        </h2>
        <p className="text-xs sm:text-sm text-[#747970] max-w-lg mx-auto leading-relaxed">
          Create your ReserveX account in seconds or sign in to access your projects, client ledgers, deliverables, and financial reports.
        </p>
        <div className="pt-1 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#426B50] text-white font-semibold text-sm hover:bg-[#34573F] transition-all shadow-sm"
          >
            <span>Get Started Free</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-[#E5E7E2] bg-white text-[#20231F] font-semibold text-sm hover:bg-[#F7F7F4] transition-all"
          >
            <span>Sign In</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
