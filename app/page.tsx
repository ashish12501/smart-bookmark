import { redirect } from "next/navigation";
import Link from "next/link";
import LoginButton from "@/components/login-button";
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) redirect("/dashboard");

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#0a0918] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,#16142a_1px,transparent_0)] [background-size:42px_42px] opacity-40" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/8 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col px-6">
        <header className="flex items-center justify-between py-8">
          <Link
            href="/"
            className="text-2xl font-semibold tracking-tight text-[#c9c8ff]"
          >
            Smart Bookmark
          </Link>

          <div className="flex items-center gap-8 text-sm font-medium text-white/70">
            <Link href="#" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="#" className="transition hover:text-white">
              Contact Us
            </Link>
          </div>
        </header>

        <section className="flex flex-1 flex-col items-center justify-center text-center pb-16">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/60">
            Smart Bookmark
          </p>
          <h1 className="mt-4 text-5xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl md:text-7xl">
            Save and organize your
            <br />
            favorite links <span className="text-[#b5b1ff]">effortlessly.</span>
          </h1>

          <p className="mt-6 max-w-3xl text-lg text-white/70">
            Experience the next generation of bookmarking. Real-time sync across
            all your devices with end-to-end encryption and lightning-fast
            organization.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <LoginButton />
            <button
              type="button"
              className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-base font-semibold text-white shadow-[0_10px_40px_rgba(0,0,0,0.4)] transition hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10"
            >
              View Demo
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
