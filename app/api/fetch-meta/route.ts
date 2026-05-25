import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { url } = await request.json();

  if (!url) {
    return NextResponse.json({ error: "URL required" }, { status: 400 });
  }

  // Always extract domain from URL first — this never fails
  let domain = "";
  try {
    domain = new URL(url).hostname.replace("www.", "");
  } catch {
    return NextResponse.json({ error: "Invalid URL" }, { status: 400 });
  }

  // Always have favicon via Google's service — works for every domain
  const favicon_url = `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;

  // Try to fetch page metadata — may fail for sites like YouTube
  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; SmartBookmark/1.0)",
      },
      signal: AbortSignal.timeout(5000),
    });

    const html = await response.text();

    const titleMatch =
      html.match(/<meta[^>]*property="og:title"[^>]*content="([^"]*)"/) ||
      html.match(/<meta[^>]*content="([^"]*)"[^>]*property="og:title"/) ||
      html.match(/<title[^>]*>([^<]*)<\/title>/);
    const title = titleMatch?.[1]?.trim() ?? "";

    const ogImageMatch =
      html.match(/<meta[^>]*property="og:image"[^>]*content="([^"]*)"/) ||
      html.match(/<meta[^>]*content="([^"]*)"[^>]*property="og:image"/);
    const og_image = ogImageMatch?.[1]?.trim() ?? "";

    // If we got a title back, return everything
    // If title is empty (site blocked us), still return domain + favicon
    return NextResponse.json({
      title,
      og_image,
      favicon_url,
      domain,
    });
  } catch {
    // Fetch failed entirely (timeout, blocked, etc.)
    // Still return domain + favicon — better than nothing
    return NextResponse.json({
      title: "",
      og_image: "",
      favicon_url,
      domain,
    });
  }
}
