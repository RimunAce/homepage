import { NextResponse } from "next/server";
import { fetchNews } from "../../lib/content";

export async function GET() {
  try {
    const news = await fetchNews();
    if (news.length === 0) {
      return NextResponse.json(
        { error: "Failed to fetch news", news: [] },
        { status: 503, headers: { "Cache-Control": "no-store" } }
      );
    }

    return NextResponse.json(
      { news },
      { headers: { "Cache-Control": "public, max-age=60" } }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch news", news: [] },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
