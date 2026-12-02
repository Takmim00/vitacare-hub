"use client";

import VitaCareLogo from "@/components/Logo/VitaCareLogo";
import { Menu, X } from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useMobile } from "../../../hooks/use-mobile";
import MainContent from "./components/Maincontent";
import Sidebar from "./components/Sidebar";

export default function DashboardLayout({ children }) {
  const isMobile = useMobile();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { data: session } = useSession();

  useEffect(() => {
    setSidebarOpen(!isMobile);
  }, [isMobile]);

  const handleLogout = async () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("isAuthenticated");
      localStorage.removeItem("user");
    }
    await signOut({ callbackUrl: "/" });
  };

  return (
    <div className="flex min-h-screen bg-[#FAFAFA] text-[#0D0D0D]">
      {/* Mobile Backdrop */}
      {isMobile && sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-[#0D0D0D]/40 backdrop-blur-xs md:hidden"
        />
      )}

      {/* Sidebar */}
      <Sidebar
        isMobile={isMobile}
        session={session}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        handleLogout={handleLogout}
      />

      {/* Right Column: Sticky Mobile Header + Main Workspace (Single Page Scroll) */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 md:hidden flex items-center justify-between h-16 px-4 bg-white/95 backdrop-blur-md border-b border-[#E6ECEE] shrink-0">
          <Link href="/" aria-label="VitaCare Hub Home">
            <VitaCareLogo variant="light" />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6ECEE] bg-[#FAFAFA] text-[#243B42]"
            aria-label="Toggle dashboard sidebar"
          >
            {sidebarOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </header>

        <MainContent>{children}</MainContent>
      </div>
    </div>
  );
}
