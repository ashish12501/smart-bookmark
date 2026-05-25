"use client";

import Image from "next/image";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LoginButton() {
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setLoading(true);
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/api/auth/callback`,
      },
    });
  }

  return (
    <button
      onClick={handleLogin}
      disabled={loading}
      className="relative flex items-center gap-3 rounded-2xl bg-white px-6 py-3 text-base font-semibold text-[#171717] cursor-pointer shadow-[0_15px_60px_rgba(0,0,0,0.35)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
      aria-busy={loading}
    >
      <Image
        src="/google.png"
        alt="Google"
        width={20}
        height={20}
        className="h-5 w-5"
        priority
      />
      <span className="min-w-[170px] text-left">
        {loading ? "Redirecting..." : "Continue with Google"}
      </span>
      {loading && (
        <span className="absolute right-4 h-4 w-4 animate-spin rounded-full border-2 border-[#d43f3f]/30 border-t-[#d43f3f]" />
      )}
    </button>
  );
}
