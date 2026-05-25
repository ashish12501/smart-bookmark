"use client";
import { createClient } from "@/lib/supabase/client";
import { useEffect, useRef, useState } from "react";
import { useDashboard } from "@/components/dashboard-provider";
import AddBookmarkModal from "@/components/add-bookmark-modal";
import DeleteConfirmModal from "@/components/delete-confirm-modal";
import { Bookmark } from "@/types";
import {
  Star,
  Trash2,
  ExternalLink,
  Search,
  UserRound,
  Plus,
} from "lucide-react";

const gradients = [
  "from-[#6366F1] to-[#8B5CF6]",
  "from-[#3B82F6] to-[#6366F1]",
  "from-[#8B5CF6] to-[#EC4899]",
  "from-[#06B6D4] to-[#3B82F6]",
  "from-[#10B981] to-[#06B6D4]",
  "from-[#F59E0B] to-[#EF4444]",
  "from-[#EF4444] to-[#EC4899]",
  "from-[#6366F1] to-[#06B6D4]",
];

function getGradient(id: string) {
  return gradients[id.charCodeAt(0) % gradients.length];
}

type Props = {
  view?: "all" | "favourites";
};

function formatTimeAgo(value: string) {
  const created = new Date(value).getTime();
  const now = Date.now();
  const diff = Math.max(0, now - created);

  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 30) return `${days}d ago`;

  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;

  const years = Math.floor(months / 12);
  return `${years}y ago`;
}

