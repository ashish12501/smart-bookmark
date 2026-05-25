# Smart Bookmark

A full-stack bookmark manager built as a take-home assessment for Abstrabit Technologies. Save, organize, and manage bookmarks with real-time sync across tabs all behind Google authentication.

**Live URL:** https://your-app.vercel.app  
**GitHub:** https://github.com/ashish12501/smart-bookmark  
**Video Walkthrough:** https://www.loom.com/share/b71763a73ec6469c94f81c29ff71326c
---

## Screenshots

### Landing Page

![Landing](https://ik.imagekit.io/g4rzd0rno/landing.png)

### Dashboard

![Dashboard](https://ik.imagekit.io/g4rzd0rno/smart-bookmark-dashboard.png)

---

## Tech Stack

| Layer      | Technology                         |
| ---------- | ---------------------------------- |
| Framework  | Next.js 16.2.6 App Router          |
| Language   | TypeScript                         |
| Auth       | Supabase Auth Google OAuth         |
| Database   | Supabase PostgreSQL with RLS       |
| Realtime   | Supabase Realtime postgres_changes |
| Styling    | Tailwind CSS v4                    |
| Icons      | Lucide React                       |
| Deployment | Vercel                             |

---

## Features

- **Google OAuth login :** no email/password, seamless redirect flow
- **Private bookmarks :** enforced at database level via Row Level Security
- **Real-time sync :** bookmark list updates instantly across browser tabs
- **Auto metadata fetch :** title, favicon, og:image auto-fetched on URL paste
- **Paste anywhere :** paste a URL anywhere on the dashboard to instantly open the add modal
- **Favourites :** star any bookmark, view them in a dedicated filtered view
- **Collections :** bookmarks automatically grouped by source domain
- **Search :** live search across title, URL, and domain
- **Delete with confirmation :** confirmation modal prevents accidental deletes
- **Profile page :** Google account info with live bookmark stats
- **About page :** project overview and candidate introduction

---

## Architecture Overview

```
app/
├── page.tsx                    # Landing page — server checks auth, redirects if logged in
├── api/
│   ├── fetch-meta/route.ts     # POST  fetches title, og:image, favicon from any URL server-side
│   └── auth/callback/route.ts  # GET  exchanges OAuth code for session, redirects to dashboard
└── dashboard/
    ├── layout.tsx              # Fetches bookmarks once, wraps children in DashboardProvider + Sidebar
    ├── page.tsx                # All Bookmarks view
    ├── favourites/page.tsx     # Filtered view  is_favorite = true
    ├── collections/page.tsx    # Grouped by domain  pure frontend groupBy
    ├── profile/page.tsx        # Google account details + bookmark stats
    └── about/page.tsx          # Project overview + candidate intro

components/
├── dashboard-provider.tsx      # React Context  holds bookmarks state + Realtime subscription
├── bookmarks-view.tsx          # Main bookmark grid with search, add, paste listener
├── collections-view.tsx        # Groups bookmarks by domain using reduce
├── sidebar.tsx                 # Navigation with active state + sign out
├── add-bookmark-modal.tsx      # URL input with auto-fetch + initialUrl support
└── delete-confirm-modal.tsx    # Confirmation dialog before delete

lib/supabase/
├── client.ts                   # Browser Supabase client  used in Client Components
└── server.ts                   # Server Supabase client  used in Server Components + API routes
```

---

## How I Set Up Supabase Auth and RLS

### Google OAuth Flow

Supabase Auth handles the entire OAuth flow. I configured Google as a provider in the Supabase dashboard by adding the Google Client ID and Secret from Google Cloud Console.

The flow:

1. User clicks "Continue with Google" → `supabase.auth.signInWithOAuth({ provider: 'google' })`
2. Google redirects to `https://<project>.supabase.co/auth/v1/callback`
3. Supabase exchanges the code and redirects to `/api/auth/callback`
4. The callback route calls `exchangeCodeForSession(code)` and redirects to `/dashboard`

Auth is not handled in middleware. Instead each protected page and the dashboard layout checks the session server-side:

```ts
const {
  data: { user },
} = await supabase.auth.getUser();
if (!user) redirect("/");
```

### Row Level Security

RLS is enabled on the `bookmarks` table with four policies:

```sql
-- Users can only read their own bookmarks
create policy "Users can view own bookmarks"
  on public.bookmarks for select
  using (auth.uid() = user_id);

-- Users can only insert for themselves
create policy "Users can insert own bookmarks"
  on public.bookmarks for insert
  with check (auth.uid() = user_id);

-- Users can only update their own bookmarks
create policy "Users can update own bookmarks"
  on public.bookmarks for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Users can only delete their own bookmarks
create policy "Users can delete own bookmarks"
  on public.bookmarks for delete
  using (auth.uid() = user_id);
```

`auth.uid()` is injected from the JWT on every query by Supabase. This means security is enforced at the Postgres level even a direct API call with someone else's `user_id` will be blocked by the database itself, not just the frontend.

---

## How I Implemented Real-Time Sync

The Realtime subscription lives inside `DashboardProvider` a React Context that wraps the entire dashboard. It is created once when the user logs in and stays alive across all tab navigation.

```ts
// Explicitly set JWT on Realtime client before subscribing
const {
  data: { session },
} = await supabase.auth.getSession();
if (session?.access_token) {
  supabase.realtime.setAuth(session.access_token);
}

const channel = supabase
  .channel("bookmarks-realtime")
  .on(
    "postgres_changes",
    { event: "*", schema: "public", table: "bookmarks" },
    (payload) => {
      if (payload.eventType === "INSERT") {
        // filter by userId since we can't use row-level filter on free plan
        if (payload.new.user_id === userId) {
          setBookmarks((prev) => [payload.new, ...prev]);
        }
      }
      if (payload.eventType === "DELETE") {
        setBookmarks((prev) => prev.filter((b) => b.id !== payload.old.id));
      }
      if (payload.eventType === "UPDATE") {
        setBookmarks((prev) =>
          prev.map((b) => (b.id === payload.new.id ? payload.new : b)),
        );
      }
    },
  )
  .subscribe();

// Cleanup on unmount
return () => supabase.removeChannel(channel);
```

**Key detail:** `supabase.realtime.setAuth(session.access_token)` must be called before subscribing. Without this, the Supabase Realtime server does not confirm the `postgres_changes` binding and events never fire the subscription shows `SUBSCRIBED` but nothing comes through.

**User filtering in callback:** Supabase's row-level filter on Realtime subscriptions requires a paid plan. On the free plan, filtering is done in the callback by checking `payload.new.user_id === userId`.

**Subscription cleanup:** `supabase.removeChannel(channel)` is called on unmount to prevent memory leaks from stale WebSocket connections.

---

## Bonus Feature : Auto Metadata Fetch

When a user pastes a URL (either in the input or anywhere on the dashboard), the app calls `POST /api/fetch-meta` which:

1. Extracts the domain from the URL using the `URL` constructor this always succeeds
2. Constructs a reliable favicon URL using Google's favicon service
3. Fetches the page HTML server-side (avoiding CORS)
4. Parses `og:title`, `og:image` from meta tags using regex
5. Returns `{ title, og_image, favicon_url, domain }` even if the fetch fails, domain and favicon are always returned

**Why server-side:** Most websites block cross-origin requests from browsers. A Next.js API route runs on the server with no CORS restrictions.

**Paste anywhere:** A global `paste` event listener on the dashboard window detects URL pastes outside of form fields and automatically opens the Add Bookmark modal with the URL pre-filled and metadata already fetching.

The `domain` field is stored in the database and used for Collections grouping a pure frontend `groupBy(domain)` with no extra queries.

---

## Problems I Ran Into and How I Solved Them

**1. Realtime events not firing despite SUBSCRIBED status**  
The subscription connected successfully but no events came through. After debugging I found that `supabase.realtime.setAuth(token)` must be called before subscribing to pass the JWT to the Realtime WebSocket. Without it, the server doesn't confirm the `postgres_changes` binding.

**2. Next.js 16 renamed middleware to proxy**  
Next.js 16 deprecated `middleware.ts` in favour of `proxy.ts`. This caused an infinite redirect loop. I later removed the proxy entirely auth is handled more reliably in the dashboard layout and individual pages using server-side `getUser()` checks.

**3. Tab switching latency**  
Each page was fetching bookmarks from Supabase on every navigation (1.9s–2.2s). Fixed by fetching once in `dashboard/layout.tsx` and storing in React Context via `DashboardProvider`. Tab switching is now instant.

**4. Sites blocking metadata fetch**  
YouTube and some sites block server-side requests. Fixed by always extracting `domain` and `favicon_url` from the URL before attempting the fetch so even if the HTML fetch fails, the bookmark still gets its domain and favicon icon.

**5. Supabase client recreation on every render**  
Creating `createClient()` directly in a component body causes a new client on every render, breaking the Realtime subscription. Fixed by using `useRef(createClient()).current` so the client is created once and stable.

---

## One Thing I'd Improve With More Time

I'd add a **command palette** (`Cmd+K`) a keyboard-driven search and action interface. Type a URL to instantly add it, search existing bookmarks, jump to collections. This would make the app feel significantly more powerful for power users and is the kind of polish that separates a useful tool from one people actually prefer over browser bookmarks.

---

## Local Setup

```bash
git clone https://github.com/ashish12501/smart-bookmark.git
cd smart-bookmark
npm install
```

Create `.env.local` in the root:

```
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

Built by [Ashish Kumar Yadav](https://github.com/ashish12501) Full Stack Engineer
