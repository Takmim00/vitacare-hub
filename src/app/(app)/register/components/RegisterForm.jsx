"use client";

import VitaCareLogo from "@/components/Logo/VitaCareLogo";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ArrowUpRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  User,
} from "lucide-react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export default function RegisterForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value;

    try {
      const res = await fetch("/api/saveUser", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          displayName: name,
          userType: "general",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data?.message || "Registration failed.");
        setIsLoading(false);
        return;
      }

      const loginRes = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (loginRes?.ok) {
        toast.success("Account created! Welcome to VitaCare Hub.");
        router.push("/");
        router.refresh();
      } else {
        toast.success("Account created! Please sign in.");
        router.push("/login");
      }

      form.reset();
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (providerName) => {
    await signIn(providerName, { callbackUrl: "/" });
  };

  return (
    <div className="space-y-6">
      <div className="lg:hidden mb-2">
        <VitaCareLogo variant="light" />
      </div>

      <div className="space-y-1.5">
        <span className="inline-block text-xs font-medium text-[#5C6B70]">
          (New Member)
        </span>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#0D0D0D]">
          Create your{" "}
          <span className="font-editorial text-[#243B42] text-[1.12em]">
            free account
          </span>
        </h2>
        <p className="text-sm text-[#5C6B70]">
          Get started with VitaCare Hub in under a minute.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="name" className="text-xs font-semibold text-[#0D0D0D]">
            Full Name
          </Label>
          <div className="relative">
            <User className="w-4 h-4 text-[#5C6B70] absolute left-4 top-1/2 -translate-y-1/2" />
            <Input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              className="pl-11 h-12 rounded-2xl bg-[#FAFAFA] focus:bg-white border-[#E6ECEE] focus-visible:ring-[#243B42]"
              required
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email" className="text-xs font-semibold text-[#0D0D0D]">
            Email Address
          </Label>
          <div className="relative">
            <Mail className="w-4 h-4 text-[#5C6B70] absolute left-4 top-1/2 -translate-y-1/2" />
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="name@example.com"
              className="pl-11 h-12 rounded-2xl bg-[#FAFAFA] focus:bg-white border-[#E6ECEE] focus-visible:ring-[#243B42]"
              required
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="password"
            className="text-xs font-semibold text-[#0D0D0D]"
          >
            Password
          </Label>
          <div className="relative">
            <Lock className="w-4 h-4 text-[#5C6B70] absolute left-4 top-1/2 -translate-y-1/2" />
            <Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Create a password (min. 6 characters)"
              minLength={6}
              className="pl-11 pr-11 h-12 rounded-2xl bg-[#FAFAFA] focus:bg-white border-[#E6ECEE] focus-visible:ring-[#243B42]"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#5C6B70] hover:text-[#243B42]"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="group w-full h-12 rounded-full text-white text-sm font-medium shadow-[0_10px_24px_rgba(36,59,66,0.22)] disabled:opacity-60 flex items-center justify-center gap-2.5 transition-all mt-2"
          style={{
            background:
              "linear-gradient(90deg, #1A2F36 0%, #243B42 52%, #396D7E 100%)",
          }}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Creating account...</span>
            </>
          ) : (
            <>
              <span>Create Account</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#243B42] transition-transform duration-200 group-hover:rotate-45">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </>
          )}
        </button>
      </form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-[#E6ECEE]" />
        </div>
        <div className="relative flex justify-center text-[11px] uppercase tracking-wider">
          <span className="bg-white px-3 text-[#5C6B70] font-medium">
            Or continue with
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => handleSocialLogin("google")}
        className="w-full h-12 rounded-full border border-[#E6ECEE] bg-white hover:bg-[#FAFAFA] hover:border-[#243B42]/40 text-[#0D0D0D] text-sm font-medium inline-flex items-center justify-center gap-2.5 transition-colors"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
          />
          <path
            fill="#34A853"
            d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
          />
          <path
            fill="#FBBC05"
            d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z"
          />
          <path
            fill="#EA4335"
            d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
          />
        </svg>
        <span>Continue with Google</span>
      </button>

      <p className="text-center text-sm text-[#5C6B70]">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-[#243B42] hover:underline font-semibold"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
