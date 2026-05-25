"use client";

import { useDashboard } from "@/components/dashboard-provider";
import { Bookmark } from "@/types";
import { ExternalLink } from "lucide-react";

export default function CollectionsView() {
  const { bookmarks } = useDashboard();

  const grouped = bookmarks.reduce<Record<string, Bookmark[]>>((acc, b) => {
    const key = b.domain || "other";
    acc[key] = [...(acc[key] ?? []), b];
    return acc;
  }, {});

  const domains = Object.keys(grouped);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#F4F4F8]">Collections</h1>
        <p className="text-[#9090A8] text-sm mt-1">{domains.length} sources</p>
      </div>

      {domains.length === 0 ? (
        <div
          className="flex fl
        ex-col items-center justify-center h-64 text-center"
        >
          <p className="text-[#F4F4F8] font-medium mb-1">No collections yet</p>
          <p className="text-[#9090A8] text-sm">
            Add bookmarks to see them grouped here
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {domains.map((domain) => (
            <div key={domain}>
              {/* Domain header */}
              <div className="flex items-center gap-2 mb-3">
                <img
                  src={`https://www.google.com/s2/favicons?domain=${domain}&sz=32`}
                  alt=""
                  className="w-5 h-5"
                />
                <h2 className="text-[#F4F4F8] font-semibold">{domain}</h2>
                <span className="text-[#55556A] text-xs bg-[#1A1A24] px-2 py-0.5 rounded-full">
                  {grouped[domain].length}
                </span>
              </div>

              {/* Bookmarks in this collection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {grouped[domain].map((bookmark) => (
                  <a
                    key={bookmark.id}
                    href={bookmark.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#13131A] border border-[#1E1E2E] rounded-xl p-4 hover:border-[#2E2E45] transition-colors flex items-center gap-3 group"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-[#F4F4F8] text-sm font-medium truncate">
                        {bookmark.title || bookmark.url}
                      </p>
                      <p className="text-[#55556A] text-xs mt-0.5 truncate">
                        {bookmark.url}
                      </p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#55556A] group-hover:text-[#6366F1] transition-colors flex-shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
