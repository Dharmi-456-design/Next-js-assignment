"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "../../components/shared/Input";
import { Button } from "../../components/shared/Button";
import {
  Layers,
  ArrowRight,
  ArrowLeft,
  Eye,
  EyeOff,
  CheckCircle2,
  Sparkles,
  AlertCircle,
} from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [studioName, setStudioName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !password) {
      setError("Full name, email, and password are required.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          studioName: studioName.trim() || "Studio Workspace",
          email,
          password,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        router.push("/dashboard");
        router.refresh();
      } else {
        setError(data.error || "Unable to create account.");
      }
    } catch {
      setError("Network error connecting to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-8">
      <div className="animate-fade-up w-full max-w-4xl grid grid-cols-1 lg:grid-cols-5 bg-white rounded-2xl border border-[#E5E7E2] shadow-[0_12px_36px_-14px_rgba(32,35,31,0.1)] overflow-hidden">
        {/* Left Light Info Panel */}
        <div className="lg:col-span-2 bg-[#F7F7F4] border-b lg:border-b-0 lg:border-r border-[#E5E7E2] p-7 sm:p-8 flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#747970] hover:text-[#20231F] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Landing Page</span>
            </Link>

            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#426B50] flex items-center justify-center text-white shadow-xs">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#20231F] leading-tight">
                  ReserveX
                </h2>
                <p className="text-[11px] text-[#747970]">Freelance Platform</p>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-[#20231F] leading-snug">
                Start managing clients, milestones &amp; payouts in minutes.
              </h3>
              <p className="text-xs text-[#747970] leading-relaxed">
                Set up your studio workspace with structured projects, deliverable sign-offs, and INR cashflow tracking.
              </p>
            </div>

            <ul className="space-y-2.5 text-xs text-[#20231F]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#426B50] shrink-0" />
                <span>Unlimited clients, projects &amp; tasks</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#426B50] shrink-0" />
                <span>Client sign-off links &amp; asset tracking</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#426B50] shrink-0" />
                <span>Built-in monthly analytics &amp; reports</span>
              </li>
            </ul>
          </div>

          <div className="p-3.5 rounded-xl bg-white border border-[#E5E7E2] flex items-center gap-2.5 text-[11px] text-[#747970]">
            <Sparkles className="w-4 h-4 text-[#426B50] shrink-0" />
            <span>Free studio workspace — includes sample demo dataset.</span>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-3 p-7 sm:p-10 flex flex-col justify-center">
          <div className="max-w-sm w-full mx-auto space-y-5">
            <div className="space-y-1.5">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#426B50]/10 text-[#426B50] text-[11px] font-semibold">
                Get Started
              </span>
              <h1 className="text-2xl font-bold text-[#20231F] tracking-tight">
                Create your account
              </h1>
              <p className="text-xs text-[#747970]">
                Launch your clean, light-theme ReserveX workspace.
              </p>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-[#B94B45]/10 border border-[#B94B45]/25 flex items-start gap-2 text-xs text-[#B94B45]">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <Input
                  label="Full Name"
                  required
                  placeholder="e.g. Dharmi Patel"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <Input
                  label="Studio Name"
                  placeholder="e.g. PixelCraft Studio"
                  value={studioName}
                  onChange={(e) => setStudioName(e.target.value)}
                />
              </div>

              <Input
                label="Email Address"
                type="email"
                required
                placeholder="you@studio.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <div className="space-y-1.5">
                <label
                  htmlFor="signup-password"
                  className="block text-xs font-medium text-[#20231F]"
                >
                  Password <span className="text-[#B94B45]">*</span>
                </label>
                <div className="relative">
                  <input
                    id="signup-password"
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="At least 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3 py-1.5 pr-9 text-sm bg-white border border-[#E5E7E2] rounded-md text-[#20231F] placeholder:text-[#92978F] transition-colors focus:outline-none focus:ring-2 focus:ring-[#426B50]/20 focus:border-[#426B50]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#92978F] hover:text-[#20231F] p-0.5 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <Input
                label="Confirm Password"
                type={showPassword ? "text" : "password"}
                required
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />

              <Button
                type="submit"
                variant="primary"
                size="lg"
                isLoading={loading}
                className="w-full mt-1"
              >
                <span>Create Free Account</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </form>

            <div className="pt-3 border-t border-[#E5E7E2] text-center">
              <p className="text-xs text-[#747970]">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-[#426B50] hover:underline"
                >
                  Sign in here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
