"use client";

import {
  ArrowUpRight,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  User,
  X,
} from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import VitaCareLogo from "../Logo/VitaCareLogo";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const session = useSession();
  const status = session?.status || "unauthenticated";
  const userData = session?.data?.user;
  const pathname = usePathname();

  const displayName = userData?.name || userData?.displayName || "Member";
  const firstName = displayName.split(" ")[0];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileOpen && !event.target.closest(".profile-dropdown-container")) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [profileOpen]);

  const navItems = [
    { name: "Find Doctors", path: "/alldoctor" },
    { name: "Ambulance", path: "/ambulance" },
    { name: "Blood Bank", path: "/all-blood-post" },
    { name: "Ask-Med AI", path: "/ask-med" },
    { name: "About Us", path: "/about" },
  ];

  const mobileNavItems =
    status === "authenticated"
      ? [...navItems, { name: "Dashboard", path: "/dashboard" }]
      : navItems;

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/68 backdrop-blur-xl backdrop-saturate-150 border-b border-[#E6ECEE]/60 shadow-[0_8px_30px_rgba(36,59,66,0.06)]"
          : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between lg:grid lg:grid-cols-[220px_1fr_220px] h-[76px] gap-4">
          {/* Left: Brand Logo */}
          <Link
            href="/"
            aria-label="VitaCare Hub Home"
            className="shrink-0 justify-self-start"
          >
            <VitaCareLogo variant="light" />
          </Link>

          {/* Center: Mathematically Locked Minimal Editorial Links (Zero Shift) */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center justify-center gap-2"
          >
            {navItems.map((item) => {
              const active = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`group relative px-4 py-2 rounded-full text-[15px] whitespace-nowrap transition-all duration-200 ${
                    active
                      ? "bg-[#EAF3F6] text-[#243B42] font-semibold"
                      : "text-[#354B52] hover:text-[#243B42] hover:bg-[#EAF3F6]/70 font-medium"
                  }`}
                >
                  <span>{item.name}</span>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-4 right-4 bottom-1 h-[2px] rounded-full bg-[#243B42] transition-transform duration-300 origin-center ${
                      active
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right: Contact / Auth Pill (Fixed Column Alignment) */}
          <div className="hidden lg:flex items-center justify-end gap-3 shrink-0 justify-self-end">
            {status === "loading" ? (
              <div
                aria-hidden="true"
                className="h-10 w-28 rounded-full bg-[#EAF3F6] animate-pulse"
              />
            ) : status === "authenticated" ? (
              <div className="relative profile-dropdown-container">
                <button
                  type="button"
                  onClick={() => setProfileOpen((prev) => !prev)}
                  className="flex items-center gap-2 pl-1.5 pr-3.5 py-1.5 rounded-full bg-[#243B42] text-white hover:bg-[#1B2D33] transition-colors"
                  aria-label="Open profile menu"
                >
                  {userData?.image ? (
                    <img
                      src={userData.image}
                      alt={displayName}
                      className="w-7 h-7 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-white text-[#243B42] flex items-center justify-center text-xs font-semibold">
                      {displayName.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <span className="text-sm font-medium">{firstName}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-white/80 transition-transform duration-200 ${
                      profileOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 mt-2.5 w-64 rounded-2xl bg-white border border-[#E6ECEE] shadow-[0_16px_40px_rgba(36,59,66,0.12)] divide-y divide-[#F0F4F5] overflow-hidden z-50">
                    <div className="p-4 flex items-center gap-3 bg-[#FAFAFA]">
                      {userData?.image ? (
                        <img
                          src={userData.image}
                          alt={displayName}
                          className="w-11 h-11 rounded-full object-cover border border-[#E6ECEE]"
                        />
                      ) : (
                        <div className="w-11 h-11 rounded-full bg-[#243B42] text-white flex items-center justify-center text-base font-semibold">
                          {displayName.charAt(0).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#0D0D0D] truncate">
                          {displayName}
                        </p>
                        <p className="text-xs text-[#5C6B70] truncate">
                          {userData?.email || ""}
                        </p>
                      </div>
                    </div>

                    <div className="p-1.5">
                      <Link
                        href="/userProfile"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-[#0D0D0D] hover:bg-[#EAF3F6] hover:text-[#243B42] transition-colors"
                      >
                        <User className="w-4 h-4" />
                        Your Profile
                      </Link>
                      <Link
                        href="/dashboard"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-[#0D0D0D] hover:bg-[#EAF3F6] hover:text-[#243B42] transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        Dashboard
                      </Link>
                    </div>

                    <div className="p-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setProfileOpen(false);
                          signOut();
                        }}
                        className="flex w-full items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-3 py-2 text-sm font-medium text-[#4A5A60] hover:text-[#0D0D0D] transition-colors"
                >
                  Log in
                </Link>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-[#243B42] hover:bg-[#1B2D33] text-white text-sm font-medium transition-all duration-200"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#243B42] transition-transform duration-200 group-hover:rotate-45">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                  <span>Contact Us</span>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Right Controls — Clean Hamburger Only */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E6ECEE] bg-[#FAFAFA] text-[#243B42] hover:bg-[#EAF3F6] transition-colors"
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t border-[#E6ECEE] bg-white px-4 pt-3 pb-5 space-y-4 shadow-lg">
          <div className="space-y-1">
            {mobileNavItems.map((item) => {
              const active = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={`block px-4 py-2.5 rounded-xl text-sm transition-colors ${
                    active
                      ? "bg-[#EAF3F6] text-[#243B42] font-semibold"
                      : "text-[#4A5A60] hover:bg-[#FAFAFA] hover:text-[#0D0D0D]"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[#E6ECEE]">
            {status === "authenticated" ? (
              <div className="space-y-2.5">
                <Link
                  href="/dashboard"
                  onClick={() => setMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 py-2.5 rounded-full bg-[#243B42] text-white text-sm font-medium"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Go to Dashboard</span>
                </Link>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/userProfile"
                    onClick={() => setMenuOpen(false)}
                    className="text-center py-2.5 rounded-full border border-[#E6ECEE] text-sm font-medium text-[#0D0D0D]"
                  >
                    Profile
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      signOut();
                    }}
                    className="py-2.5 rounded-full bg-red-50 text-sm font-medium text-red-600"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    href="/login"
                    onClick={() => setMenuOpen(false)}
                    className="text-center py-2.5 rounded-full border border-[#243B42]/20 text-sm font-medium text-[#243B42]"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMenuOpen(false)}
                    className="text-center py-2.5 rounded-full bg-[#243B42] text-sm font-medium text-white"
                  >
                    Register
                  </Link>
                </div>
                <Link
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="block text-center py-2 rounded-full bg-[#FAFAFA] border border-[#E6ECEE] text-xs font-medium text-[#4A5A60]"
                >
                  Contact Us
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
