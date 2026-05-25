"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Bookmark } from "@/types";

type DashboardContextType = {
  bookmarks: Bookmark[];
  userId: string;
  supabase: ReturnType<typeof createClient>;
};

const DashboardContext = createContext<DashboardContextType | null>(null);

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx)
    throw new Error("useDashboard must be used inside DashboardProvider");
  return ctx;
}

export default function DashboardProvider({
  children,
  initialBookmarks,
  userId,
}: {
  children: React.ReactNode;
  initialBookmarks: Bookmark[];
  userId: string;
}) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(initialBookmarks);
  const supabase = useRef(createClient()).current;

  useEffect(() => {
    let channel: ReturnType<typeof supabase.channel>;

    async function setupRealtime() {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session?.access_token) {
        supabase.realtime.setAuth(session.access_token);
      }

      channel = supabase
        .channel("bookmarks-realtime")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "bookmarks" },
          (payload) => {
            console.log("Realtime event:", payload.eventType, payload);

            if (payload.eventType === "INSERT") {
              const newBookmark = payload.new as Bookmark;
              if (newBookmark.user_id === userId) {
                setBookmarks((prev) => [newBookmark, ...prev]);
              }
            }
            if (payload.eventType === "DELETE") {
              setBookmarks((prev) =>
                prev.filter((b) => b.id !== payload.old.id),
              );
            }
            if (payload.eventType === "UPDATE") {
              setBookmarks((prev) =>
                prev.map((b) =>
                  b.id === payload.new.id ? (payload.new as Bookmark) : b,
                ),
              );
            }
          },
        )
        .subscribe((status) => {
          console.log("Realtime status:", status);
        });
    }

    setupRealtime();
    return () => {
      if (channel) supabase.removeChannel(channel);
    };
  }, [userId]);

  return (
    <DashboardContext.Provider value={{ bookmarks, userId, supabase }}>
      {children}
    </DashboardContext.Provider>
  );
}
