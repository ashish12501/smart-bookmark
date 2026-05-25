"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Trash2 } from "lucide-react";
import { Bookmark } from "@/types";

type Props = {
  bookmark: Bookmark;
  onClose: () => void;
};

export default function DeleteConfirmModal({ bookmark, onClose }: Props) {
  const [deleting, setDeleting] = useState(false);
  const supabase = createClient();

  async function handleDelete() {
    setDeleting(true);
    await supabase.from("bookmarks").delete().eq("id", bookmark.id);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#13131A] border border-[#1E1E2E] rounded-2xl w-full max-w-sm p-6">
        {/* Icon */}
        <div className="w-12 h-12 bg-[#EF444420] rounded-xl flex items-center justify-center mx-auto mb-4">
          <Trash2 className="w-6 h-6 text-[#EF4444]" />
        </div>

        {/* Text */}
        <h2 className="text-[#F4F4F8] font-semibold text-lg text-center mb-2">
          Delete bookmark?
        </h2>
        <p className="text-[#9090A8] text-sm text-center mb-6 leading-relaxed">
          This will permanently remove{" "}
          <span className="text-[#F4F4F8] font-medium">
            "{bookmark.title || bookmark.url}"
          </span>
          . This action cannot be undone.
        </p>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 rounded-lg border border-[#1E1E2E] text-[#9090A8] hover:text-[#F4F4F8] hover:border-[#2E2E45] text-sm transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="flex-1 px-4 py-2.5 rounded-lg bg-[#EF4444] hover:bg-[#DC2626] disabled:opacity-50 text-white text-sm font-medium transition-colors"
          >
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
