import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Mail, Calendar, ExternalLink, Bookmark, Star } from "lucide-react";

export default async function ProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/");

  const { count: totalCount } = await supabase
    .from("bookmarks")
    .select("*", { count: "exact", head: true });

  const { count: favCount } = await supabase
    .from("bookmarks")
    .select("*", { count: "exact", head: true })
    .eq("is_favorite", true);

  const fullName = user.user_metadata?.full_name ?? "User";
  const avatarUrl = user.user_metadata?.avatar_url ?? "";
  const email = user.email ?? "";
  const joinedAt = new Date(user.created_at).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="w-full max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-[#F4F4F8] mb-1">Profile</h1>
      <p className="text-[#9090A8] text-sm mb-8">
        Your account details from Google
      </p>

      {/* Avatar + name card */}
      <div className="bg-[#13131A] border border-[#1E1E2E] rounded-2xl p-6 mb-4 flex items-center gap-5">
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={fullName}
            className="w-16 h-16 rounded-full flex-shrink-0"
          />
        ) : (
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
            {fullName[0].toUpperCase()}
          </div>
        )}
        <div>
          <p className="text-[#F4F4F8] text-xl font-semibold">{fullName}</p>
          <p className="text-[#9090A8] text-sm mt-0.5">{email}</p>
          <span className="inline-flex items-center gap-1.5 mt-2 text-xs bg-[#6366F120] text-[#6366F1] px-3 py-1 rounded-full border border-[#6366F130]">
            <svg width="12" height="12" viewBox="0 0 18 18">
              <path
                fill="#4285F4"
                d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 002.38-5.88c0-.57-.05-.66-.15-1.18z"
              />
              <path
                fill="#34A853"
                d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2a4.8 4.8 0 01-7.18-2.54H1.83v2.07A8 8 0 008.98 17z"
              />
              <path
                fill="#FBBC05"
                d="M4.5 10.52a4.8 4.8 0 010-3.04V5.41H1.83a8 8 0 000 7.18l2.67-2.07z"
              />
              <path
                fill="#EA4335"
                d="M8.98 4.18c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 001.83 5.4L4.5 7.49a4.77 4.77 0 014.48-3.3z"
              />
            </svg>
            Google Account
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-[#13131A] border border-[#1E1E2E] rounded-2xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 bg-[#6366F120] rounded-xl flex items-center justify-center flex-shrink-0">
            <Bookmark className="w-5 h-5 text-[#6366F1]" />
          </div>
          <div>
            <p className="text-[#55556A] text-xs uppercase tracking-wider">
              Total Saved
            </p>
            <p className="text-[#F4F4F8] text-3xl font-bold mt-0.5">
              {totalCount ?? 0}
            </p>
          </div>
        </div>
        <div className="bg-[#13131A] border border-[#1E1E2E] rounded-2xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 bg-[#F59E0B20] rounded-xl flex items-center justify-center flex-shrink-0">
            <Star className="w-5 h-5 text-[#F59E0B]" fill="#F59E0B" />
          </div>
          <div>
            <p className="text-[#55556A] text-xs uppercase tracking-wider">
              Favourites
            </p>
            <p className="text-[#F4F4F8] text-3xl font-bold mt-0.5">
              {favCount ?? 0}
            </p>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="bg-[#13131A] border border-[#1E1E2E] rounded-2xl p-6 space-y-5">
        <div className="flex items-center gap-4">
          <div className="w-9 h-9 bg-[#1A1A24] rounded-xl flex items-center justify-center flex-shrink-0">
            <Mail className="w-4 h-4 text-[#55556A]" />
          </div>
          <div>
            <p className="text-[#55556A] text-xs uppercase tracking-wider">
              Email
            </p>
            <p className="text-[#F4F4F8] text-sm mt-0.5">{email}</p>
          </div>
        </div>

        <div className="border-t border-[#1E1E2E]" />

        <div className="flex items-center gap-4">
          <div className="w-9 h-9 bg-[#1A1A24] rounded-xl flex items-center justify-center flex-shrink-0">
            <Calendar className="w-4 h-4 text-[#55556A]" />
          </div>
          <div>
            <p className="text-[#55556A] text-xs uppercase tracking-wider">
              Member Since
            </p>
            <p className="text-[#F4F4F8] text-sm mt-0.5">{joinedAt}</p>
          </div>
        </div>

        <div className="border-t border-[#1E1E2E]" />

        <div className="flex items-center gap-4">
          <div className="w-9 h-9 bg-[#1A1A24] rounded-xl flex items-center justify-center flex-shrink-0">
            <ExternalLink className="w-4 h-4 text-[#55556A]" />
          </div>
          <div>
            <p className="text-[#55556A] text-xs uppercase tracking-wider">
              GitHub
            </p>
            <a
              href="https://github.com/ashish12501"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#6366F1] text-sm hover:underline mt-0.5 inline-block"
            >
              github.com/ashish12501
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
