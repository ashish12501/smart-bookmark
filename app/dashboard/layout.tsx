import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Sidebar from "@/components/sidebar";
import DashboardProvider from "@/components/dashboard-provider";
import { Bookmark } from "@/types";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/");

  const { data } = await supabase
    .from("bookmarks")
    .select("*")
    .order("created_at", { ascending: false });

  const userData = {
    full_name: user.user_metadata?.full_name ?? "",
    email: user.email ?? "",
    avatar_url: user.user_metadata?.avatar_url ?? "",
  };

  return (
    <div className="flex h-screen bg-[#0A0A0F] overflow-hidden">
      <Sidebar user={userData} />
      <main className="flex-1 overflow-y-auto p-8">
        <DashboardProvider
          initialBookmarks={(data as Bookmark[]) ?? []}
          userId={user.id}
        >
          {children}
        </DashboardProvider>
      </main>
    </div>
  );
}
