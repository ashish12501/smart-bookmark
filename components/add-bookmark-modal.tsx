"use client";

import { useEffect, useRef, useState } from "react";
import type { ClipboardEvent as ReactClipboardEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import { X, Link, Loader2 } from "lucide-react";

type Props = {
  userId: string;
  onClose: () => void;
  initialUrl?: string;
};

export default function AddBookmarkModal({
  userId,
  onClose,
  initialUrl,
}: Props) {
  const [url, setUrl] = useState(initialUrl ?? "");
  const [title, setTitle] = useState("");
  const [favicon_url, setFaviconUrl] = useState("");
  const [og_image, setOgImage] = useState("");
  const [domain, setDomain] = useState("");
  const [fetching, setFetching] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const urlRef = useRef<HTMLInputElement | null>(null);
  const titleRef = useRef<HTMLInputElement | null>(null);
  const [lastFetchedUrl, setLastFetchedUrl] = useState("");

  const supabase = createClient();

  async function fetchMetadata(urlValue: string) {
    const trimmed = urlValue.trim();
    if (!trimmed) return;

    if (trimmed === lastFetchedUrl && title) {
      return;
    }

    try {
      new URL(trimmed);
    } catch {
      setError("Please enter a valid URL including https://");
      return;
    }

    setError("");
    setFetching(true);

    try {
      const res = await fetch("/api/fetch-meta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: trimmed }),
      });
      const data = await res.json();
      setTitle(data.title || "");
      setFaviconUrl(data.favicon_url || "");
      setOgImage(data.og_image || "");
      setDomain(data.domain || "");
      setLastFetchedUrl(trimmed);

      requestAnimationFrame(() => {
        titleRef.current?.focus();
        titleRef.current?.select();
      });
    } catch {
      // Silent fail — user can type title manually
    } finally {
      setFetching(false);
    }
  }

  useEffect(() => {
    setUrl(initialUrl ?? "");
    setTitle("");
    setFaviconUrl("");
    setOgImage("");
    setDomain("");
    setError("");
    setFetching(false);
    setLastFetchedUrl("");

    // Focus and select the URL field when the modal opens or URL is injected
    requestAnimationFrame(() => {
      urlRef.current?.focus();
      urlRef.current?.select();
    });

    if (initialUrl) {
      fetchMetadata(initialUrl);
    }
  }, [initialUrl]);

  function handleUrlBlur() {
    fetchMetadata(url);
  }

  function handlePasteInUrl(e: ReactClipboardEvent<HTMLInputElement>) {
    const pasted = e.clipboardData.getData("text").trim();
    if (!pasted) return;
    e.preventDefault();
    setUrl(pasted);
    fetchMetadata(pasted);
  }

  async function handleSave() {
    if (!url) {
      setError("URL is required");
      return;
    }

    try {
      new URL(url);
    } catch {
      setError("Please enter a valid URL including https://");
      return;
    }

    setSaving(true);
    setError("");

    const { error: insertError } = await supabase.from("bookmarks").insert({
      user_id: userId,
      url,
      title: title || url,
      favicon_url,
      og_image,
      domain,
      is_favorite: false,
    });

    if (insertError) {
      setError("Failed to save bookmark. Please try again.");
      setSaving(false);
      return;
    }

    // Close modal — realtime will add it to the list automatically
    onClose();
  }

  return (
    // Backdrop
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Modal */}
      <div className="bg-[#13131A] border border-[#1E1E2E] rounded-2xl w-full max-w-md p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[#F4F4F8] font-semibold text-lg">Add Bookmark</h2>
          <button
            onClick={onClose}
            className="text-[#55556A] hover:text-[#F4F4F8] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* URL input */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <label className="text-[#9090A8] text-xs uppercase tracking-wider block">
              URL
            </label>
            {fetching && (
              <span className="text-[11px] font-medium text-[#A5B4FF] flex items-center gap-1">
                <Loader2 className="h-3.5 w-3.5 animate-spin" /> Fetching
                meta...
              </span>
            )}
          </div>
          <div className="relative">
            <Link className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#55556A]" />
            <input
              type="url"
              ref={urlRef}
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onPaste={handlePasteInUrl}
              onBlur={handleUrlBlur}
              placeholder="https://example.com"
              className="w-full bg-[#0A0A0F] border border-[#1E1E2E] rounded-lg pl-9 pr-4 py-2.5 text-[#F4F4F8] text-sm placeholder:text-[#55556A] focus:outline-none focus:border-[#6366F1] transition-colors"
            />
            {fetching && (
              <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6366F1] animate-spin" />
            )}
          </div>
        </div>

        {/* Title input */}
        <div className="mb-6">
          <label className="text-[#9090A8] text-xs uppercase tracking-wider mb-2 block">
            Title
          </label>
          {fetching ? (
            <div className="h-10 w-full rounded-lg border border-[#1E1E2E] bg-[#1A1A24] animate-pulse" />
          ) : (
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter a title"
              className="w-full bg-[#0A0A0F] border border-[#1E1E2E] rounded-lg px-4 py-2.5 text-[#F4F4F8] text-sm placeholder:text-[#55556A] focus:outline-none focus:border-[#6366F1] transition-colors"
            />
          )}
          {fetching ? (
            <div className="flex items-center gap-2 mt-3">
              <div className="h-4 w-4 rounded bg-[#1A1A24] animate-pulse" />
              <div className="h-3 w-24 rounded bg-[#1A1A24] animate-pulse" />
            </div>
          ) : (
            favicon_url &&
            domain && (
              <div className="flex items-center gap-2 mt-2">
                <img src={favicon_url} alt="" className="w-4 h-4" />
                <span className="text-[#55556A] text-xs">{domain}</span>
              </div>
            )
          )}
        </div>

        {/* Error */}
        {error && <p className="text-[#EF4444] text-xs mb-4">{error}</p>}

        {/* Buttons */}
        <div className="flex items-center gap-3 justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm cursor-pointer text-[#9090A8] hover:text-[#F4F4F8] transition-colors cursor-alias"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving || fetching}
            className="bg-[#6366F1] hover:bg-[#4F46E5] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors flex items-center gap-2"
          >
            {saving && <Loader2 className="w-4 h-4 animate-spin" />}
            {saving ? "Saving..." : "Save Bookmark"}
          </button>
        </div>
      </div>
    </div>
  );
}
