"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen bg-[#0A0A0F] flex flex-col items-center justify-center text-center px-4">
      <div className="w-16 h-16 bg-[#EF444420] rounded-2xl flex items-center justify-center mb-6">
        <AlertTriangle className="w-8 h-8 text-[#EF4444]" />
      </div>

      <h1 className="text-2xl font-bold text-[#F4F4F8] mb-2">
        Something went wrong
      </h1>

      <p className="text-[#9090A8] text-sm mb-8 max-w-sm">
        An unexpected error occurred. Try again or go back home.
      </p>

      <div className="flex gap-3">
        <button
          onClick={reset}
          className="bg-[#6366F1] hover:bg-[#4F46E5] text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-colors"
        >
          Try again
        </button>

        <Link
          href="/"
          className="border border-[#1E1E2E] hover:border-[#2E2E45] text-[#9090A8] hover:text-[#F4F4F8] text-sm font-medium px-5 py-2.5 rounded-xl transition-colors"
        >
          Go home
        </Link>
      </div>
    </main>
  );
}
