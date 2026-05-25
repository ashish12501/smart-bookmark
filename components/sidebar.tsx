"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Bookmark, Star, Grid2X2, User, Info, LogOut } from "lucide-react";

type UserData = {
  full_name: string;
  email: string;
  avatar_url: string;
};

const navItems = [
  { label: "All Bookmarks", href: "/dashboard", icon: Bookmark },
  { label: "Favourites", href: "/dashboard/favourites", icon: Star },
  { label: "Collections", href: "/dashboard/collections", icon: Grid2X2 },
];

const secondaryItems = [
  { label: "Profile", href: "/dashboard/profile", icon: User },
  { label: "About", href: "/dashboard/about", icon: Info },
];

export default function Sidebar({ user }: { user: UserData }) {
  const pathname = usePathname();
  const router = useRouter();
  const [avatarValid, setAvatarValid] = useState(false);
  const avatarUrl = user.avatar_url?.trim() || null;

  useEffect(() => {
    if (!avatarUrl) {
      setAvatarValid(false);
      return;
    }

    setAvatarValid(false);
    const img = new Image();
    img.onload = () => setAvatarValid(true);
    img.onerror = () => setAvatarValid(false);
    img.src = avatarUrl;

    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [avatarUrl]);

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  const initials = useMemo(() => {
    const nameInitials = user.full_name
      ?.trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((n) => n[0])
      .join("")
      .toUpperCase();

    const emailInitial = user.email?.trim()?.[0]?.toUpperCase();
    return nameInitials || emailInitial || "U";
  }, [user.full_name, user.email]);

  function isActive(href: string) {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  }

  return (
    <aside className="w-60 h-screen bg-[#13131A] border-r border-[#1E1E2E] flex flex-col shrink-0">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-[#1E1E2E]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-[#6366F1] rounded-lg flex items-center justify-center">
            <Bookmark className="w-4 h-4 text-white" fill="white" />
          </div>
          <div>
            <p className="text-[#F4F4F8] font-semibold text-sm">
              Smart Bookmark
            </p>
            <p className="text-[#55556A] text-[10px] uppercase tracking-wider">
              Private Vault
            </p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-0.5">
        <p className="text-[#55556A] text-[10px] uppercase tracking-wider px-2 mb-1">
          Menu
        </p>

        {navItems.map(({ label, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
              isActive(href)
                ? "bg-[#6366F120] text-[#6366F1] font-medium"
                : "text-[#9090A8] hover:text-[#F4F4F8] hover:bg-[#1A1A24]"
            }`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            {label}
          </Link>
        ))}

        <p className="text-[#55556A] text-[10px] uppercase tracking-wider px-2 mt-4 mb-1">
          Account
        </p>

        {secondaryItems.map(({ label, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
              isActive(href)
                ? "bg-[#6366F120] text-[#6366F1] font-medium"
                : "text-[#9090A8] hover:text-[#F4F4F8] hover:bg-[#1A1A24]"
            }`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            {label}
          </Link>
        ))}
      </nav>

      {/* User + signout */}
      <div className="px-3 py-4 border-t border-[#1E1E2E]">
        <div className="flex items-center gap-3 px-2 mb-2">
          {avatarValid ? (
            <img
              src={avatarUrl || undefined}
              alt={user.full_name || user.email || "User"}
              className="w-8 h-8 rounded-full shrink-0"
              onError={() => setAvatarValid(false)}
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-linear-to-br from-[#6366F1] to-[#8B5CF6] flex items-center justify-center text-white text-xs font-semibold">
              {initials}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-[#F4F4F8] text-sm font-medium truncate">
              {user.full_name}
            </p>
            <p className="text-[#55556A] text-xs truncate">{user.email}</p>
          </div>
        </div>

        <button
          onClick={handleSignOut}
          className="flex items-center gap-3 cursor-pointer w-full px-3 py-2.5 rounded-lg text-sm text-[#9090A8] hover:text-[#EF4444] hover:bg-[#EF444410] transition-all"
        >
          <LogOut className="w-4 h-4" />
          Sign out
        </button>
      </div>
    </aside>
  );
}
