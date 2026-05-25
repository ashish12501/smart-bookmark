import {
  Bookmark,
  BrainCircuit,
  ShieldCheck,
  Zap,
  RefreshCw,
  Database,
  Cloud,
  Sparkles,
  Code2,
  ExternalLink,
  Github,
  Linkedin,
  Cpu,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="w-full max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-[#F4F4F8] mb-1">About</h1>
      <p className="text-[#9090A8] text-sm mb-8">
        Built for the team at Abstrabit Technologies
      </p>

      {/* Intro */}
      <div className="bg-[#13131A] border border-[#1E1E2E] rounded-2xl p-6 mb-4">
        <div className="flex items-center gap-4 mb-5">
          <img
            src="/ashish.png"
            alt="Ashish Kumar Yadav"
            className="w-14 h-14 rounded-2xl object-cover flex-shrink-0 shadow-lg"
          />

          <div>
            <p className="text-[#F4F4F8] font-semibold text-lg">
              Ashish Kumar Yadav
            </p>

            <p className="text-[#9090A8] text-sm">
              Full Stack Engineer — TypeScript · React · Next.js · Node.js ·
              Express · Supabase
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-[#9090A8] text-sm leading-relaxed">
            Hey Abstrabit team 👋 I’m a full stack engineer with 2.3 years of
            experience who enjoys building modern SaaS products with clean UI,
            scalable backend systems, and real-time experiences. Most of my
            recent work has been around React, Node.js, Next.js, APIs,
            authentication systems, and collaborative product workflows.
          </p>

          <p className="text-[#9090A8] text-sm leading-relaxed">
            What genuinely excited me about this role was the combination of
            product engineering + AI-focused development. Your work around AI
            agents, intelligent workflows, chat systems, and LLM integrations is
            exactly the direction I’ve been actively exploring and building
            toward recently.
          </p>

          <p className="text-[#9090A8] text-sm leading-relaxed">
            I built this Smart Bookmark app as more than just a take-home
            assignment — I treated it like a production-ready mini SaaS product.
            My goal was to show strong engineering fundamentals, polished UX,
            clean architecture, real-time systems understanding, and the ability
            to quickly adapt to new tools and workflows.
          </p>
        </div>
      </div>

      {/* What I Built */}
      {/* What I Built */}
      <div className="bg-[#13131A] border border-[#1E1E2E] rounded-2xl p-6 mb-4">
        <div className="flex items-center gap-2 mb-5">
          <Sparkles className="w-5 h-5 text-[#8B5CF6]" />
          <p className="text-[#F4F4F8] font-semibold">
            What I built for this assessment
          </p>
        </div>

        <div className="space-y-4">
          {[
            {
              icon: ShieldCheck,
              color: "text-[#22C55E]",
              bg: "bg-[#22C55E20]",
              text: "Google OAuth authentication using Supabase Auth with a clean and seamless login experience.",
            },
            {
              icon: Database,
              color: "text-[#6366F1]",
              bg: "bg-[#6366F120]",
              text: "Database-level privacy using Supabase Row Level Security (RLS) so users can only access their own bookmarks.",
            },
            {
              icon: RefreshCw,
              color: "text-[#06B6D4]",
              bg: "bg-[#06B6D420]",
              text: "Real-time synchronization using Supabase Realtime subscriptions  updates instantly across browser tabs without refresh.",
            },
            {
              icon: Zap,
              color: "text-[#F59E0B]",
              bg: "bg-[#F59E0B20]",
              text: "Bonus feature: Auto metadata fetch title, favicon, and og:image pulled server-side via /api/fetch-meta to avoid CORS issues and create rich bookmark previews.",
            },
            {
              icon: Bookmark,
              color: "text-[#EC4899]",
              bg: "bg-[#EC489920]",
              text: "Collections, favourites, empty states, responsive layouts, loading states, confirmation dialogs, and polished UX details.",
            },
            {
              icon: Code2,
              color: "text-[#8B5CF6]",
              bg: "bg-[#8B5CF620]",
              text: "Structured architecture using Next.js App Router, reusable components, Context API state management, and TypeScript throughout.",
            },
          ].map(({ icon: Icon, color, bg, text }, i) => (
            <div key={i} className="flex items-start gap-3">
              <div
                className={`w-9 h-9 ${bg} rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5`}
              >
                <Icon className={`w-4 h-4 ${color}`} />
              </div>

              <p className="text-[#9090A8] text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Why I'm a fit */}
      <div className="bg-[#13131A] border border-[#1E1E2E] rounded-2xl p-6 mb-4">
        <div className="flex items-center gap-2 mb-5">
          <BrainCircuit className="w-5 h-5 text-[#06B6D4]" />
          <p className="text-[#F4F4F8] font-semibold">
            Why I believe I fit this role
          </p>
        </div>

        <div className="space-y-4">
          {[
            "Strong hands-on experience with TypeScript, React, Node.js, REST APIs, authentication flows, and frontend architecture.",
            "Eager to learn and build with AI tooling, LLM APIs, vector databases, and modern AI-powered workflows.",
            "Comfortable working across the stack — frontend UI, backend APIs, databases, realtime systems, and deployment pipelines.",
            "Fast learner who adapts quickly to new technologies, frameworks, and engineering patterns.",
            "Experience building SaaS-style applications with focus on scalability, UX polish, and production-quality engineering.",
            "Enjoy collaborating closely with product and design teams to ship user-focused features end-to-end.",
            "Strong curiosity for AI-powered products and excited about building intelligent systems that solve real-world problems.",
          ].map((text, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-9 h-9 bg-[#1A1A24] border border-[#242438] rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                <Cpu className="w-4 h-4 text-[#8B5CF6]" />
              </div>

              <p className="text-[#9090A8] text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="bg-[#13131A] border border-[#1E1E2E] rounded-2xl p-6 mb-4">
        <div className="flex items-center gap-2 mb-4">
          <Cloud className="w-5 h-5 text-[#06B6D4]" />
          <p className="text-[#F4F4F8] font-semibold">
            Technologies used in this project
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            "Next.js App Router",
            "TypeScript",
            "Next.js",
            "Node.js",
            "Supabase Auth",
            "Supabase Realtime",
            "PostgreSQL",
            "Row Level Security",
            "Tailwind CSS",
            "Context API",
            "Vercel",
            "REST APIs",
          ].map((tech) => (
            <span
              key={tech}
              className="text-xs bg-[#1A1A24] border border-[#242438] text-[#B0B0C3] px-3 py-1.5 rounded-lg"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="bg-[#13131A] border border-[#1E1E2E] rounded-2xl p-6">
        <p className="text-[#F4F4F8] font-semibold mb-2">
          Thanks for reviewing my submission
        </p>

        <p className="text-[#9090A8] text-sm leading-relaxed mb-5">
          I genuinely enjoyed building this project and would love the
          opportunity to contribute, learn, and grow with the Abstrabit team.
        </p>

        <div className="flex flex-wrap gap-3 mb-4">
          <a
            href="https://github.com/ashish12501"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 bg-[#1A1A24] hover:bg-[#242438] border border-[#242438] text-[#F4F4F8] text-sm px-4 py-2.5 rounded-xl transition-all"
          >
            <Bookmark className="w-4 h-4" />
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/ashish-kumar-yadav-242ba8209"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 bg-[#1A1A24] hover:bg-[#242438] border border-[#242438] text-[#F4F4F8] text-sm px-4 py-2.5 rounded-xl transition-all"
          >
            <Bookmark className="w-4 h-4" />
            LinkedIn
          </a>

          <a
            href="mailto:ay079396@gmail.com"
            className="flex items-center gap-2.5 bg-[#1A1A24] hover:bg-[#242438] border border-[#242438] text-[#F4F4F8] text-sm px-4 py-2.5 rounded-xl transition-all"
          >
            <ExternalLink className="w-4 h-4" />
            Email
          </a>
        </div>

        <p className="text-[#6F6F86] text-xs">
          Ashish Kumar Yadav · Full Stack Engineer · India
        </p>
      </div>
    </div>
  );
}
