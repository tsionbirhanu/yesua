"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

const Login = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed");
        return;
      }
      localStorage.setItem(
        "yesua_user",
        JSON.stringify({
          id: data.data.user.id,
          email: data.data.user.email,
          full_name: data.data.user.full_name,
          role: data.data.user.role,
          access_token: data.data.access_token,
          refresh_token: data.data.refresh_token,
        }),
      );
      localStorage.setItem("access_token", data.data.access_token);
      const role: string = data.data.user.role;
      const redirectMap: Record<string, string> = {
        buyer: "/dashboard/buyer",
        seller: "/dashboard/seller",
        agent: "/dashboard/agent",
        admin: "/dashboard/admin",
      };
      const nextParam = searchParams.get("next");
      const safeNext =
        nextParam && nextParam.startsWith("/") ? nextParam : null;
      router.push(safeNext ?? redirectMap[role] ?? "/");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen bg-[#FFF4E6] items-center justify-center p-4">
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white rounded-[2.5rem] overflow-hidden shadow-sm relative">
        {/* Left Side: Image with inner curve */}
        <div className="w-full md:w-1/2 relative min-h-[400px] md:min-h-[500px]">
          <img
            src="/images/img1.png"
            alt="Artisan sewing"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="hidden md:block absolute top-0 right-0 bottom-0 w-16 bg-white rounded-l-[5rem] translate-x-1" />
        </div>

        {/* Right Side: Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-white">
          <div className="max-w-sm mx-auto w-full">
            <h1 className="text-4xl font-serif text-[#1A3C34] mb-10 text-center md:text-left">
              Login
            </h1>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label
                  htmlFor="email"
                  className="text-sm text-gray-500 font-normal">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  className="border-gray-300 rounded-md h-12"
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="password"
                  className="text-sm text-gray-500 font-normal">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className="border-gray-300 rounded-md h-12"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox id="remember" className="border-gray-300" />
                  <label
                    htmlFor="remember"
                    className="text-xs text-gray-500 cursor-pointer">
                    Remember me
                  </label>
                </div>
                <a href="#" className="text-xs text-[#8B4513] hover:underline">
                  Forgot Password?
                </a>
              </div>

              {error && (
                <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-[#5D2A12] hover:bg-[#4A210E] text-white h-12 rounded-md text-lg transition-colors">
                {loading ? "Signing in…" : "Login"}
              </Button>
            </form>

            <p className="mt-8 text-center text-sm text-gray-500">
              Do not have an account?{" "}
              <Link
                href="/register"
                className="text-[#8B4513] font-semibold hover:underline">
                Register
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
