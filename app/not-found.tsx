import Link from "next/link";
import { Bookmark } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#0A0A0F] flex flex-col items-center justify-center text-center px-4">
      {/* Big 404 */}
      <p className="text-[120px] md:text-[180px] font-black text-[#1A1A24] leading-none select-none mb-2">
        404
      </p>

      {/* Icon */}
      <div className="w-16 h-16 bg-[#6366F120] rounded-2xl flex items-center justify-center mb-6 -mt-4">
        <Bookmark className="w-8 h-8 text-[#6366F1]" />
      </div>

      {/* Catchy message */}
      <h1 className="text-2xl md:text-3xl font-bold text-[#F4F4F8] mb-3">
        Looks like this page wasn't bookmarked. 🔖
      </h1>
      <p className="text-[#55556A] text-sm md:text-base max-w-md mb-8">
        You've ventured into uncharted territory. The page you're looking for
        doesn't exist — but your bookmarks are safe, we promise.
      </p>

      <Link
        href="/"
        className="bg-[#6366F1] hover:bg-[#4F46E5] text-white text-sm font-medium px-6 py-3 rounded-xl transition-all hover:-translate-y-0.5"
      >
        Take me somewhere real →
      </Link>
    </main>
  );
}