export default function BookmarksView({ view = "all" }: Props) {
  const { bookmarks, userId, supabase } = useDashboard();
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [showProfile, setShowProfile] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const [userAvatar, setUserAvatar] = useState<string | null>(null);
  const [initialUrl, setInitialUrl] = useState("");
  const profileRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then((res) => {
      const user = res.data.user;
      const metadata = user?.user_metadata;

      setUserEmail(user?.email ?? null);
      setUserName(metadata?.full_name ?? null);
      setUserAvatar(metadata?.avatar_url ?? metadata?.picture ?? null);
    });
  }, [supabase]);

  useEffect(() => {
    function handlePaste(event: ClipboardEvent) {
      const target = event.target as HTMLElement | null;
      const isFormField = target?.closest(
        "input, textarea, [contenteditable='true']",
      );
      if (isFormField) return;

      const text = event.clipboardData?.getData("text")?.trim();
      if (!text) return;

      setInitialUrl(text);
      setShowModal(true);
    }

    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setShowProfile(false);
      }
    }

    if (showProfile) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showProfile]);

  const filteredByView =
    view === "favourites" ? bookmarks.filter((b) => b.is_favorite) : bookmarks;

  const filtered = filteredByView.filter((b) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      b.title?.toLowerCase().includes(q) ||
      b.url.toLowerCase().includes(q) ||
      b.domain?.toLowerCase().includes(q)
    );
  });

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#F4F4F8]">
              {view === "favourites" ? "Favourites" : "All Bookmarks"}
            </h1>
            <p className="text-[#9090A8] text-sm mt-1">
              {filtered.length} saved
            </p>
          </div>
          <div className="flex items-center gap-3" ref={profileRef}>
            <div className="relative w-full min-w-[240px] sm:w-72">
              <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#7A7A93]">
                <Search className="h-4 w-4" />
              </div>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search bookmarks"
                className="w-full rounded-xl border border-[#1E1E2E] bg-[#0F0F18] py-2.5 pl-9 pr-3 text-sm text-[#E6E6FA] placeholder:text-[#6E6E85] shadow-[0_10px_30px_rgba(0,0,0,0.35)] outline-none ring-0 transition hover:border-[#2C2C3A] focus:border-[#6366F1]"
              />
            </div>

            <button
              onClick={() => {
                setInitialUrl("");
                setShowModal(true);
              }}
              className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-[#6366F1] px-4 py-2 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(99,102,241,0.35)] transition hover:-translate-y-0.5 hover:bg-[#4F46E5] cursor-pointer"
            >
              + Add
            </button>

            <button
              onClick={() => setShowProfile((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#252536] bg-[#11111A] text-[#DADAF5] transition hover:border-[#6366F1] hover:text-white cursor-pointer"
              aria-label="Profile"
            >
              <UserRound className="h-5 w-5" />
            </button>

            {showProfile && (
              <div className="absolute right-0 top-12 z-10 w-64 rounded-2xl border border-[#1F1F2E] bg-[#0F0F18] p-4 shadow-[0_18px_46px_rgba(0,0,0,0.55)]">
                <div className="flex items-center gap-3 pb-3 border-b border-[#1F1F2E]">
                  <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] text-sm font-semibold text-white">
                    {userAvatar ? (
                      <img
                        src={userAvatar}
                        alt={userName || userEmail || "User"}
                        className="h-full w-full object-cover"
                        onError={() => setUserAvatar(null)}
                      />
                    ) : (
                      <span>{userEmail?.[0]?.toUpperCase() || "U"}</span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#EAEAFB] truncate">
                      {userName || userEmail || "User"}
                    </p>
                    <p className="text-xs text-[#8D8EA5] truncate">
                      {userEmail}
                    </p>
                  </div>
                </div>

                <div className="mt-3 space-y-2">
                  <button
                    onClick={() => {
                      setInitialUrl("");
                      setShowModal(true);
                      setShowProfile(false);
                    }}
                    className="w-full rounded-xl bg-[#6366F1] px-3 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#4F46E5] cursor-pointer"
                  >
                    + Add Bookmark
                  </button>
                  <button
                    onClick={async () => {
                      await supabase.auth.signOut();
                      window.location.href = "/";
                    }}
                    className="w-full rounded-xl border border-[#1F1F2E] bg-[#0B0B14] px-3 py-2 text-sm font-semibold text-[#EAEAFB] transition hover:border-[#6366F1] hover:bg-[#111123] cursor-pointer"
                  >
                    Log out
                  </button>
                  <p className="rounded-xl border border-[#1F1F2E] bg-[#0B0B14] px-3 py-2 text-xs text-[#9A9BB4]">
                    Manage and explore your saved links securely across devices.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
        {filtered.map((bookmark) => (
          <BookmarkCard
            key={bookmark.id}
            bookmark={bookmark}
            supabase={supabase}
          />
        ))}

        <button
          onClick={() => {
            setInitialUrl("");
            setShowModal(true);
          }}
          className="group flex w-full min-h-[260px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#242437] bg-[#0F0F18] text-center transition hover:border-[#6366F1] hover:bg-[#111123] cursor-pointer"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1A1A24] text-[#F4F4F8] transition group-hover:bg-[#6366F1] group-hover:text-white">
            <Plus className="h-5 w-5" />
          </div>
          <p className="mt-4 text-sm font-semibold text-[#E7E7FF]">
            New Bookmark
          </p>
          <p className="mt-1 text-xs text-[#8C8DA4]">
            Open modal and paste URL to save
          </p>
        </button>
      </div>

      {showModal && (
        <AddBookmarkModal
          userId={userId}
          initialUrl={initialUrl}
          onClose={() => {
            setShowModal(false);
            setInitialUrl("");
          }}
        />
      )}
    </div>
  );
}

function BookmarkCard({
  bookmark,
  supabase,
}: {
  bookmark: Bookmark;
  supabase: ReturnType<typeof createClient>;
}) {
  const [showDelete, setShowDelete] = useState(false);
  const [toggling, setToggling] = useState(false);

  const pillLabel = (bookmark.domain || "Bookmark").split(".")[0] || "Bookmark";
  const timeLabel = formatTimeAgo(bookmark.created_at);

  async function handleFavourite() {
    setToggling(true);
    await supabase
      .from("bookmarks")
      .update({ is_favorite: !bookmark.is_favorite })
      .eq("id", bookmark.id);
    setToggling(false);
  }

  return (
    <>
      <div className="group relative flex w-full max-w-[320px] flex-col overflow-hidden rounded-2xl border border-[#1E1E2E] bg-gradient-to-b from-[#13131D] to-[#0B0B12] shadow-[0_14px_32px_rgba(0,0,0,0.4)] transition-all duration-200 hover:-translate-y-[5px] hover:border-[#2C2C3A] hover:shadow-[0_18px_40px_rgba(0,0,0,0.48)]">
        <div className="relative h-32 w-full overflow-hidden bg-[#11111A]">
          <div
            className={`absolute inset-0 bg-gradient-to-br ${getGradient(bookmark.id)}`}
          />
          {bookmark.og_image && (
            <img
              src={bookmark.og_image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          )}
          <div className="absolute inset-x-0 bottom-0 h-[72px] bg-gradient-to-t from-[#0C0C14] via-[#0C0C14]/70 to-transparent" />

          <div className="absolute left-3 top-3 flex items-center gap-2">
            <span className="rounded-full border border-white/10 bg-black/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#F1F1FF] backdrop-blur-sm">
              {pillLabel}
            </span>
          </div>

          <div className="absolute right-3 top-3 flex gap-2">
            <button
              onClick={handleFavourite}
              disabled={toggling}
              className={`flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-black/40 text-white backdrop-blur-sm transition-all cursor-pointer ${
                bookmark.is_favorite
                  ? "border-amber-300/60 bg-amber-500/80 text-black"
                  : "hover:border-white/25 hover:bg-white/15"
              }`}
            >
              <Star
                className="h-4 w-4"
                fill={bookmark.is_favorite ? "currentColor" : "none"}
              />
            </button>
            <button
              onClick={() => setShowDelete(true)}
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-black/40 text-white backdrop-blur-sm transition-all hover:border-red-400/40 hover:bg-red-500/20 cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-2.5 p-3.5">
          <div className="flex items-start gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-[#252536] bg-[#11111A] text-sm font-semibold uppercase text-[#E3E3F6]">
              {bookmark.favicon_url || bookmark.domain ? (
                <img
                  src={
                    bookmark.favicon_url ||
                    `https://www.google.com/s2/favicons?domain=${bookmark.domain}&sz=64`
                  }
                  alt=""
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                pillLabel.slice(0, 2)
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p
                className="text-[15px] font-semibold leading-tight text-[#F6F6FF] line-clamp-2"
                title={bookmark.title || bookmark.url}
              >
                {bookmark.title || bookmark.url}
              </p>
              <div className="mt-2 flex items-center gap-2 text-[11px] text-[#8C8DA4]">
                <span
                  className="truncate max-w-[140px]"
                  title={bookmark.domain || bookmark.url}
                >
                  {bookmark.domain || bookmark.url}
                </span>
                <span className="h-1 w-1 rounded-full bg-[#2F2F44] flex-shrink-0" />
                <span className="flex-shrink-0 min-w-[44px] text-right">
                  {timeLabel}
                </span>
              </div>
            </div>
            <a
              href={bookmark.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#252536] bg-[#141423] text-[#D0D0EA] transition-colors hover:border-[#6366F1] hover:text-white cursor-pointer"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <a
            href={bookmark.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-between gap-2.5 rounded-xl border border-[#1F1F2E] bg-[#0F0F18] px-3 py-2 text-[13px] font-semibold text-[#E7E7FF] transition-colors hover:border-[#6366F1] hover:bg-[#161627] cursor-pointer"
          >
            <span>Open Bookmark</span>
            <div className="flex items-center gap-1 text-[11px] text-[#9A9BB4]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2F2F44]" />
              <span
                className="truncate max-w-[120px]"
                title={bookmark.domain || bookmark.url || "link"}
              >
                {bookmark.domain || "link"}
              </span>
            </div>
          </a>
        </div>
      </div>

      {showDelete && (
        <DeleteConfirmModal
          bookmark={bookmark}
          onClose={() => setShowDelete(false)}
        />
      )}
    </>
  );
}
